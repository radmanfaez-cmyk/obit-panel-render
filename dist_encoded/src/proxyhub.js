// @ts-nocheck
import { connect } from "cloudflare:sockets";
import { state, withTimeout } from "./config.js";
import { cachedD1Put } from "./db.js";
const _0x_key = 79;
const _0x_tbl = ["Jzo5PA==", "PCEuJzh+", "PCEuJzh/", "PDo/JSUtIC4+", "PDosOD45", "JyssKC44Og==", "DCEjOC4kPWUTPzUq", "Lj49ICIpKDwuKStgJD4jJXFpKy8nNzwrOXE+Pi9lfw==", "DC8uJC5nCicpMjcgIg==", "ISFgPz8lOy0=", "OyEYPDsvOwsmNSA=", "OzwkIQ==", "", "Oys+OA==", "ERUMYREXMno6Yg==", "ICg=", "Cyc+PCcrMAYmKyA8", "KiA=", "Ozc9KQ==", "PSsqJSQk", "v9HB3A==", "KTwiIQglLS0XKSwhOg==", "Ii89", "PD4hJT8=", "LCYsPgglLS0GMg==", "Ii85LyM=", "EWYlOD86Onc7NSosJT54NzkmKyw1cGZ0EWMXZWFmbG9h", "Jg==", "BiA7LScjLWg3NCo3N20ZGQM=", "OyEBIzwvOwsmNSA=", "Jzo5PDg=", "JyE+OA==", "PSs9ICopLA==", "JyE+OCUrJC0=", "ERIWMBcXbQ==", "KA==", "PyE/OA==", "Oj0oPiUrJC0=", "Py8+PzwlOyw=", "PCE4PigvBykqIw==", "Jy8+JA==", "EW0=", "PzwiNDI=", "KCsiICQpKDwuKSs=", "KCsi", "PzwiOCQpJiQ=", "ESY5ODs5bQ==", "Jj4=", "PCIkLy4=", "LCE4Ij84MA==", "GiAmIiQ9Jw==", "FBI/ECUWPRVs", "bw==", "LCE4Ij84MAsoIiA=", "LCE4Ij84MBckKSEq", "ERUMYRErZDIaPXcyag==", "KSIsKw==", "FBI/ECUX", "LCc5NQ==", "Jj09", "IDwq", "LDs+OCQnBykqIw==", "IS8gKQ==", "Jy8+", "GiA+OTs6JjozIyFvPj8jMzNpODUpMSAtIiA=", "IysjKz8i", "FBI+YwtpFA==", "BiA7LScjLWgvKTY7", "JiAuID4uLDs=", "dQ==", "ERV9YXIrZC4GawN1E2Zo", "ERUsYTELZBJ3a3xhYxBnbw==", "PDosPj85HiEzLg==", "YQ==", "KiApPxwjPSA=", "BiA7LScjLWgkNCArKyM4IislOw==", "Jj0EIj8vLi01", "BiA7LScjLWg3KTc7", "Jio=", "PS8jKCQnHB0OAg==", "KiAsLicvLQ==", "OiAmIiQ9Jw==", "Iy85KSUpMA==", "Iy8+OB8vOjw=", "BiM9Izk+aS4uKiBvJz5sLic5PD5mKj1uOSMkaiUpNSEg", "Py8/Py4=", "Jj0MPjkrMA==", "PzwiNCIvOg==", "Ky85LQ==", "NA==", "FA==", "BiA7LScjLWgNFQoBbislJy8=", "KSchOC44", "FBI/ECUXYg==", "bA==", "JSEkIg==", "Mw==", "BiA7LScjLWg3NCo3N20gIjk9", "PzwiNDICPCo=", "PDc+DyQkLyEg", "Liop", "Pzs+JA==", "PDc+EyglJy4uIQ==", "JiM9Izk+LCw=", "Kzs9ICIpKDwiNQ==", "JiA7LScjLQ==", "OyE5LSc=", "KCs5", "PSssKA==", "PzwiNDJnPS00Mmg7JyApJD89", "KyEjKQ==", "OS8hOS4=", "HzwiNDJqKiQoNSArbi4jJSQsKzMvKiE=", "PCs5", "ISE6", "PCsuOTkvHTomKDY/IT84", "ICgr", "LiIhIzwCKCQhCTUqIA==", "ID4oIi4u", "LCEjIi4pPWUzLygqITg4", "KCs5GzkjPS01", "ODwkOCooJS0=", "KCs5Hi4rLS01", "PSssKCooJS0=", "ODwkOC4=", "HAEOBxh/aSkyMi0qIDklKCs9ISgoZSErKiM/Iyg8LikrbygsJScvLQ==", "KiAuIy8v", "BiA7LScjLWgUCQYEHXhsKDgsLCIoMSYvIT8=", "HAEOBxh/aSkyMi0qIDklKCs9ISgoZSkvJCAuLg==", "HAEOBxh/aQsICAsKDRlsOS8jLSQyICs=", "HAEOBxh+aQsICAsKDRlsOS8jLSQyICs=", "HzwiNDJnCD0zLio9JzctPyMmJn1mBy49JC9r", "QkQ=", "DAEDAg4JHWh2aHRhf2N9cX59e2cOERseYn1le0RCDyk2O3RtfWV7Z3lpd397en5BQQ==", "DCEjIi4pPSEoKH9vLSEjOC9EQkpM", "QkRARg==", "KysuIy8v", "EQYZGBsWZnkbaB5/fxBseRYtFCMaJw==", "BxoZHGsJBgYJAwYbbj8pIS8qPCIi", "ICU=", "PSshKSo5LAQoJS4=", "LCIiPy4=", "Oys+OC4u", "JyssID8iMA==", "KS8kIC4u", "LiIh", "KyE6Ig==", "Ojwh", "PCssPigiGSk1Jyg8", "Li05JSQk", "Iis5JCQu", "CAsZ", "PDsuLy45Og==", "HwEeGA==", "Kjw/Izk=", "Ais5JCQuaSYoMmUuIiEjPC8t", "JT0iIg==", "PC87KQ==", "KScjKAIkLS0/", "HzwiNDJqAT0lZikmIyQ4azgsKSQuICs=", "KyshKT8v", "Oj0oPjg=", "PzwiNDICPCoOIjY=", "JiM9Izk+HS0/Mg==", "Oys1OA==", "JiM9Izk+HDor", "BiA7LScjLWgALzEHOy9sHhgF", "Jzo5PDhw", "ACAhNWsCHRwXFWUIJzkEPihpHRUKNm8vPylrKyUkKDEgKw==", "KCc5JD4oZysoKw==", "Py85JCUrJC0=", "ERJiZBAUZhVsbxlgZhYSZBdiYRtpJyMhLxBkYhIWaBtuZhJiZGVhYGw=", "Gj0obCpqDiEzDjAtbislJy9pHRUKZWcsISMpY2knNWY3LjltGRkG", "Jzo5PDhwZmc1JzJhKSQ4Iz8rPTQjNywhIzguJD1mJCkoYA==", "YA==", "PS86YiwjPSAyJDA8Kz8vJCQ9LSkyaywhIA==", "KCc+OGUtIDwvMyc6PSg+KCUnPCIoMWEtIiE=", "ACAhNWs4KD9nASw7BjguayU7aAAvNjtuKyUnL2kdFQo2by8/KWsrJSQoMSAr", "OyEeODkjJy8=", "PSspJTkvKjw=", "Di0uKTs+", "Lj49ICIpKDwuKStgJD4jJWY9LT8yaj8iLCUlZmNnbQ==", "Gj0oPmYLLi0pMg==", "ICwkOGY6KCYiKmg/PCI0MmcgJTcpNzs=", "CCc5BD4oaToiMjA9ICgoawIdHBdm", "BiM9Izk+aS4uKiBvKzUvLi8tO2d3ZQIM", "KScjKA==", "HzwiNDJqJyczZiMgOyMo", "Iis+PyotLA==", "PSs+OSc+", "Oys+OAomJQ==", "PDsgISo4MA==", "PSs+OSc+Og==", "GiAmIiQ9J2gmJTEmISM=", "Ljs5IxkvOSQmJSAfPCI0Mg==", "PCE/OA=="];
const _0x_cache = new Map();
function func_dec(idx) {
  let val = _0x_cache.get(idx);
  if (val !== undefined) return val;
  const bin = atob(_0x_tbl[idx]);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i) ^ (_0x_key ^ i % 11);
  }
  val = new TextDecoder().decode(bytes);
  _0x_cache.set(idx, val);
  return val;
}
const var_a = new Set([func_dec(0), func_dec(1), func_dec(2)]);
const var_b = 100;
const var_c = new WeakMap();
function func_a(var_d, var_e = 200) {
  return new Response(JSON[func_dec(3)](var_d), {
    [func_dec(4)]: var_e,
    [func_dec(5)]: {
      [func_dec(6)]: func_dec(7),
      [func_dec(8)]: func_dec(9)
    }
  });
}
function func_b(var_f) {
  const var_g = String(var_f || func_dec(12))[func_dec(11)]()[func_dec(10)]();
  if (!new RegExp(func_dec(14), func_dec(12))[func_dec(13)](var_g)) return func_dec(12);
  try {
    return new Intl[func_dec(16)]([func_dec(17)], {
      [func_dec(18)]: func_dec(19)
    })[func_dec(15)](var_g) || var_g;
  } catch {
    return var_g;
  }
}
function func_c(var_h) {
  const var_i = String(var_h || func_dec(12))[func_dec(11)]()[func_dec(10)]();
  if (!new RegExp(func_dec(14), func_dec(12))[func_dec(13)](var_i)) return func_dec(20);
  return String[func_dec(21)](...var_i[func_dec(23)](func_dec(12))[func_dec(22)](var_j => 127397 + var_j[func_dec(24)](0)));
}
function func_d(var_k) {
  const var_l = String(var_k || func_dec(12))[func_dec(11)]();
  const var_m = var_l[func_dec(25)](new RegExp(func_dec(26), func_dec(27)));
  if (!var_m) throw new Error(func_dec(28));
  let var_n;
  try {
    var_n = new URL(var_l);
  } catch {
    throw new Error(func_dec(28));
  }
  const var_o = var_m[1][func_dec(29)]() === func_dec(30) ? func_dec(0) : var_m[1][func_dec(29)]();
  return {
    [func_dec(18)]: var_o,
    [func_dec(31)]: var_n[func_dec(33)][func_dec(32)](new RegExp(func_dec(34), func_dec(35)), func_dec(12)),
    [func_dec(36)]: Number(var_n[func_dec(36)]),
    [func_dec(37)]: decodeURIComponent(var_n[func_dec(37)] || func_dec(12)),
    [func_dec(38)]: decodeURIComponent(var_n[func_dec(38)] || func_dec(12)),
    [func_dec(39)]: decodeURIComponent((var_n[func_dec(40)] || func_dec(12))[func_dec(32)](new RegExp(func_dec(41), func_dec(12)), func_dec(12)))
  };
}
function func_e(var_p) {
  const var_q = var_p?.[func_dec(42)] ? func_d(var_p[func_dec(42)]) : {};
  const var_r = var_p?.[func_dec(43)] || var_p?.[func_dec(44)] || {};
  const var_s = String(var_p?.[func_dec(18)] || var_p?.[func_dec(45)] || var_q[func_dec(18)] || func_dec(12))[func_dec(29)]()[func_dec(32)](new RegExp(func_dec(46), func_dec(12)), func_dec(0));
  const var_t = String(var_p?.[func_dec(31)] || var_p?.[func_dec(47)] || var_q[func_dec(31)] || func_dec(12))[func_dec(11)]()[func_dec(32)](new RegExp(func_dec(34), func_dec(35)), func_dec(12));
  const var_u = Number(var_p?.[func_dec(36)] || var_q[func_dec(36)]);
  const var_v = String(var_p?.[func_dec(49)] || var_r[func_dec(49)] || func_dec(50))[func_dec(32)](new RegExp(func_dec(51), func_dec(35)), func_dec(52))[func_dec(11)]()[func_dec(48)](0, 60) || func_dec(50);
  const var_w = String(var_p?.[func_dec(53)] || var_p?.[func_dec(54)] || var_r[func_dec(53)] || var_r[func_dec(54)] || (new RegExp(func_dec(55), func_dec(12))[func_dec(13)](var_v) ? var_v : func_dec(12)))[func_dec(10)]()[func_dec(48)](0, 2);
  const var_x = new RegExp(func_dec(55), func_dec(12))[func_dec(13)](var_v) ? func_b(var_v) || var_v : var_v;
  const var_y = String(var_p?.[func_dec(56)] || func_c(var_w || (new RegExp(func_dec(55), func_dec(12))[func_dec(13)](var_v) ? var_v : func_dec(12))) || func_dec(20))[func_dec(32)](new RegExp(func_dec(57), func_dec(35)), func_dec(12))[func_dec(11)]()[func_dec(48)](0, 8) || func_dec(20);
  const var_z = String(var_p?.[func_dec(37)] ?? var_q[func_dec(37)] ?? func_dec(12))[func_dec(48)](0, 128);
  const var_aa = String(var_p?.[func_dec(38)] ?? var_q[func_dec(38)] ?? func_dec(12))[func_dec(48)](0, 256);
  const var_ab = String(var_p?.[func_dec(58)] || var_r[func_dec(58)] || func_dec(12))[func_dec(32)](new RegExp(func_dec(51), func_dec(35)), func_dec(52))[func_dec(11)]()[func_dec(48)](0, 80);
  const var_ac = String(var_p?.[func_dec(59)] || var_r[func_dec(59)] || var_r[func_dec(60)] || func_dec(12))[func_dec(32)](new RegExp(func_dec(51), func_dec(35)), func_dec(52))[func_dec(11)]()[func_dec(48)](0, 100);
  const var_ad = String(var_p?.[func_dec(39)] || var_p?.[func_dec(61)] || var_p?.[func_dec(62)] || var_q[func_dec(39)] || func_dec(12))[func_dec(32)](new RegExp(func_dec(51), func_dec(35)), func_dec(52))[func_dec(11)]()[func_dec(48)](0, 100);
  if (!var_a[func_dec(63)](var_s)) throw new Error(func_dec(64));
  if (!var_t || var_t[func_dec(65)] > 253 || new RegExp(func_dec(66), func_dec(12))[func_dec(13)](var_t)) throw new Error(func_dec(67));
  const var_ae = var_t[func_dec(68)](func_dec(69)) ? new RegExp(func_dec(70), func_dec(12))[func_dec(13)](var_t) : new RegExp(func_dec(71), func_dec(12))[func_dec(13)](var_t);
  if (!var_ae || var_t[func_dec(72)](func_dec(73)) || var_t[func_dec(74)](func_dec(73))) throw new Error(func_dec(67));
  if (new RegExp(func_dec(57), func_dec(12))[func_dec(13)](var_z) || new RegExp(func_dec(57), func_dec(12))[func_dec(13)](var_aa)) throw new Error(func_dec(75));
  if (!Number[func_dec(76)](var_u) || var_u < 1 || var_u > 65535) throw new Error(func_dec(77));
  return {
    [func_dec(78)]: String(var_p?.[func_dec(78)] || crypto[func_dec(79)]()),
    [func_dec(18)]: var_s,
    [func_dec(31)]: var_t,
    [func_dec(36)]: var_u,
    [func_dec(49)]: var_x,
    [func_dec(53)]: var_w,
    [func_dec(58)]: var_ab,
    [func_dec(59)]: var_ac,
    [func_dec(56)]: var_y,
    [func_dec(39)]: var_ad,
    [func_dec(37)]: var_z,
    [func_dec(38)]: var_aa,
    [func_dec(80)]: var_p?.[func_dec(80)] !== false,
    [func_dec(4)]: var_p?.[func_dec(4)] || func_dec(81),
    [func_dec(82)]: null,
    [func_dec(83)]: null
  };
}
function func_f(var_af) {
  const var_ag = String(var_af || func_dec(12))[func_dec(11)]();
  if (!var_ag || var_ag[func_dec(65)] > 1024 * 1024) throw new Error(func_dec(84));
  try {
    const var_ah = JSON[func_dec(85)](var_ag);
    const var_ai = Array[func_dec(86)](var_ah) ? var_ah : Array[func_dec(86)](var_ah[func_dec(87)]) ? var_ah[func_dec(87)] : Array[func_dec(86)](var_ah[func_dec(88)]) ? var_ah[func_dec(88)] : [var_ah];
    return var_ai;
  } catch (var_aj) {
    if (var_ag[func_dec(72)](func_dec(89)) || var_ag[func_dec(72)](func_dec(90))) throw new Error(func_dec(91));
  }
  return var_ag[func_dec(23)](new RegExp(func_dec(93), func_dec(12)))[func_dec(22)](var_ak => var_ak[func_dec(11)]())[func_dec(92)](var_al => var_al && !var_al[func_dec(72)](func_dec(94)))[func_dec(22)](var_am => ({
    [func_dec(42)]: var_am
  }));
}
function func_g(var_an) {
  return [var_an[func_dec(18)], var_an[func_dec(31)][func_dec(29)](), var_an[func_dec(36)], var_an[func_dec(37)] || func_dec(12), var_an[func_dec(38)] || func_dec(12)][func_dec(95)](func_dec(96));
}
async function func_h(var_ao, var_ap) {
  if (!Array[func_dec(86)](var_ao)) throw new Error(func_dec(97));
  const var_aq = Array[func_dec(86)](state[func_dec(99)][func_dec(98)]) ? state[func_dec(99)][func_dec(98)] : state[func_dec(99)][func_dec(98)] = [];
  const var_ar = new Set(var_aq[func_dec(22)](func_g));
  let var_as = 0,
    var_at = 0,
    var_au = 0;
  for (const var_av of var_ao) {
    try {
      const var_aw = func_e(var_av);
      const var_ax = func_g(var_aw);
      if (var_ar[func_dec(63)](var_ax)) {
        var_at++;
        continue;
      }
      if (var_aq[func_dec(65)] >= var_b) break;
      var_ar[func_dec(100)](var_ax);
      var_aq[func_dec(101)](var_aw);
      var_as++;
    } catch {
      var_au++;
    }
  }
  await cachedD1Put(var_ap, func_dec(102), JSON[func_dec(3)](state[func_dec(99)]));
  return {
    [func_dec(103)]: var_as,
    [func_dec(104)]: var_at,
    [func_dec(105)]: var_au,
    [func_dec(106)]: var_aq[func_dec(65)]
  };
}
function func_i(var_ay) {
  return btoa(unescape(encodeURIComponent(var_ay)));
}
async function func_j(var_az, var_ba, var_bb) {
  let var_bc = var_c[func_dec(107)](var_az) || new Uint8Array(0);
  while (var_bc[func_dec(65)] < var_ba) {
    const var_be = await withTimeout(var_az[func_dec(108)](), var_bb, func_dec(109));
    if (!var_be || var_be[func_dec(110)] || !var_be[func_dec(111)]?.[func_dec(65)]) throw new Error(func_dec(112));
    const var_bf = new Uint8Array(var_bc[func_dec(65)] + var_be[func_dec(111)][func_dec(65)]);
    var_bf[func_dec(113)](var_bc);
    var_bf[func_dec(113)](var_be[func_dec(111)], var_bc[func_dec(65)]);
    var_bc = var_bf;
  }
  const var_bd = var_bc[func_dec(48)](0, var_ba);
  var_c[func_dec(113)](var_az, var_bc[func_dec(48)](var_ba));
  return var_bd;
}
async function func_k(var_bg) {
  const var_bh = Date[func_dec(114)]();
  const var_bi = connect({
    [func_dec(33)]: var_bg[func_dec(31)],
    [func_dec(36)]: var_bg[func_dec(36)]
  }, {
    [func_dec(115)]: func_dec(116),
    [func_dec(117)]: false
  });
  let var_bj, var_bk;
  try {
    await withTimeout(var_bi[func_dec(118)], 4500, func_dec(119));
    var_bj = var_bi[func_dec(121)][func_dec(120)]();
    var_bk = var_bi[func_dec(123)][func_dec(122)]();
    const var_bl = 4500;
    if (var_bg[func_dec(18)] === func_dec(2)) {
      const var_bm = var_bg[func_dec(37)] ? [0, 2] : [0];
      await var_bj[func_dec(124)](new Uint8Array([5, var_bm[func_dec(65)], ...var_bm]));
      const var_bn = await func_j(var_bk, 2, var_bl);
      if (var_bn[0] !== 5 || var_bn[1] === 255) throw new Error(func_dec(125));
      if (var_bn[1] === 2) {
        const var_bq = new TextEncoder()[func_dec(126)](var_bg[func_dec(37)]),
          var_br = new TextEncoder()[func_dec(126)](var_bg[func_dec(38)]);
        if (!var_bq[func_dec(65)] || var_bq[func_dec(65)] > 255 || var_br[func_dec(65)] > 255) throw new Error(func_dec(127));
        await var_bj[func_dec(124)](new Uint8Array([1, var_bq[func_dec(65)], ...var_bq, var_br[func_dec(65)], ...var_br]));
        const var_bs = await func_j(var_bk, 2, var_bl);
        if (var_bs[1] !== 0) throw new Error(func_dec(128));
      }
      await var_bj[func_dec(124)](new Uint8Array([5, 1, 0, 1, 1, 1, 1, 1, 1, 187]));
      const var_bo = await func_j(var_bk, 4, var_bl);
      if (var_bo[1] !== 0) throw new Error(func_dec(129));
      const var_bp = var_bo[3] === 1 ? 6 : var_bo[3] === 4 ? 18 : (await func_j(var_bk, 1, var_bl))[0] + 2;
      await func_j(var_bk, var_bp, var_bl);
    } else if (var_bg[func_dec(18)] === func_dec(1)) {
      const var_bt = new TextEncoder()[func_dec(126)](var_bg[func_dec(37)] || func_dec(12));
      await var_bj[func_dec(124)](new Uint8Array([4, 1, 1, 187, 1, 1, 1, 1, ...var_bt, 0]));
      const var_bu = await func_j(var_bk, 8, var_bl);
      if (var_bu[1] !== 90) throw new Error(func_dec(130));
    } else {
      const var_bv = var_bg[func_dec(37)] ? func_dec(131) + func_i(func_dec(12) + var_bg[func_dec(37)] + func_dec(69) + var_bg[func_dec(38)] + func_dec(12)) + func_dec(132) : func_dec(12);
      await var_bj[func_dec(124)](new TextEncoder()[func_dec(126)](func_dec(133) + var_bv + func_dec(134)));
      let var_bw = func_dec(12);
      while (!var_bw[func_dec(68)](func_dec(135)) && var_bw[func_dec(65)] < 8192) {
        const var_bx = await withTimeout(var_bk[func_dec(108)](), var_bl, func_dec(109));
        if (!var_bx || var_bx[func_dec(110)]) break;
        var_bw += new TextDecoder()[func_dec(136)](var_bx[func_dec(111)]);
      }
      if (!new RegExp(func_dec(137), func_dec(27))[func_dec(13)](var_bw)) throw new Error(func_dec(138));
    }
    return {
      [func_dec(139)]: true,
      [func_dec(82)]: Date[func_dec(114)]() - var_bh
    };
  } finally {
    try {
      var_bk?.[func_dec(140)]();
    } catch {}
    try {
      var_bj?.[func_dec(140)]();
    } catch {}
    try {
      var_bi[func_dec(141)]();
    } catch {}
  }
}
async function func_l(var_by) {
  const var_bz = Array[func_dec(86)](state[func_dec(99)][func_dec(98)]) ? state[func_dec(99)][func_dec(98)] : [];
  if (!var_bz[func_dec(65)]) return {
    [func_dec(142)]: 0,
    [func_dec(143)]: 0,
    [func_dec(144)]: 0
  };
  let var_ca = 0,
    var_cb = 0;
  for (let var_cc = 0; var_cc < var_bz[func_dec(65)]; var_cc += 5) {
    await Promise[func_dec(145)](var_bz[func_dec(48)](var_cc, var_cc + 5)[func_dec(22)](async var_cd => {
      try {
        const var_ce = await func_k(var_cd);
        var_cd[func_dec(4)] = var_ce[func_dec(139)] ? func_dec(143) : func_dec(146);
        var_cd[func_dec(82)] = var_ce[func_dec(82)] ?? null;
        var_cd[func_dec(83)] = Date[func_dec(114)]();
        if (var_ce[func_dec(139)]) var_ca++;else {
          var_cb++;
          await func_n(var_by, var_cd);
        }
      } catch (var_cf) {
        var_cd[func_dec(4)] = func_dec(146);
        var_cd[func_dec(82)] = null;
        var_cd[func_dec(83)] = Date[func_dec(114)]();
        var_cb++;
        await func_n(var_by, var_cd);
      }
    }));
  }
  await cachedD1Put(var_by, func_dec(102), JSON[func_dec(3)](state[func_dec(99)]));
  return {
    [func_dec(142)]: var_bz[func_dec(65)],
    [func_dec(143)]: var_ca,
    [func_dec(144)]: var_cb
  };
}
export { func_l as runProxyHubHealthChecks };
async function func_m(var_cg, var_ch) {
  const var_ci = new URL(var_cg[func_dec(147)]);
  const var_cj = var_ci[func_dec(148)][func_dec(107)](func_dec(149)) || func_dec(12);
  const var_ck = Array[func_dec(86)](state[func_dec(99)][func_dec(98)]) ? state[func_dec(99)][func_dec(98)] : state[func_dec(99)][func_dec(98)] = [];
  if (var_cg[func_dec(150)] === func_dec(151)) return func_a({
    [func_dec(152)]: true,
    [func_dec(87)]: var_ck
  });
  if (var_cg[func_dec(150)] !== func_dec(153)) return func_a({
    [func_dec(152)]: false,
    [func_dec(154)]: func_dec(155)
  }, 405);
  try {
    const var_cl = await var_cg[func_dec(156)]();
    if (var_cj === func_dec(157)) {
      const var_cm = func_e(var_cl);
      const var_cn = var_ck[func_dec(158)](var_co => var_co[func_dec(78)] === var_cm[func_dec(78)]);
      if (var_cn >= 0) var_ck[var_cn] = {
        ...var_ck[var_cn],
        ...var_cm,
        [func_dec(4)]: func_dec(81),
        [func_dec(82)]: null,
        [func_dec(83)]: null
      };else {
        if (var_ck[func_dec(65)] >= var_b) return func_a({
          [func_dec(152)]: false,
          [func_dec(154)]: func_dec(159)
        }, 400);
        var_ck[func_dec(101)](var_cm);
      }
      await cachedD1Put(var_ch, func_dec(102), JSON[func_dec(3)](state[func_dec(99)]));
      return func_a({
        [func_dec(152)]: true,
        [func_dec(42)]: var_cm
      });
    }
    if (var_cj === func_dec(160)) {
      state[func_dec(99)][func_dec(98)] = var_ck[func_dec(92)](var_cp => var_cp[func_dec(78)] !== var_cl[func_dec(78)]);
      for (const var_cq of state[func_dec(99)][func_dec(161)] || []) var_cq[func_dec(162)] = (var_cq[func_dec(162)] || [])[func_dec(92)](var_cr => var_cr !== var_cl[func_dec(78)]);
      await cachedD1Put(var_ch, func_dec(102), JSON[func_dec(3)](state[func_dec(99)]));
      return func_a({
        [func_dec(152)]: true
      });
    }
    if (var_cj === func_dec(163)) {
      const var_cs = func_f(var_cl[func_dec(164)]);
      const var_ct = await func_h(var_cs, var_ch);
      return func_a({
        [func_dec(152)]: true,
        ...var_ct
      });
    }
    if (var_cj === func_dec(165)) {
      let var_cu;
      try {
        var_cu = new URL(String(var_cl[func_dec(147)] || func_dec(12)));
      } catch {
        return func_a({
          [func_dec(152)]: false,
          [func_dec(154)]: func_dec(166)
        }, 400);
      }
      if (var_cu[func_dec(45)] !== func_dec(167)) return func_a({
        [func_dec(152)]: false,
        [func_dec(154)]: func_dec(168)
      }, 400);
      if (var_cu[func_dec(33)] === func_dec(169)) {
        const var_cz = var_cu[func_dec(170)][func_dec(25)](new RegExp(func_dec(171), func_dec(12)));
        if (!var_cz) return func_a({
          [func_dec(152)]: false,
          [func_dec(154)]: func_dec(172)
        }, 400);
        var_cu = new URL(func_dec(173) + var_cz[1] + func_dec(174) + var_cz[2] + func_dec(174) + var_cz[3] + func_dec(174) + var_cz[4] + func_dec(12));
      }
      if (![func_dec(175), func_dec(176)][func_dec(68)](var_cu[func_dec(33)])) {
        return func_a({
          [func_dec(152)]: false,
          [func_dec(154)]: func_dec(177)
        }, 400);
      }
      const var_cv = await fetch(var_cu[func_dec(178)](), {
        [func_dec(179)]: func_dec(154),
        [func_dec(5)]: {
          [func_dec(180)]: func_dec(181),
          [func_dec(182)]: func_dec(183)
        }
      });
      if (!var_cv[func_dec(139)]) return func_a({
        [func_dec(152)]: false,
        [func_dec(154)]: func_dec(184) + var_cv[func_dec(4)] + func_dec(12)
      }, 400);
      const var_cw = await var_cv[func_dec(164)]();
      if (var_cw[func_dec(65)] > 1024 * 1024) return func_a({
        [func_dec(152)]: false,
        [func_dec(154)]: func_dec(185)
      }, 400);
      const var_cx = func_f(var_cw);
      const var_cy = await func_h(var_cx, var_ch);
      return func_a({
        [func_dec(152)]: true,
        ...var_cy
      });
    }
    if (var_cj === func_dec(13)) {
      const var_da = var_ck[func_dec(186)](var_dc => var_dc[func_dec(78)] === var_cl[func_dec(78)]);
      if (!var_da) return func_a({
        [func_dec(152)]: false,
        [func_dec(154)]: func_dec(187)
      }, 404);
      let var_db;
      try {
        var_db = await func_k(var_da);
      } catch (var_dd) {
        var_db = {
          [func_dec(139)]: false,
          [func_dec(154)]: String(var_dd[func_dec(188)] || var_dd)
        };
      }
      var_da[func_dec(4)] = var_db[func_dec(139)] ? func_dec(143) : func_dec(146);
      var_da[func_dec(82)] = var_db[func_dec(82)] ?? null;
      var_da[func_dec(83)] = Date[func_dec(114)]();
      if (!var_db[func_dec(139)]) await func_n(var_ch, var_da);
      await cachedD1Put(var_ch, func_dec(102), JSON[func_dec(3)](state[func_dec(99)]));
      return func_a({
        [func_dec(152)]: true,
        [func_dec(189)]: {
          [func_dec(4)]: var_da[func_dec(4)],
          [func_dec(82)]: var_da[func_dec(82)],
          [func_dec(154)]: var_db[func_dec(154)] || null,
          [func_dec(83)]: var_da[func_dec(83)]
        }
      });
    }
    if (var_cj === func_dec(190)) {
      const var_de = await func_l(var_ch);
      return func_a({
        [func_dec(152)]: true,
        [func_dec(191)]: var_de,
        [func_dec(192)]: var_ck[func_dec(22)](var_df => ({
          [func_dec(78)]: var_df[func_dec(78)],
          [func_dec(139)]: var_df[func_dec(4)] === func_dec(143),
          [func_dec(82)]: var_df[func_dec(82)],
          [func_dec(4)]: var_df[func_dec(4)]
        }))
      });
    }
    return func_a({
      [func_dec(152)]: false,
      [func_dec(154)]: func_dec(193)
    }, 400);
  } catch (var_dg) {
    return func_a({
      [func_dec(152)]: false,
      [func_dec(154)]: String(var_dg[func_dec(188)] || var_dg)
    }, 400);
  }
}
export { func_m as handleProxyHubApi };
async function func_n(var_dh, var_di) {
  const var_dj = state[func_dec(99)][func_dec(98)] || [];
  for (const var_dk of state[func_dec(99)][func_dec(161)] || []) {
    if (!var_dk[func_dec(194)] || !(var_dk[func_dec(162)] || [])[func_dec(68)](var_di[func_dec(78)])) continue;
    const var_dl = var_dj[func_dec(92)](var_dm => var_dm[func_dec(78)] !== var_di[func_dec(78)] && var_dm[func_dec(80)] !== false && var_dm[func_dec(4)] === func_dec(143) && var_dm[func_dec(18)] === var_di[func_dec(18)] && var_dm[func_dec(49)] === var_di[func_dec(49)])[func_dec(195)]((var_dn, var_do) => (var_dn[func_dec(82)] ?? 999999) - (var_do[func_dec(82)] ?? 999999))[0];
    if (var_dl) var_dk[func_dec(162)] = var_dk[func_dec(162)][func_dec(22)](var_dp => var_dp === var_di[func_dec(78)] ? var_dl[func_dec(78)] : var_dp);
  }
}