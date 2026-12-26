import { connect } from "cloudflare:sockets";
import { state, withTimeout } from "./config.js";
import { cachedD1Put } from "./db.js";

const TYPES = new Set(["http", "socks4", "socks5"]);
const MAX_ITEMS = 100;
const READ_BUFFERS = new WeakMap();

function json(data, status = 200) {
    return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
}
function countryNameFromCode(code) {
    const c = String(code || "").trim().toUpperCase();
    if (!/^[A-Z]{2}$/.test(c)) return "";
    try { return new Intl.DisplayNames(["en"], { type: "region" }).of(c) || c; } catch { return c; }
}
function flagFromCode(code) {
    const c = String(code || "").trim().toUpperCase();
    if (!/^[A-Z]{2}$/.test(c)) return "🌐";
    return String.fromCodePoint(...c.split("").map(ch => 127397 + ch.charCodeAt(0)));
}
function parseProxyUri(uri) {
    const raw = String(uri || "").trim();
    const m = raw.match(/^(https?|socks4|socks5):\/\/(.+)$/i);
    if (!m) throw new Error("Invalid proxy URI");
    let parsed;
    try { parsed = new URL(raw); } catch { throw new Error("Invalid proxy URI"); }
    const type = m[1].toLowerCase() === "https" ? "http" : m[1].toLowerCase();
    return { type, host: parsed.hostname.replace(/^\[|\]$/g, ""), port: Number(parsed.port), username: decodeURIComponent(parsed.username || ""), password: decodeURIComponent(parsed.password || ""), sourceName: decodeURIComponent((parsed.hash || "").replace(/^#/, "")) };
}
function cleanProxy(input) {
    const uriData = input?.proxy ? parseProxyUri(input.proxy) : {};
    const geo = input?.geolocation || input?.geo || {};
    const type = String(input?.type || input?.protocol || uriData.type || "").toLowerCase().replace(/^https$/, "http");
    const host = String(input?.host || input?.ip || uriData.host || "").trim().replace(/^\[|\]$/g, "");
    const port = Number(input?.port || uriData.port);
    const countryRaw = String(input?.country || geo.country || "Unknown").replace(/[\r\n\t]+/g, " ").trim().slice(0, 60) || "Unknown";
    const countryCode = String(input?.countryCode || input?.country_code || geo.countryCode || geo.country_code || (/^[A-Za-z]{2}$/.test(countryRaw) ? countryRaw : "")).toUpperCase().slice(0, 2);
    const country = /^[A-Za-z]{2}$/.test(countryRaw) ? (countryNameFromCode(countryRaw) || countryRaw) : countryRaw;
    const flag = String(input?.flag || flagFromCode(countryCode || (/^[A-Za-z]{2}$/.test(countryRaw) ? countryRaw : "")) || "🌐").replace(/[\r\n]/g, "").trim().slice(0, 8) || "🌐";
    const username = String(input?.username ?? uriData.username ?? "").slice(0, 128);
    const password = String(input?.password ?? uriData.password ?? "").slice(0, 256);
    const city = String(input?.city || geo.city || "").replace(/[\r\n\t]+/g, " ").trim().slice(0, 80);
    const isp = String(input?.isp || geo.isp || geo.org || "").replace(/[\r\n\t]+/g, " ").trim().slice(0, 100);
    const sourceName = String(input?.sourceName || input?.customName || input?.name || uriData.sourceName || "").replace(/[\r\n\t]+/g, " ").trim().slice(0, 100);
    if (!TYPES.has(type)) throw new Error("Unsupported proxy protocol");
    if (!host || host.length > 253 || /[\s/@#]/.test(host)) throw new Error("Invalid host");
    const validHost = host.includes(":") ? /^[0-9a-fA-F:]+$/.test(host) : /^[a-zA-Z0-9.-]+$/.test(host);
    if (!validHost || host.startsWith(".") || host.endsWith(".")) throw new Error("Invalid host");
    if (/[\r\n]/.test(username) || /[\r\n]/.test(password)) throw new Error("Invalid credentials");
    if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("Invalid port");
    return { id: String(input?.id || crypto.randomUUID()), type, host, port, country, countryCode, city, isp, flag, sourceName, username, password, enabled: input?.enabled !== false, status: input?.status || "unknown", latency: null, lastTest: null };
}
function parseImportContent(content) {
    const raw = String(content || "").trim();
    if (!raw || raw.length > 1024 * 1024) throw new Error("Import file is empty or too large");
    try {
        const parsed = JSON.parse(raw);
        const list = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.proxies) ? parsed.proxies : Array.isArray(parsed.data) ? parsed.data : [parsed]);
        return list;
    } catch (error) {
        if (raw.startsWith("{") || raw.startsWith("[")) throw new Error("Invalid JSON file");
    }
    return raw.split(/[\r\n]+/).map(line => line.trim()).filter(line => line && !line.startsWith("#")).map(proxy => ({ proxy }));
}
function proxyIdentity(p) {
    return [p.type, p.host.toLowerCase(), p.port, p.username || "", p.password || ""].join("|");
}
async function importProxyItems(items, env) {
    if (!Array.isArray(items)) throw new Error("Invalid proxy list");
    const hub = Array.isArray(state.sysConfig.proxyHub) ? state.sysConfig.proxyHub : (state.sysConfig.proxyHub = []);
    const known = new Set(hub.map(proxyIdentity));
    let imported = 0, duplicates = 0, invalid = 0;
    for (const raw of items) {
        try {
            const item = cleanProxy(raw);
            const key = proxyIdentity(item);
            if (known.has(key)) { duplicates++; continue; }
            if (hub.length >= MAX_ITEMS) break;
            known.add(key); hub.push(item); imported++;
        } catch { invalid++; }
    }
    await cachedD1Put(env, "sys_config", JSON.stringify(state.sysConfig));
    return { imported, duplicates, invalid, total: hub.length };
}

function encodeBasic(value) {
    return btoa(unescape(encodeURIComponent(value)));
}
async function readExact(reader, n, timeout) {
    let pending = READ_BUFFERS.get(reader) || new Uint8Array(0);
    while (pending.length < n) {
        const part = await withTimeout(reader.read(), timeout, "proxy-test-timeout");
        if (!part || part.done || !part.value?.length) throw new Error("Proxy closed connection");
        const merged = new Uint8Array(pending.length + part.value.length);
        merged.set(pending); merged.set(part.value, pending.length); pending = merged;
    }
    const result = pending.slice(0, n);
    READ_BUFFERS.set(reader, pending.slice(n));
    return result;
}
async function probe(item) {
    const started = Date.now();
    const socket = connect({ hostname: item.host, port: item.port }, { secureTransport: "off", allowHalfOpen: false });
    let writer, reader;
    try {
        await withTimeout(socket.opened, 4500, "connect-timeout");
        writer = socket.writable.getWriter(); reader = socket.readable.getReader();
        const timeout = 4500;
        if (item.type === "socks5") {
            const methods = item.username ? [0, 2] : [0];
            await writer.write(new Uint8Array([5, methods.length, ...methods]));
            const hello = await readExact(reader, 2, timeout);
            if (hello[0] !== 5 || hello[1] === 255) throw new Error("SOCKS5 authentication negotiation failed");
            if (hello[1] === 2) {
                const u = new TextEncoder().encode(item.username), p = new TextEncoder().encode(item.password);
                if (!u.length || u.length > 255 || p.length > 255) throw new Error("Invalid SOCKS5 credentials");
                await writer.write(new Uint8Array([1, u.length, ...u, p.length, ...p]));
                const auth = await readExact(reader, 2, timeout);
                if (auth[1] !== 0) throw new Error("SOCKS5 authentication failed");
            }
            await writer.write(new Uint8Array([5, 1, 0, 1, 1, 1, 1, 1, 1, 187]));
            const head = await readExact(reader, 4, timeout);
            if (head[1] !== 0) throw new Error("SOCKS5 CONNECT rejected");
            const rest = head[3] === 1 ? 6 : head[3] === 4 ? 18 : (await readExact(reader, 1, timeout))[0] + 2;
            await readExact(reader, rest, timeout);
        } else if (item.type === "socks4") {
            const userId = new TextEncoder().encode(item.username || "");
            await writer.write(new Uint8Array([4, 1, 1, 187, 1, 1, 1, 1, ...userId, 0]));
            const reply = await readExact(reader, 8, timeout);
            if (reply[1] !== 90) throw new Error("SOCKS4 CONNECT rejected");
        } else {
            const auth = item.username ? `Proxy-Authorization: Basic ${encodeBasic(`${item.username}:${item.password}`)}\r\n` : "";
            await writer.write(new TextEncoder().encode(`CONNECT 1.1.1.1:443 HTTP/1.1\r\nHost: 1.1.1.1:443\r\n${auth}Connection: close\r\n\r\n`));
            let response = "";
            while (!response.includes("\r\n\r\n") && response.length < 8192) {
                const chunk = await withTimeout(reader.read(), timeout, "proxy-test-timeout");
                if (!chunk || chunk.done) break;
                response += new TextDecoder().decode(chunk.value);
            }
            if (!/^HTTP\/1\.[01] 2\d\d\b/i.test(response)) throw new Error("HTTP CONNECT rejected");
        }
        return { ok: true, latency: Date.now() - started };
    } finally {
        try { reader?.releaseLock(); } catch {}
        try { writer?.releaseLock(); } catch {}
        try { socket.close(); } catch {}
    }
}

export async function runProxyHubHealthChecks(env) {
    const hub = Array.isArray(state.sysConfig.proxyHub) ? state.sysConfig.proxyHub : [];
    if (!hub.length) return { tested: 0, healthy: 0, failed: 0 };
    let healthy = 0, failed = 0;
    for (let i = 0; i < hub.length; i += 5) {
        await Promise.all(hub.slice(i, i + 5).map(async item => {
            try {
                const result = await probe(item);
                item.status = result.ok ? "healthy" : "down";
                item.latency = result.latency ?? null;
                item.lastTest = Date.now();
                if (result.ok) healthy++;
                else { failed++; await replaceFailedAssignments(env, item); }
            } catch (_) {
                item.status = "down"; item.latency = null; item.lastTest = Date.now();
                failed++; await replaceFailedAssignments(env, item);
            }
        }));
    }
    await cachedD1Put(env, "sys_config", JSON.stringify(state.sysConfig));
    return { tested: hub.length, healthy, failed };
}

export async function handleProxyHubApi(request, env) {
    const url = new URL(request.url);
    const action = url.searchParams.get("action") || "";
    const hub = Array.isArray(state.sysConfig.proxyHub) ? state.sysConfig.proxyHub : (state.sysConfig.proxyHub = []);
    if (request.method === "GET") return json({ success: true, proxies: hub });
    if (request.method !== "POST") return json({ success: false, error: "Method not allowed" }, 405);
    try {
        const body = await request.json();
        if (action === "save") {
            const item = cleanProxy(body);
            const index = hub.findIndex(p => p.id === item.id);
            if (index >= 0) hub[index] = { ...hub[index], ...item, status: "unknown", latency: null, lastTest: null };
            else {
                if (hub.length >= MAX_ITEMS) return json({ success: false, error: "Proxy Hub limit reached" }, 400);
                hub.push(item);
            }
            await cachedD1Put(env, "sys_config", JSON.stringify(state.sysConfig));
            return json({ success: true, proxy: item });
        }
        if (action === "delete") {
            state.sysConfig.proxyHub = hub.filter(p => p.id !== body.id);
            for (const user of state.sysConfig.users || []) user.proxyHubIds = (user.proxyHubIds || []).filter(id => id !== body.id);
            await cachedD1Put(env, "sys_config", JSON.stringify(state.sysConfig));
            return json({ success: true });
        }
        if (action === "importText") {
            const items = parseImportContent(body.text);
            const summary = await importProxyItems(items, env);
            return json({ success: true, ...summary });
        }
        if (action === "importUrl") {
            let url;
            try { url = new URL(String(body.url || "")); } catch { return json({ success: false, error: "Invalid GitHub URL" }, 400); }
            if (url.protocol !== "https:") return json({ success: false, error: "Only HTTPS GitHub URLs are allowed" }, 400);
            if (url.hostname === "github.com") {
                const match = url.pathname.match(/^\/([^/]+)\/([^/]+)\/blob\/([^/]+)\/(.+)$/);
                if (!match) return json({ success: false, error: "Use a GitHub file URL (blob) or raw URL" }, 400);
                url = new URL(`https://raw.githubusercontent.com/${match[1]}/${match[2]}/${match[3]}/${match[4]}`);
            }
            if (!["raw.githubusercontent.com", "gist.githubusercontent.com"].includes(url.hostname)) {
                return json({ success: false, error: "Only raw GitHub or Gist file URLs are allowed" }, 400);
            }
            const response = await fetch(url.toString(), { redirect: "error", headers: { "Accept": "application/json,text/plain,*/*", "User-Agent": "obit-panel-proxy-import" } });
            if (!response.ok) return json({ success: false, error: `GitHub returned HTTP ${response.status}` }, 400);
            const text = await response.text();
            if (text.length > 1024 * 1024) return json({ success: false, error: "Import file exceeds 1 MB" }, 400);
            const items = parseImportContent(text);
            const summary = await importProxyItems(items, env);
            return json({ success: true, ...summary });
        }
        if (action === "test") {
            const item = hub.find(p => p.id === body.id);
            if (!item) return json({ success: false, error: "Proxy not found" }, 404);
            let result;
            try { result = await probe(item); }
            catch (e) { result = { ok: false, error: String(e.message || e) }; }
            item.status = result.ok ? "healthy" : "down";
            item.latency = result.latency ?? null;
            item.lastTest = Date.now();
            if (!result.ok) await replaceFailedAssignments(env, item);
            await cachedD1Put(env, "sys_config", JSON.stringify(state.sysConfig));
            return json({ success: true, result: { status: item.status, latency: item.latency, error: result.error || null, lastTest: item.lastTest } });
        }
        if (action === "testAll") {
            const summary = await runProxyHubHealthChecks(env);
            return json({ success: true, summary, results: hub.map(p => ({ id: p.id, ok: p.status === "healthy", latency: p.latency, status: p.status })) });
        }
        return json({ success: false, error: "Unknown action" }, 400);
    } catch (error) {
        return json({ success: false, error: String(error.message || error) }, 400);
    }
}
async function replaceFailedAssignments(env, failed) {
    const hub = state.sysConfig.proxyHub || [];
    for (const user of state.sysConfig.users || []) {
        if (!user.autoReplaceProxy || !(user.proxyHubIds || []).includes(failed.id)) continue;
        const replacement = hub
            .filter(p => p.id !== failed.id && p.enabled !== false && p.status === "healthy" && p.type === failed.type && p.country === failed.country)
            .sort((a, b) => (a.latency ?? 999999) - (b.latency ?? 999999))[0];
        if (replacement) user.proxyHubIds = user.proxyHubIds.map(id => id === failed.id ? replacement.id : id);
    }
}
