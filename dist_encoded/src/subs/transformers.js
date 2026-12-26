// @ts-nocheck
import { state, usageTotalBytes, limitReqToBytes, getTransportParams } from "../config.js";
import { registerConfigEntry, generateConfigUuid } from "../crypto.js";
import { preloadIpFlags, getGeoInfo } from "./geo.js";
const _0x_key = 79;
const _0x_tbl = ["Jio=", "Li05JT0vDS0xLyYqByk=", "IS8gKQ==", "CysrLT4mPQ==", "Oj0oPjg=", "PDc+DyQkLyEg", "IysjKz8i", "ISE6", "KSE/CSopIQ==", "KjY9JTkzBDs=", "Jj0dLT45LCw=", "OyEBIzwvOwsmNSA=", "PSs9ICopLA==", "Yg==", "KA==", "", "PDc+GTgrLi0EJyYnKw==", "IycgJT8eJjwmKhcqPw==", "PSs8Pw==", "IycgJT8OKCErPxcqPw==", "Iy8+OA8rMA==", "PD4hJT8=", "OyEEHwQZPTouKCI=", "Gw==", "KxwoPTg=", "Pzs+JA==", "LDs+OCQnBykqIw==", "PzwiNDIDOQ==", "PzwiNDICPCoOIjY=", "Jj0MPjkrMA==", "Ii89", "LCIoLSUDOQ==", "Oj0oPgYlLS0=", "Oj0oPhslOzw0", "Ii81DyQkLyEgNQ==", "PzwiNDIDOQ8iKQ==", "Oj0oPgUlLS00", "IS85en8=", "LCEjIgcjJCEz", "Oj0oPhsrJy0rEzcj", "PCsqASQuLA==", "PCsqHCopIi0zNQ==", "PCsqAC4kLjwvNQ==", "PCsqCC4mKDE0", "PCsqASoyGjgrLzE=", "PCsqASokPCkr", "OyI+ASo5Ig==", "KSchOC44", "KScjKA==", "OyELJTMvLQ==", "GiAhJSYjPS0j", "ASs7KTlqDDA3Lzcq", "LCskIA==", "bwosNThqBS0hMg==", "CjY9JTkvLQ==", "Oj0oKBg+Ow==", "Gj0oKHFq", "bwkPbGRq", "bwkP", "KjY9JTkzGjw1", "CjY9JTkzc2g=", "b2Y=", "Zg==", "KS8mKQglJy4uITY=", "v9HexmsxPDsmISAy", "KiAsLicvLQ==", "v9HeyWsxLDA3Lzc2Mw==", "EzU4PyotLBQ6", "EzUoNDsjOzEbOw==", "LCIoLSUDOTs=", "FBI/ECVmchVs", "OzwkIQ==", "bA==", "KiApPxwjPSA=", "YT4sKy45ZywiMA==", "Iis5PiIpBycjIw==", "Jj4=", "ICwnKSg+", "Ojwh", "PyE9", "ERUsYTELZBIabX8TYRFj", "YA==", "Dw==", "PDosPj85HiEzLg==", "FA==", "PCIkLy4=", "JiApKTMFLw==", "Eg==", "dQ==", "PCIsOi4EJiwiNQ==", "IycjJy4uGSkpIyk8", "JiAuID4uLDs=", "YQ==", "PCEgKQ==", "JSEkIg==", "Py8pHz8rOzw=", "OyEeODkjJy8=", "fw==", "Ii85LyM=", "YTV8YH83", "E2ERKGBu", "dWo=", "dXQ=", "Oys+OA==", "ERIpN3pmejUbaBkrNXxgeDcVZhsiPn5ifjEXZBUsPHdpfDNp", "LCEjLyo+", "IS85en8aOy0hLz0=", "Yw==", "LS8uJz46Gy0rJzw=", "LDs+OCQnGy0rJzw=", "LSE5JA==", "KiAsLicvDSE1IyY7DSIiLSMuOw==", "Ii81", "KSIiIzk=", "OyEYPDsvOwsmNSA=", "ERUMYREXMno6Yg==", "ICg=", "Cyc+PCcrMAYmKyA8", "KiA=", "Ozc9KQ==", "PSsqJSQk", "v9HB3A==", "KTwiIQglLS0XKSwhOg==", "LCYsPgglLS0GMg==", "IS8gKRs4LC4uPg==", "DCE/KQ==", "IS8gKRg+OykzIyI2", "KysrLT4mPQ==", "LiI9JCo=", "GQ==", "NA==", "Mg==", "GQIIHxg=", "GzwiJiok", "KCs5Cj4mJREiJzc=", "KCs5ASQkPSA=", "KCs5CCo+LA==", "LCgaIzkhLDoJJygq", "rdbMo/PF", "KSIsKw==", "NAgBDQw3", "KCc=", "NA0CGQUeGxE6", "LCE4Ij84MA==", "NA0EGBI3", "LCc5NQ==", "NAceHDY=", "Jj09", "NB4fAx8FCgcLOw==", "NBseCRk3", "NB4CHh83", "NB4fCQ0DETU=", "NAcdMQ==", "NAcdEwULBA06", "NAYCHx83", "NAoMGA43", "NAcDCA4SNA==", "NBkCHgAPGzU=", "Ozc9KWY/Oi01azUgPDk=", "OSIoPzg=", "OzwiJiok", "Oj0oPmY6Jjoz", "JyE+OGY6JjozazA8Kz8=", "PzwoKiIyZD00IzdiPiI+Pw==", "OiAmIiQ9Jw==", "Yg0iPi5n", "LDs+OCQnGj0lCCQiKxkpJjolKTMj", "LDs+OCQnGj0lCCQiKwgiKiglLSM=", "PCEuJy4+GSc1MjY=", "e3p+", "IiEpKQ==", "LSs5LQ==", "Ez1m", "bw==", "ERIpN3pmfDVvaxkrNXxgfjdgd2M=", "ICgr", "LTskIC8vOw==", "OyI+JC4mJSc=", "ERIpN3pmejVqGiE0f2F/Nm4=", "ERIpN3pmfzVj", "JCcjKA==", "KSM=", "OS8hOS4=", "Oy09", "KTwsKyYvJzw=", "PCs5OCIkLjs=", "Py8uJy4+Og==", "IysjKz8iOg==", "KyshLTI5", "Ii81HzsmIDw=", "Ii8jOSom", "LCYsPgo+", "Py8/Py4=", "ERIpN3pmfDVqGiE0f2F5NmYVLDx3aXozYBAvMXhkcjtpZzohPyMvJSQoOhkrNXxgeDdkFCM9dGN9MGVv", "LCIsPzgjKg==", "aSggcQ==", "PDo/JSUtIC4+", "aSg/LSwnLCYzew==", "KScjLScnKDss", "JiA5KTk8KCQ=", "EWYZABgVEglqHCRiNH1hchUUY25ufxsCHhMQC2QSJms/f2N0ExZhYGJj", "aS0+cQ==", "PDo/JSUt", "OSIoPzhwZmc=", "cA==", "aQ==", "cg==", "Iy8+OAIkLS0/CSM=", "OjskKA==", "PCs/Oi44", "PyE/OA==", "Gj4+ODkvKCU=", "PCsuOTkjPTE=", "OyI+", "PCAk", "PCs/Oi44JykqIw==", "JyE+OA==", "Py85JA==", "OD0=", "KT4=", "LCIkKSU+ZC4uKCIqPD0+IiQ9", "PS8jKCQn", "LiIhIzwDJzsiJTA9Kw==", "fg==", "Ozw4KQ==", "Pywm", "PCcp", "KSIiOw==", "KiAuPjI6PSEoKA==", "ISEjKQ==", "LiI9Ig==", "PS86", "Oy8q", "v9HZ22s=", "PCs/Oi44FjgoNDE=", "Py8uJy4+Fi0pJSorJyMr", "NzspPA==", "ISs5OyQ4Ig==", "PSssICI+MA==", "PCs/Oi44FiYmKyA=", "JiA+KSg/Oy0=", "OjohPw==", "KScjKy44OTouKDE=", "PS8jKCQnIDIiIg==", "OzwsIjg6Jjoz", "JyssKC44Og==", "ByE+OA==", "PzsvICIpFiMiPw==", "PCYiPj8VICw=", "Oio9", "PCUkPGYpLDozazMqPCQqMg==", "OD1gIzs+Og==", "PSssICI+MGUoNjE8", "PzsvICIpZCMiPw==", "PCYiPj9nICw=", "PzwiOCQpJiQ=", "OSAoND8=", "LiopPi45Og==", "PDo/KSonGi0zMiwhKT4=", "OyI+Hy4+PSEpITY=", "PCs/Oi44BykqIw==", "PSssICI+MBsiMjEmICo/", "PzsvICIpAi0+", "PCYiPj8DLQ==", "OD0eKT8+ICYgNQ==", "KSIsOAYrOQ==", "PzwiNDICPCo=", "LCE4Ij84MAsoIiA=", "LCE4Ij84MBckKSEq", "GiAmIiQ9Jw==", "KTwiIQ==", "LiwuKC4sLiAuLC4jIyMjOzs7OzMzMzg2NDYKCAoMAgACBwcHBwcHBwcXFxccGhgaHBIQEnd3d3x6eHp8cnA=", "JTsjJw==", "OSI=", "Ozw=", "PzwiNDIjOQ==", "Py8jKScDGTs=", "PSshLTIDLTA=", "PzwiOCQ=", "Py8+PzwlOyw=", "YSokPi4pPQ==", "KCsi", "Jj0JJTkvKjw=", "PzwiKiImLA=="];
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
function func_a(var_a = null) {
  let var_b = [{
    [func_dec(0)]: state[func_dec(1)],
    [func_dec(2)]: func_dec(3)
  }];
  if (state[func_dec(5)][func_dec(4)] && state[func_dec(5)][func_dec(4)][func_dec(6)] > 0) {
    const var_c = Date[func_dec(7)]();
    state[func_dec(5)][func_dec(4)][func_dec(8)](var_d => {
      let var_e = false;
      if (var_d[func_dec(9)] && var_c > var_d[func_dec(9)]) var_e = true;
      if (var_d[func_dec(10)]) var_e = true;
      const var_f = var_d[func_dec(0)][func_dec(12)](new RegExp(func_dec(13), func_dec(14)), func_dec(15))[func_dec(11)]();
      const var_g = state[func_dec(16)]?.[func_dec(4)]?.[var_f];
      if (var_d[func_dec(17)] && var_g && var_g[func_dec(18)] >= var_d[func_dec(17)]) var_e = true;
      if (var_d[func_dec(19)] && var_g && var_g[func_dec(20)] === new Date()[func_dec(22)]()[func_dec(21)](func_dec(23))[0] && var_g[func_dec(24)] >= var_d[func_dec(19)]) {
        var_e = true;
      }
      if (!var_e) {
        var_b[func_dec(25)]({
          [func_dec(0)]: var_d[func_dec(0)],
          [func_dec(2)]: var_d[func_dec(2)],
          [func_dec(26)]: var_d[func_dec(26)] || null,
          [func_dec(27)]: var_d[func_dec(27)],
          [func_dec(28)]: Array[func_dec(29)](var_d[func_dec(28)]) ? var_d[func_dec(28)][func_dec(30)](String) : [],
          [func_dec(31)]: var_d[func_dec(31)] || null,
          [func_dec(32)]: var_d[func_dec(32)] || null,
          [func_dec(33)]: var_d[func_dec(33)] || null,
          [func_dec(34)]: var_d[func_dec(34)] || null,
          [func_dec(35)]: var_d[func_dec(35)] || null,
          [func_dec(36)]: var_d[func_dec(36)] || null,
          [func_dec(37)]: var_d[func_dec(37)] || null,
          [func_dec(38)]: var_d[func_dec(38)] || null,
          [func_dec(39)]: var_d[func_dec(39)] || null,
          [func_dec(40)]: var_d[func_dec(40)],
          [func_dec(41)]: var_d[func_dec(41)],
          [func_dec(42)]: var_d[func_dec(42)],
          [func_dec(43)]: var_d[func_dec(43)],
          [func_dec(44)]: var_d[func_dec(44)],
          [func_dec(45)]: var_d[func_dec(45)],
          [func_dec(46)]: var_d[func_dec(46)]
        });
        registerConfigEntry(var_d[func_dec(0)], var_d[func_dec(0)], var_d[func_dec(27)] || func_dec(15));
      }
    });
  }
  if (var_a) {
    const var_h = var_b[func_dec(47)](var_i => var_i[func_dec(2)][func_dec(11)]() === var_a[func_dec(11)]() || var_i[func_dec(0)] === var_a);
    if (var_h[func_dec(6)] > 0) return var_h;
  }
  return var_b;
}
export { func_a as getAllProfiles };
function func_b(var_j = null) {
  let var_k = func_dec(3);
  let var_l = state[func_dec(1)];
  let var_m = 0;
  let var_n = 0;
  const var_o = state[func_dec(5)][func_dec(4)] && state[func_dec(5)][func_dec(4)][func_dec(6)] > 0;
  if (var_o && var_j) {
    const var_w = state[func_dec(5)][func_dec(4)][func_dec(48)](var_x => var_x[func_dec(2)][func_dec(11)]() === var_j[func_dec(11)]() || var_x[func_dec(0)] === var_j);
    if (var_w) {
      var_k = var_w[func_dec(2)];
      var_l = var_w[func_dec(0)];
      var_m = var_w[func_dec(17)] || 0;
      var_n = var_w[func_dec(9)] || 0;
    }
  } else if (!var_o) {
    var_m = state[func_dec(5)][func_dec(17)] || 0;
    var_n = state[func_dec(5)][func_dec(9)] || 0;
  }
  const var_p = var_l[func_dec(12)](new RegExp(func_dec(13), func_dec(14)), func_dec(15))[func_dec(11)]();
  const var_q = state[func_dec(16)]?.[func_dec(4)]?.[var_p] || {
    [func_dec(18)]: 0,
    [func_dec(24)]: 0
  };
  const var_r = usageTotalBytes(var_q);
  const var_s = (var_r / 1073741824)[func_dec(49)](2);
  const var_t = var_m ? (limitReqToBytes(var_m) / 1073741824)[func_dec(49)](2) : func_dec(50);
  let var_u = func_dec(51);
  let var_v = func_dec(51);
  if (var_n) {
    var_u = new Date(var_n)[func_dec(22)]()[func_dec(21)](func_dec(23))[0];
    const var_y = Math[func_dec(52)]((var_n - Date[func_dec(7)]()) / (1000 * 60 * 60 * 24));
    var_v = var_y >= 0 ? func_dec(15) + var_y + func_dec(53) : func_dec(54);
  }
  return {
    [func_dec(55)]: func_dec(56) + var_s + func_dec(57) + var_t + func_dec(58),
    [func_dec(59)]: func_dec(60) + var_u + func_dec(61) + var_v + func_dec(62)
  };
}
export { func_b as getSubscriptionStats };
function func_c(var_z = null) {
  const var_aa = func_b(var_z);
  const var_ab = state[func_dec(5)][func_dec(63)] || [{
    [func_dec(2)]: func_dec(64),
    [func_dec(65)]: true
  }, {
    [func_dec(2)]: func_dec(66),
    [func_dec(65)]: true
  }];
  return var_ab[func_dec(47)](var_ac => var_ac && var_ac[func_dec(65)] && var_ac[func_dec(2)])[func_dec(30)](var_ad => var_ad[func_dec(2)][func_dec(12)](new RegExp(func_dec(67), func_dec(14)), var_aa[func_dec(55)])[func_dec(12)](new RegExp(func_dec(68), func_dec(14)), var_aa[func_dec(59)]));
}
export { func_c as getFakeConfigNames };
function func_d(var_ae, var_af = null) {
  const var_ag = var_af || state[func_dec(5)][func_dec(69)];
  let var_ah = var_ag ? var_ag[func_dec(21)](new RegExp(func_dec(70), func_dec(15)))[func_dec(30)](var_ai => var_ai[func_dec(71)]()[func_dec(21)](func_dec(72))[0][func_dec(71)]())[func_dec(47)](Boolean) : [];
  if (var_ah[func_dec(6)] === 0) var_ah = [var_ae[func_dec(73)](func_dec(74)) ? state[func_dec(5)][func_dec(75)] : var_ae];
  return var_ah;
}
export { func_d as getCleanIps };
function func_e(var_aj, var_ak = null) {
  const var_al = var_ak || state[func_dec(5)][func_dec(69)];
  let var_am = var_al ? var_al[func_dec(21)](new RegExp(func_dec(70), func_dec(15)))[func_dec(30)](var_an => {
    const var_ao = var_an[func_dec(71)]();
    if (!var_ao) return null;
    const var_ap = var_ao[func_dec(21)](func_dec(72));
    const var_aq = var_ap[0][func_dec(71)]();
    const var_ar = (var_ap[1] || func_dec(15))[func_dec(71)]();
    return var_aq ? {
      [func_dec(76)]: var_aq,
      [func_dec(2)]: var_ar
    } : null;
  })[func_dec(47)](Boolean) : [];
  if (var_am[func_dec(6)] === 0) {
    var_am = [{
      [func_dec(76)]: var_aj[func_dec(73)](func_dec(74)) ? state[func_dec(5)][func_dec(75)] : var_aj,
      [func_dec(2)]: func_dec(15)
    }];
  }
  return var_am;
}
export { func_e as getCleanIpsWithNames };
function func_f(var_as) {
  let var_at = var_as && typeof var_as === func_dec(77) ? var_as[func_dec(78)] || func_dec(15) : var_as || func_dec(15);
  var_at = String(var_at)[func_dec(71)]()[func_dec(12)](new RegExp(func_dec(80), func_dec(15)), func_dec(15))[func_dec(21)](func_dec(81))[0][func_dec(21)](func_dec(82))[func_dec(79)]();
  if (var_at[func_dec(83)](func_dec(84))) return var_at[func_dec(85)](0, var_at[func_dec(86)](func_dec(87)) + 1);
  return var_at[func_dec(21)](func_dec(88))[0];
}
export { func_f as linkedPanelHost };
function func_g() {
  const var_au = [];
  if (state[func_dec(5)][func_dec(89)]) {
    var_au[func_dec(25)](...state[func_dec(5)][func_dec(89)][func_dec(21)](new RegExp(func_dec(70), func_dec(15)))[func_dec(30)](var_av => var_av[func_dec(71)]())[func_dec(47)](Boolean));
  }
  if (Array[func_dec(29)](state[func_dec(5)][func_dec(90)])) {
    var_au[func_dec(25)](...state[func_dec(5)][func_dec(90)][func_dec(30)](func_f)[func_dec(47)](Boolean));
  }
  return [...new Set(var_au)];
}
export { func_g as getGlobalNodeHosts };
function func_h(var_aw, var_ax) {
  const var_ay = var_ax && var_ax[func_dec(39)] ? var_ax[func_dec(39)] : var_aw;
  const var_az = [];
  if (var_ax && var_ax[func_dec(36)] && var_ax[func_dec(36)][func_dec(71)]()) {
    var_az[func_dec(25)](...var_ax[func_dec(36)][func_dec(21)](new RegExp(func_dec(70), func_dec(15)))[func_dec(30)](var_ba => func_f(var_ba[func_dec(71)]()))[func_dec(47)](Boolean));
  } else {
    var_az[func_dec(25)](func_f(var_ay));
    var_az[func_dec(25)](...func_g());
  }
  return [...new Set(var_az)];
}
export { func_h as getProfileHostNames };
function func_i(var_bb) {
  if (!var_bb) return [];
  return var_bb[func_dec(21)](new RegExp(func_dec(70), func_dec(15)))[func_dec(30)](var_bc => {
    const var_bd = var_bc[func_dec(71)]();
    if (!var_bd) return func_dec(15);
    const var_be = var_bd[func_dec(21)](func_dec(72))[0][func_dec(21)](func_dec(82))[0];
    if (var_be[func_dec(91)](func_dec(88)) && !var_be[func_dec(91)](func_dec(87))) return var_be[func_dec(21)](func_dec(88))[0];
    if (var_be[func_dec(83)](func_dec(84)) && var_be[func_dec(91)](func_dec(87))) return var_be[func_dec(21)](func_dec(87))[0][func_dec(12)](func_dec(84), func_dec(15));
    return var_be;
  })[func_dec(47)](Boolean);
}
export { func_i as getProxyIpsArray };
function func_j(var_bf, var_bg) {
  if (!var_bg || !var_bf) return null;
  const var_bh = var_bf[func_dec(21)](func_dec(92));
  if (var_bh[func_dec(6)] !== 4 || var_bh[func_dec(93)](var_bk => isNaN(parseInt(var_bk)))) return null;
  const var_bi = var_bh[func_dec(30)](var_bl => parseInt(var_bl)[func_dec(96)](16)[func_dec(95)](2, func_dec(97)))[func_dec(94)](func_dec(15));
  const var_bj = var_bi[func_dec(98)](new RegExp(func_dec(99), func_dec(14)))[func_dec(94)](func_dec(88));
  return var_bg[func_dec(12)](new RegExp(func_dec(100), func_dec(15)), func_dec(15))[func_dec(12)](new RegExp(func_dec(101), func_dec(15)), func_dec(15)) + func_dec(102) + var_bj;
}
export { func_j as ipv4ToNat64 };
function func_k(var_bm, var_bn) {
  let var_bo = func_i(var_bm);
  if (var_bn) {
    const var_bp = var_bn[func_dec(21)](new RegExp(func_dec(70), func_dec(15)))[func_dec(30)](var_br => var_br[func_dec(71)]())[func_dec(47)](Boolean);
    const var_bq = [];
    var_bp[func_dec(8)](var_bs => {
      var_bo[func_dec(8)](var_bt => {
        if (new RegExp(func_dec(104), func_dec(15))[func_dec(103)](var_bt)) {
          const var_bu = func_j(var_bt, var_bs);
          if (var_bu) var_bq[func_dec(25)](var_bu);
        }
      });
    });
    var_bo = var_bo[func_dec(105)](var_bq);
  }
  return var_bo;
}
export { func_k as getProxyIpsWithNat64 };
function func_l(var_bv) {
  const var_bw = [];
  if (var_bv) var_bw[func_dec(25)](...var_bv[func_dec(21)](new RegExp(func_dec(70), func_dec(15)))[func_dec(30)](var_bx => var_bx[func_dec(71)]())[func_dec(47)](Boolean));
  if (state[func_dec(5)][func_dec(106)]) var_bw[func_dec(25)](...state[func_dec(5)][func_dec(106)][func_dec(21)](new RegExp(func_dec(70), func_dec(15)))[func_dec(30)](var_by => var_by[func_dec(71)]())[func_dec(47)](Boolean));
  return [...new Set(var_bw)][func_dec(94)](func_dec(107)) || null;
}
export { func_l as getEffectiveNat64 };
function func_m(var_bz) {
  const var_ca = func_l(var_bz[func_dec(37)]);
  let var_cb = func_k(var_bz[func_dec(27)], var_ca);
  if (var_cb[func_dec(6)] === 0 && state[func_dec(5)][func_dec(108)]) {
    var_cb = func_k(state[func_dec(5)][func_dec(108)], var_ca);
  }
  if (var_cb[func_dec(6)] === 0 && state[func_dec(5)][func_dec(109)]) {
    var_cb = func_k(state[func_dec(5)][func_dec(109)], var_ca);
  }
  return var_cb;
}
export { func_m as getEffectivePips };
function func_n(var_cc, var_cd, var_ce, var_cf, var_cg = 1) {
  if (!var_cd) return var_cc;
  const var_ch = var_ce === func_dec(110) ? 2 : 1;
  const var_ci = var_cf[func_dec(6)];
  const var_cj = state[func_dec(5)][func_dec(111)] ? 2 : 1;
  const var_ck = var_ch * var_ci * var_cj * Math[func_dec(112)](1, var_cg);
  const var_cl = Math[func_dec(112)](1, Math[func_dec(113)](var_cd / var_ck));
  return var_cc[func_dec(85)](0, var_cl);
}
export { func_n as calcEffectiveIps };
function func_o(var_cm) {
  const var_cn = String(var_cm || func_dec(15))[func_dec(71)]()[func_dec(114)]();
  if (!new RegExp(func_dec(115), func_dec(15))[func_dec(103)](var_cn)) return func_dec(15);
  try {
    return new Intl[func_dec(117)]([func_dec(118)], {
      [func_dec(119)]: func_dec(120)
    })[func_dec(116)](var_cn) || var_cn;
  } catch {
    return var_cn;
  }
}
function func_p(var_co) {
  const var_cp = String(var_co || func_dec(15))[func_dec(71)]()[func_dec(114)]();
  if (!new RegExp(func_dec(115), func_dec(15))[func_dec(103)](var_cp)) return func_dec(121);
  return String[func_dec(122)](...var_cp[func_dec(21)](func_dec(15))[func_dec(30)](var_cq => 127397 + var_cq[func_dec(123)](0)));
}
function func_q(var_cr, var_cs, var_ct, var_cu, var_cv, var_cw = null, var_cx = 0, var_cy = func_dec(15), var_cz = false, var_da = null, var_db = null) {
  const var_dc = state[func_dec(5)][func_dec(124)] || func_dec(125);
  const var_dd = var_da || state[func_dec(5)][func_dec(126)] || func_dec(127);
  const var_de = var_cs === func_dec(3) ? func_dec(15) : func_dec(13) + var_cs + func_dec(15);
  const var_df = var_cr === func_dec(128) ? func_dec(129) : func_dec(23);
  if (var_dd[func_dec(91)](func_dec(130)) && var_dd[func_dec(91)](func_dec(131))) {
    const var_dg = var_cw || var_cv;
    const var_dh = var_db || getGeoInfo(var_dg);
    const var_di = var_cr === func_dec(128) ? func_dec(132) : func_dec(133);
    const var_dj = new Date();
    const var_dk = func_dec(15) + var_dj[func_dec(134)]() + func_dec(13) + String(var_dj[func_dec(135)]() + 1)[func_dec(95)](2, func_dec(97)) + func_dec(13) + String(var_dj[func_dec(136)]())[func_dec(95)](2, func_dec(97)) + func_dec(15);
    const var_dl = state[func_dec(5)][func_dec(137)] || state[func_dec(5)][func_dec(2)] || var_cu || func_dec(15);
    const var_dm = var_cz ? func_dec(138) : var_dh[func_dec(139)];
    return var_dd[func_dec(12)](new RegExp(func_dec(140), func_dec(141)), var_dm)[func_dec(12)](new RegExp(func_dec(142), func_dec(141)), var_dh[func_dec(143)])[func_dec(12)](new RegExp(func_dec(144), func_dec(141)), var_dh[func_dec(145)])[func_dec(12)](new RegExp(func_dec(146), func_dec(141)), var_dh[func_dec(147)])[func_dec(12)](new RegExp(func_dec(148), func_dec(141)), var_di)[func_dec(12)](new RegExp(func_dec(149), func_dec(141)), var_cs)[func_dec(12)](new RegExp(func_dec(150), func_dec(141)), var_ct)[func_dec(12)](new RegExp(func_dec(151), func_dec(141)), var_dc)[func_dec(12)](new RegExp(func_dec(152), func_dec(141)), var_cv || func_dec(15))[func_dec(12)](new RegExp(func_dec(153), func_dec(141)), var_cy || func_dec(15))[func_dec(12)](new RegExp(func_dec(154), func_dec(141)), var_cu || func_dec(15))[func_dec(12)](new RegExp(func_dec(155), func_dec(141)), var_dk)[func_dec(12)](new RegExp(func_dec(156), func_dec(141)), String(var_cx))[func_dec(12)](new RegExp(func_dec(157), func_dec(141)), var_dl);
  }
  if (var_dd === func_dec(158)) return func_dec(15) + (var_cr === func_dec(128) ? func_dec(159) : func_dec(160)) + func_dec(13) + var_cs + func_dec(13) + var_ct + func_dec(15);
  if (var_dd === func_dec(161)) return func_dec(15) + var_cs + func_dec(13) + var_ct + func_dec(15);
  if (var_dd === func_dec(162)) return func_dec(15) + var_cu + func_dec(13) + var_ct + func_dec(15) + var_de + func_dec(15);
  if (var_dd === func_dec(163)) return func_dec(15) + var_dc + func_dec(15) + var_de + func_dec(13) + var_ct + func_dec(15);
  if (var_dd === func_dec(76)) return var_cv || func_dec(164);
  return func_dec(15) + var_df + func_dec(165) + var_ct + func_dec(15) + var_de + func_dec(15);
}
export { func_q as getConfigName };
async function func_r(var_dn, var_do = null) {
  try {
    const var_dp = String(state[func_dec(5)][func_dec(166)] || func_dec(15))[func_dec(71)]();
    if (!state[func_dec(5)][func_dec(167)] || !var_dp) return null;
    const var_dq = func_a(var_do);
    const var_dr = var_dq[0];
    if (!var_dr) return null;
    const var_ds = func_h(var_dn, var_dr);
    const var_dt = var_ds[0] || var_dn;
    const var_du = func_e(var_dt, var_dr[func_dec(31)]);
    const var_dv = var_du[0]?.[func_dec(76)] || var_dt;
    const var_dw = var_du[0]?.[func_dec(2)] || func_dec(15);
    const var_dx = func_m(var_dr);
    const var_dy = var_dx[0] || null;
    await preloadIpFlags([var_dv], var_dy ? [var_dy] : []);
    const var_dz = var_dr[func_dec(33)] ? var_dr[func_dec(33)][func_dec(21)](func_dec(107))[func_dec(30)](var_ed => var_ed[func_dec(71)]())[func_dec(47)](Boolean) : state[func_dec(5)][func_dec(168)] ? state[func_dec(5)][func_dec(168)][func_dec(21)](func_dec(107))[func_dec(30)](var_ee => var_ee[func_dec(71)]())[func_dec(47)](Boolean) : [func_dec(169)];
    const var_ea = var_dr[func_dec(32)] || state[func_dec(5)][func_dec(170)];
    const var_eb = var_ea === func_dec(171) ? func_dec(171) : func_dec(128);
    const var_ec = var_dp[func_dec(91)](func_dec(130)) && var_dp[func_dec(91)](func_dec(131)) ? func_q(var_eb, var_dr[func_dec(2)] || func_dec(3), var_dz[0] || func_dec(169), var_dt, var_dv, var_dy, 0, var_dw, false, var_dp) : var_dp;
    return String(var_ec || func_dec(15))[func_dec(12)](new RegExp(func_dec(172), func_dec(14)), func_dec(173))[func_dec(71)]()[func_dec(85)](0, 180) || null;
  } catch (var_ef) {
    return null;
  }
}
export { func_r as getSubscriptionName };
function func_s(var_eg, var_eh) {
  try {
    const var_ei = String(var_eg || func_dec(15))[func_dec(21)](func_dec(107))[func_dec(30)](var_ej => var_ej[func_dec(71)]())[func_dec(47)](Boolean)[func_dec(85)](0, var_eh);
    if (!var_ei[func_dec(6)]) return null;
    for (const var_ek of var_ei) if (!new RegExp(func_dec(174), func_dec(15))[func_dec(103)](var_ek)) return null;
    return var_ei;
  } catch (var_el) {
    return null;
  }
}
export { func_s as parseSegRangeList };
function func_t(var_em) {
  try {
    if (!var_em) return null;
    const var_en = String(var_em[func_dec(40)] || func_dec(175))[func_dec(11)]();
    if (var_en === func_dec(176)) {
      const var_eo = String(var_em[func_dec(41)] || func_dec(15))[func_dec(71)]()[func_dec(85)](0, 32);
      if (!var_eo || var_eo !== func_dec(177) && !new RegExp(func_dec(178), func_dec(15))[func_dec(103)](var_eo)) return null;
      const var_ep = func_s(var_em[func_dec(42)], 8);
      const var_eq = func_s(var_em[func_dec(43)], 8);
      const var_er = String(var_em[func_dec(44)] ?? func_dec(15))[func_dec(71)]();
      if (!var_ep || !var_eq || !new RegExp(func_dec(179), func_dec(15))[func_dec(103)](var_er)) return null;
      return {
        [func_dec(180)]: func_dec(181),
        [func_dec(182)]: {
          [func_dec(183)]: [{
            [func_dec(119)]: func_dec(184),
            [func_dec(185)]: {
              [func_dec(186)]: var_eo,
              [func_dec(187)]: var_ep,
              [func_dec(188)]: var_eq,
              [func_dec(189)]: var_er
            }
          }]
        }
      };
    }
    if (var_en === func_dec(190)) {
      const var_es = String(var_em[func_dec(45)] || func_dec(15))[func_dec(71)]()[func_dec(85)](0, 4000);
      if (!var_es) return null;
      if (var_es[func_dec(191)](0) === func_dec(130)) {
        const var_et = JSON[func_dec(192)](var_es);
        if (!var_et || typeof var_et !== func_dec(77) || !Array[func_dec(29)](var_et[func_dec(183)]) || var_et[func_dec(183)][func_dec(6)] === 0) return null;
        return {
          [func_dec(180)]: func_dec(181),
          [func_dec(182)]: {
            [func_dec(183)]: var_et[func_dec(183)]
          }
        };
      }
      if (new RegExp(func_dec(193), func_dec(15))[func_dec(103)](var_es)) {
        return {
          [func_dec(180)]: func_dec(194),
          [func_dec(182)]: var_es
        };
      }
    }
    return null;
  } catch (var_eu) {
    return null;
  }
}
export { func_t as resolveSegFragment };
function func_u(var_ev) {
  try {
    const var_ew = func_t(var_ev);
    if (!var_ew) return func_dec(15);
    if (var_ew[func_dec(180)] === func_dec(181)) return func_dec(195) + encodeURIComponent(JSON[func_dec(196)](var_ew[func_dec(182)]));
    return func_dec(197) + encodeURIComponent(String(var_ew[func_dec(182)]));
  } catch (var_ex) {
    return func_dec(15);
  }
}
export { func_u as buildSegFragmentParam };
function func_v(var_ey) {
  try {
    const var_ez = func_t(var_ey);
    if (!var_ez) return {};
    if (var_ez[func_dec(180)] === func_dec(181)) return {
      [func_dec(198)]: var_ez[func_dec(182)]
    };
    const var_fa = String(var_ez[func_dec(182)])[func_dec(21)](func_dec(107));
    return {
      [func_dec(184)]: {
        [func_dec(186)]: var_fa[2],
        [func_dec(6)]: var_fa[0],
        [func_dec(199)]: var_fa[1]
      }
    };
  } catch (var_fb) {
    return {};
  }
}
export { func_v as getSegStreamExtra };
function func_w(var_fc) {
  try {
    if (!var_fc || !var_fc[func_dec(46)]) return func_dec(15);
    const var_fd = String(var_fc[func_dec(46)])[func_dec(71)]()[func_dec(85)](0, 2000);
    if (!new RegExp(func_dec(200), func_dec(15))[func_dec(103)](var_fd)) return func_dec(15);
    return func_dec(201) + encodeURIComponent(var_fd);
  } catch (var_fe) {
    return func_dec(15);
  }
}
export { func_w as buildTlsMaskParam };
function func_x(var_ff) {
  try {
    if (!var_ff) return false;
    const var_fg = String(var_ff[func_dec(40)] || func_dec(175))[func_dec(11)]();
    if (var_fg !== func_dec(176) && var_fg !== func_dec(190)) return false;
    return func_u(var_ff) !== func_dec(15);
  } catch (var_fh) {
    return false;
  }
}
export { func_x as isSegEnabled };
function func_y(var_fi) {
  if (!var_fi || typeof var_fi !== func_dec(202) || !var_fi[func_dec(71)]()[func_dec(83)](func_dec(203))) return null;
  try {
    let var_fj = var_fi[func_dec(71)]()[func_dec(85)](8);
    let var_fk = func_dec(15);
    const var_fl = var_fj[func_dec(86)](func_dec(72));
    if (var_fl !== -1) {
      var_fk = decodeURIComponent(var_fj[func_dec(85)](var_fl + 1));
      var_fj = var_fj[func_dec(85)](0, var_fl);
    }
    let var_fm = func_dec(15);
    const var_fn = var_fj[func_dec(86)](func_dec(204));
    if (var_fn !== -1) {
      var_fm = var_fj[func_dec(85)](var_fn + 1);
      var_fj = var_fj[func_dec(85)](0, var_fn);
    }
    const var_fo = {};
    if (var_fm) {
      var_fm[func_dec(21)](func_dec(205))[func_dec(8)](var_fu => {
        const [var_fv, var_fw] = var_fu[func_dec(21)](func_dec(206));
        if (var_fv) var_fo[decodeURIComponent(var_fv)] = decodeURIComponent(var_fw || func_dec(15));
      });
    }
    const var_fp = var_fj[func_dec(86)](func_dec(82));
    if (var_fp === -1) return null;
    const var_fq = var_fj[func_dec(85)](0, var_fp);
    const var_fr = var_fj[func_dec(85)](var_fp + 1);
    let var_fs, var_ft;
    if (var_fr[func_dec(83)](func_dec(84))) {
      const var_fx = var_fr[func_dec(86)](func_dec(87));
      var_fs = var_fr[func_dec(85)](1, var_fx);
      var_ft = parseInt(var_fr[func_dec(85)](var_fx + 2)) || 443;
    } else {
      const var_fy = var_fr[func_dec(207)](func_dec(88));
      var_fs = var_fr[func_dec(85)](0, var_fy);
      var_ft = parseInt(var_fr[func_dec(85)](var_fy + 1)) || 443;
    }
    return {
      [func_dec(208)]: var_fq,
      [func_dec(209)]: var_fs,
      [func_dec(210)]: var_ft,
      [func_dec(2)]: var_fk || func_dec(211),
      [func_dec(212)]: var_fo[func_dec(212)] || func_dec(213),
      [func_dec(214)]: var_fo[func_dec(214)] || var_fo[func_dec(215)] || var_fs,
      [func_dec(216)]: var_fo[func_dec(216)] || var_fs,
      [func_dec(217)]: var_fo[func_dec(217)] || func_dec(81),
      [func_dec(119)]: var_fo[func_dec(119)] || func_dec(218),
      [func_dec(219)]: var_fo[func_dec(219)] || var_fo[func_dec(220)] || func_dec(221),
      [func_dec(222)]: var_fo[func_dec(222)] === func_dec(223) || var_fo[func_dec(222)] === func_dec(224),
      [func_dec(225)]: var_fo[func_dec(225)] || func_dec(15),
      [func_dec(226)]: var_fo[func_dec(226)] || func_dec(15),
      [func_dec(227)]: var_fo[func_dec(227)] || func_dec(15),
      [func_dec(228)]: var_fo[func_dec(228)] || func_dec(229),
      [func_dec(230)]: var_fo[func_dec(230)] || func_dec(15),
      [func_dec(231)]: var_fi
    };
  } catch (var_fz) {
    return null;
  }
}
export { func_y as parseVlessUri };
function func_z(var_ga) {
  if (!var_ga) return null;
  const var_gb = {
    [func_dec(119)]: func_dec(159),
    [func_dec(232)]: func_dec(233) + var_ga[func_dec(2)],
    [func_dec(209)]: var_ga[func_dec(209)],
    [func_dec(234)]: var_ga[func_dec(210)],
    [func_dec(208)]: var_ga[func_dec(208)],
    [func_dec(235)]: func_dec(236),
    [func_dec(237)]: var_ga[func_dec(119)] || func_dec(218),
    [func_dec(213)]: {
      [func_dec(65)]: var_ga[func_dec(212)] === func_dec(213) || var_ga[func_dec(212)] === func_dec(238),
      [func_dec(239)]: var_ga[func_dec(214)],
      [func_dec(240)]: var_ga[func_dec(222)],
      [func_dec(241)]: {
        [func_dec(65)]: true,
        [func_dec(242)]: var_ga[func_dec(219)] || func_dec(243)
      }
    },
    [func_dec(244)]: {
      [func_dec(119)]: var_ga[func_dec(119)] || func_dec(218),
      [func_dec(217)]: var_ga[func_dec(217)] || func_dec(81),
      [func_dec(245)]: {
        [func_dec(246)]: var_ga[func_dec(216)] || var_ga[func_dec(214)]
      }
    }
  };
  if (var_ga[func_dec(227)]) var_gb[func_dec(227)] = var_ga[func_dec(227)];
  if (var_ga[func_dec(225)]) {
    var_gb[func_dec(213)][func_dec(238)] = {
      [func_dec(65)]: true,
      [func_dec(247)]: var_ga[func_dec(225)],
      [func_dec(248)]: var_ga[func_dec(226)] || func_dec(15)
    };
  }
  if (var_ga[func_dec(230)]) var_gb[func_dec(213)][func_dec(230)] = var_ga[func_dec(230)][func_dec(21)](func_dec(107));
  return var_gb;
}
export { func_z as upstreamToSingboxOb };
function func_aa(var_gc) {
  if (!var_gc) return null;
  const var_gd = {
    [func_dec(2)]: var_gc[func_dec(2)],
    [func_dec(119)]: func_dec(159),
    [func_dec(209)]: var_gc[func_dec(209)],
    [func_dec(210)]: var_gc[func_dec(210)],
    [func_dec(208)]: var_gc[func_dec(208)],
    [func_dec(249)]: true,
    [func_dec(213)]: var_gc[func_dec(212)] === func_dec(213) || var_gc[func_dec(212)] === func_dec(238),
    [func_dec(215)]: var_gc[func_dec(214)],
    [func_dec(220)]: var_gc[func_dec(219)] || func_dec(221),
    [func_dec(250)]: var_gc[func_dec(222)],
    [func_dec(237)]: var_gc[func_dec(119)] || func_dec(218),
    [func_dec(251)]: {
      [func_dec(217)]: var_gc[func_dec(217)] || func_dec(81),
      [func_dec(245)]: {
        [func_dec(246)]: var_gc[func_dec(216)] || var_gc[func_dec(214)]
      }
    }
  };
  if (var_gc[func_dec(227)]) var_gd[func_dec(227)] = var_gc[func_dec(227)];
  if (var_gc[func_dec(225)]) {
    var_gd[func_dec(252)] = {
      [func_dec(253)]: var_gc[func_dec(225)],
      [func_dec(254)]: var_gc[func_dec(226)] || func_dec(15)
    };
  }
  if (var_gc[func_dec(230)]) var_gd[func_dec(230)] = var_gc[func_dec(230)][func_dec(21)](func_dec(107));
  return var_gd;
}
export { func_aa as upstreamToClashProxy };
function func_ab(var_ge) {
  if (!var_ge) return null;
  return {
    [func_dec(232)]: func_dec(233) + var_ge[func_dec(2)],
    [func_dec(255)]: func_dec(159),
    [func_dec(185)]: {
      [func_dec(256)]: [{
        [func_dec(257)]: var_ge[func_dec(209)],
        [func_dec(210)]: var_ge[func_dec(210)],
        [func_dec(4)]: [{
          [func_dec(0)]: var_ge[func_dec(208)],
          [func_dec(228)]: var_ge[func_dec(228)] || func_dec(229),
          [func_dec(227)]: var_ge[func_dec(227)] || func_dec(15)
        }]
      }]
    },
    [func_dec(258)]: {
      [func_dec(237)]: var_ge[func_dec(119)] || func_dec(218),
      [func_dec(212)]: var_ge[func_dec(212)] === func_dec(213) || var_ge[func_dec(212)] === func_dec(238) ? func_dec(213) : func_dec(229),
      [func_dec(259)]: var_ge[func_dec(212)] === func_dec(213) ? {
        [func_dec(260)]: var_ge[func_dec(214)],
        [func_dec(222)]: var_ge[func_dec(222)],
        [func_dec(242)]: var_ge[func_dec(219)] || func_dec(221)
      } : undefined,
      [func_dec(261)]: var_ge[func_dec(212)] === func_dec(238) ? {
        [func_dec(260)]: var_ge[func_dec(214)],
        [func_dec(262)]: var_ge[func_dec(225)] || func_dec(15),
        [func_dec(263)]: var_ge[func_dec(226)] || func_dec(15),
        [func_dec(242)]: var_ge[func_dec(219)] || func_dec(221)
      } : undefined,
      [func_dec(264)]: {
        [func_dec(217)]: var_ge[func_dec(217)] || func_dec(81),
        [func_dec(245)]: {
          [func_dec(246)]: var_ge[func_dec(216)] || var_ge[func_dec(214)]
        }
      }
    }
  };
}
export { func_ab as upstreamToV2RayOb };
async function func_ac(var_gf, var_gg = null, var_gh = false) {
  const var_gi = state[func_dec(5)][func_dec(168)] ? state[func_dec(5)][func_dec(168)][func_dec(21)](func_dec(107))[func_dec(30)](var_gq => var_gq[func_dec(71)]())[func_dec(47)](Boolean) : [func_dec(169)];
  const var_gj = func_a(var_gg);
  const var_gk = [...new Set(var_gj[func_dec(265)](var_gr => func_h(var_gf, var_gr)))];
  const var_gl = [];
  const var_gm = [];
  var_gj[func_dec(8)](var_gs => {
    var_gk[func_dec(8)](var_gt => var_gl[func_dec(25)](...func_d(var_gt, var_gs[func_dec(31)])));
    if (var_gs[func_dec(27)]) var_gm[func_dec(25)](...func_i(var_gs[func_dec(27)]));
  });
  if (state[func_dec(5)][func_dec(108)]) var_gm[func_dec(25)](...func_i(state[func_dec(5)][func_dec(108)]));
  if (state[func_dec(5)][func_dec(109)]) var_gm[func_dec(25)](...func_i(state[func_dec(5)][func_dec(109)]));
  await preloadIpFlags(var_gl, var_gm);
  const var_gn = [];
  const var_go = {};
  const func_ad = var_gu => {
    if (!var_go[var_gu]) {
      var_go[var_gu] = 1;
      return var_gu;
    }
    const var_gv = var_go[var_gu];
    var_go[var_gu] = var_gv + 1;
    return func_dec(15) + var_gu + func_dec(13) + var_gv + func_dec(15);
  };
  let var_gp = 0;
  var_gj[func_dec(8)](var_gw => {
    const var_gx = func_m(var_gw);
    const var_gy = var_gw[func_dec(32)] || state[func_dec(5)][func_dec(170)];
    const var_gz = var_gw[func_dec(33)] ? var_gw[func_dec(33)][func_dec(21)](func_dec(107))[func_dec(30)](var_hc => var_hc[func_dec(71)]())[func_dec(47)](Boolean) : var_gi;
    const var_ha = var_gw[func_dec(34)] || null;
    const var_hb = func_h(var_gf, var_gw);
    var_hb[func_dec(8)](var_hd => {
      const var_he = func_e(var_hd, var_gw[func_dec(31)]);
      const var_hf = var_he[func_dec(30)](var_hi => var_hi[func_dec(76)]);
      const var_hg = func_n(var_hf, var_ha, var_gy, var_gz, var_gx[func_dec(6)]);
      const var_hh = {};
      var_he[func_dec(8)](var_hj => {
        var_hh[var_hj[func_dec(76)]] = var_hj[func_dec(2)];
      });
      var_gz[func_dec(8)](var_hk => {
        const var_hl = getTransportParams(var_hk) === func_dec(213);
        var_hg[func_dec(8)](var_hm => {
          const var_hn = var_gx[func_dec(6)] > 0 ? var_gx : [null];
          var_hn[func_dec(8)](var_ho => {
            const var_hp = var_hh[var_hm] || func_dec(15);
            const var_hq = var_gy === func_dec(128) || var_gy === func_dec(110);
            const var_hr = var_gy === func_dec(171) || var_gy === func_dec(110);
            const func_ae = (var_hs, var_ht = false) => {
              const var_hu = !var_ht && Array[func_dec(29)](var_gw[func_dec(28)]) && var_gw[func_dec(28)][func_dec(6)] ? (state[func_dec(5)][func_dec(266)] || [])[func_dec(48)](var_ig => String(var_ig[func_dec(0)]) === String(var_gw[func_dec(28)][0]) && var_ig[func_dec(65)] !== false) : null;
              const var_hv = var_hu?.[func_dec(267)] || var_hu?.[func_dec(268)] || func_dec(15);
              const var_hw = var_hu ? {
                [func_dec(139)]: var_hu[func_dec(139)] || func_p(var_hv),
                [func_dec(143)]: var_hu[func_dec(143)] || func_o(var_hv) || func_dec(269),
                [func_dec(145)]: var_hu[func_dec(145)] || func_dec(15),
                [func_dec(147)]: var_hu[func_dec(147)] || func_dec(15)
              } : null;
              const var_hx = String(state[func_dec(5)][func_dec(126)] || func_dec(127))[func_dec(71)]();
              const var_hy = var_hx && var_hx[func_dec(11)]() !== func_dec(127);
              const var_hz = !var_hy && var_gw[func_dec(26)] ? var_gw[func_dec(26)] : func_q(var_hs === func_dec(159) ? func_dec(128) : func_dec(171), var_gw[func_dec(2)], var_hk, var_hd, var_hm, var_ht ? null : var_ho, var_gp, var_hp, var_ht, null, var_hw);
              const var_ia = func_ad(var_hz);
              const var_ib = generateConfigUuid(var_gw[func_dec(0)], var_ht ? 0xffffffff : var_gp);
              registerConfigEntry(var_ib, var_gw[func_dec(0)], var_ht ? func_dec(15) : var_ho || func_dec(15), var_ht);
              const var_ic = Array[func_dec(270)]({
                [func_dec(6)]: 11
              }, () => func_dec(271)[Math[func_dec(113)](Math[func_dec(221)]() * 62)])[func_dec(94)](func_dec(15));
              const var_id = {
                [func_dec(272)]: var_ic,
                [func_dec(255)]: var_hs === func_dec(159) ? func_dec(273) : func_dec(274),
                [func_dec(170)]: func_dec(275),
                [func_dec(276)]: [],
                [func_dec(277)]: var_gp
              };
              const var_ie = func_dec(81) + btoa(JSON[func_dec(196)](var_id));
              const var_if = getGeoInfo(var_ht ? var_hm : var_ho || var_hm);
              return {
                [func_dec(278)]: var_hs,
                [func_dec(232)]: var_ia,
                [func_dec(209)]: var_hm,
                [func_dec(210)]: parseInt(var_hk),
                [func_dec(208)]: var_ib,
                [func_dec(279)]: var_ht ? func_dec(15) + var_gw[func_dec(0)] + func_dec(280) : var_gw[func_dec(0)],
                [func_dec(213)]: var_hl,
                [func_dec(215)]: var_hd,
                [func_dec(217)]: var_ie,
                [func_dec(281)]: var_if,
                [func_dec(282)]: var_ht,
                [func_dec(283)]: var_gw
              };
            };
            if (var_hq) var_gn[func_dec(25)](func_ae(func_dec(159)));
            if (var_hr) var_gn[func_dec(25)](func_ae(func_dec(160)));
            var_gp++;
            if (state[func_dec(5)][func_dec(111)] && var_gx[func_dec(6)] > 0 && var_ho === var_gx[0]) {
              if (var_hq) var_gn[func_dec(25)](func_ae(func_dec(159), true));
              if (var_hr) var_gn[func_dec(25)](func_ae(func_dec(160), true));
              var_gp++;
            }
          });
        });
      });
    });
  });
  return var_gn;
}
export { func_ac as generateUnifiedProxies };