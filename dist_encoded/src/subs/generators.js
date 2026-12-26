// @ts-nocheck
import { state, fetchT, getAlpha, getBeta } from "../config.js";
import { getFakeConfigNames, generateUnifiedProxies, parseVlessUri, upstreamToClashProxy, upstreamToSingboxOb, upstreamToV2RayOb, buildSegFragmentParam, buildTlsMaskParam, getSegStreamExtra } from "./transformers.js";
const _0x_key = 79;
const _0x_tbl = ["Oj0oPjg=", "PDc+DyQkLyEg", "OyEBIzwvOwsmNSA=", "PSs9ICopLA==", "", "Yg==", "KA==", "KSchOC44", "Jio=", "IS8gKQ==", "KSE/CSopIQ==", "PzwiNDICPCoOIjY=", "Jy8+", "PCs5", "Gj0oPg==", "Ii89", "PzwiNDICPCo=", "KiAsLicvLQ==", "EC8+PyItJy0jEzYqPAMtJi8=", "KCs5", "OzwkIQ==", "IS8gKRg+OykzIyI2", "Oys+OA==", "EzVlc3EMBQkAOgYAGwMYGRM1Cw4SHDMHHhw3GhsHEwkGAAIxGRgPGzQXCRcbMh0eDgwAEDsPFTMHHRMFCwQNOw4KHBoxCAoeDDQOCAEKFjEbBBgCDRVvGTI=", "Jg==", "CQIMCw==", "KSIsKw==", "v9HB3A==", "DAEYAh8YEA==", "LCE4Ij84MA==", "GiAmIiQ9Jw==", "DAcZFQ==", "LCc5NQ==", "Bh0d", "Jj09", "HxwCGAQJBgQ=", "OyEYPDsvOwsmNSA=", "Ozc9KQ==", "Gh0IHg==", "HwEfGA==", "PyE/OA==", "HxwICgIS", "IS8gKRs4LC4uPg==", "DCE/KQ==", "Bh4=", "JyE+OA==", "Bh4SAgoHDA==", "PCE4PigvBykqIw==", "BwEeGA==", "Cw8ZCQ==", "PCIkLy4=", "OyEEHwQZPTouKCI=", "BgAJCRM=", "ED4/IzMzACYjIz0=", "GAEfBw4Y", "LCgaIzkhLDoJJygq", "EzVlFwpnExcabWwTMw==", "KCc=", "LC8hIA==", "Jy8+AzwkGTooNiA9OjQ=", "PzwiOCQ+MDgi", "Ozc9KWY/Oi01azUgPDk=", "Oj0oPmY6Jjoz", "JyE+OGY6JjozazA8Kz8=", "PzwoKiIyZD00IzdiPiI+Pw==", "Jj4=", "OiAmIiQ9Jw==", "bw==", "Ez1m", "Oj0oPiUrJC0=", "dQ==", "Dw==", "Py8+PzwlOyw=", "dWFi", "bA==", "PCs/Oi44", "Oio9", "Jzo5PA==", "PCEuJzg=", "Oy8q", "PCs/Oi44FjgoNDE=", "OSs/PyIlJw==", "PCEuJzh+", "ew==", "eg==", "PzwiOCQpJiQ=", "PCs5OCIkLjs=", "PCs/Oi44Og==", "LiopPi45Og==", "Oj0oPg==", "Py8+Pw==", "IyEq", "Iys7KSc=", "JiArIw==", "OycgKTg+KCU3", "KyA+", "KCEiKycv", "OyI+dmRlcWZ/aH1hdg==", "Kys5Iz44", "PCshKSg+", "IyEuLSc=", "fXx+Yn5kfGZy", "Kyc/KSg+", "PTshKTg=", "IDs5LiQ/Jyw=", "LiA0", "KScjLSc=", "PDo/LT8vLjE=", "PzwoKi44FiE3MHE=", "ID45JSYjOjwuJQ==", "PSs7KTk5LBcqJzU/JyMr", "JiAvIz4kLTs=", "Iic1KS8=", "Iic1KS9nICY=", "Iyc+OC4k", "fnx6YntkeWZ2", "Iyc+OC4kFjgoNDE=", "PCs5EzgzOjwiKxo/PCI0Mg==", "IDs5LiQ/Jyw0", "EBECGR8IBh0JAhYQEQ==", "PSE4OC4=", "Jj4SJTgVOTouMCQ7Kw==", "Li05JSQk", "JycnLSghZCwpNQ==", "Ljs5IxQuLDwiJTEQJyM4LjgvKSQj", "KjY9KTkjJC0pMiQj", "LC8uJC4VLyErIw==", "Py85JA==", "LC8uJC5kLSo=", "PDoiPi4VLSY0", "LCIsPyMVKDgu", "KjY5KTkkKCQYJSohOj8jJyYsOg==", "fnx6YntkeWZ2fHx/d30=", "Li0uKTg5FisoKDE9ISETKiYlJzAZKj0nKiUl", "ZQ==", "Li0uKTg5FisoKDE9ISETKiYlJzAZNT0nOy0/LxYmIjIyIDwm", "IyEqIC48LCQ=", "OC8/IiIkLg==", "PCEuJzhnICY=", "Ljs5JA==", "ISEsOT8i", "PCAkKi0jJy8=", "Kys+OAQ8LDo1LyEq", "OyI+", "PjskLw==", "Jzo5PGYjJw==", "PSE4OCIkLg==", "KyEgLSIkGjw1JzEqKTQ=", "Dj0EPw==", "KScoIC8=", "IDs5LiQ/JywTJyI=", "LSIiLyA=", "LSc5OCQ4Oy0pMg==", "KCsiJTtwOTouMCQ7Kw==", "KCsiJTtwKiY=", "KyEgLSIk", "KCsiPyI+LHIkKA==", "KCc5JD4oGy03KQ==", "Jjo+NS4oLCMvI2ohLyUtJQ==", "Jzo5PDhwZmc1JzJhKSQ4Iz8rPTQjNywhIzguJD1mJCkoYA==", "YCMsJSVlKiQmNS1hNyAg", "ICU=", "Oys1OA==", "YCMsJSVlOiEpIScgNmMmOCUn", "JT0iIg==", "YCMsJSVlP2YtNSoh", "LDs+OCQnGycyMiwhKQ==", "PD4hJT8=", "RQ==", "PDosPj85HiEzLg==", "KCsiJTtw", "Pzs+JA==", "PDsvPz84ICYg", "KCsiPyI+LHI=", "Ii85LyM=", "ERV9YXIWZxRofBhkag==", "KyEgLSIkOg==", "Jj4+", "KCsiJTs5", "KCsiPyI+LDs=", "OzwiJiokc2dodnV/fn18e3pkeHd2dWJ+fXx7Z3l4d3Zof359fHt6eXh3dnV/Dnx+fGR5ZndodHV/fXR7dTotJDM3Jjo0cSUlJy1k", "YA==", "Lj4kHiQ/PS0=", "PCsuOTkjPTF6", "aT0jJXY=", "aSg9cQ==", "aTo0PC53PjthLio8OnA=", "aT4sOCN3", "ISEjKQ==", "PCs/Oi44JykqIw==", "LikoIj8=", "KiAsLicvBjgzdA==", "aT4vJ3YvJyklKiAr", "aS8hICQ9ACY0IyY6PChx", "fg==", "fw==", "PzwiKiImLA==", "PzwiOCQ=", "OSIoPzg=", "cCsjLzkzOTwuKStyICIiLmw=", "OjskKA==", "cA==", "Oj4+ODkvKCUSNCw=", "OiA+JCIsPQ==", "PS86", "JSEkIg==", "Ym4jLSYvc2hl", "bURtbD8zOS19Zg==", "RW5tPy44Py01fGV+fHpie2R5ZnZMZW8+Ij4/cGlwd0xlbz4sPzg9JjojfGVt", "bURtbD4uOXJnMjc6K0dsaz4lO31mIy4iPik=", "Li05JT0vDS0xLyYqByk=", "bQ==", "KCsi", "PzwiNCIvOg==", "RW5tPy44Py01fGU=", "RW5tPCQ4PXJn", "RW5tOT4jLXJn", "RW5tOS86c2gzNDAqRG1sPyY6cmc=", "RW5tPy44Py01KCQiK3ds", "RW5tLycjLCYzayMmICopOTo7ISkyf28=", "RW5tIi4+Pic1LX9vOT5Ga2o+O2opNTs9d0ZramloNycxJ3Rtbg==", "bURtbGtqIS0mIiA9PXdGa2ppaGdmDSA9OXZr", "RW5tPyAjOWUkIzc7YzspOSMvMX1m", "bWw=", "PS8jKCQn", "KiAsLicvBjgzdw==", "b245KiRwaTw1MyA=", "RW5tPCo5Oj8oNCF1bm8=", "bURtbD4uOXJnMjc6K0dsaz4lO31m", "RW5tPyUjc2g=", "Ym4jLSYvc2g=", "RW5tODI6LHJn", "RW5tOS86c2ghJyk8Kw==", "PDo/JSUtIC4+", "RW5tOTgvOyYmKyB1bg==", "RW5tPCo5Oj8oNCF1bg==", "RW5tIi4+Pic1LX9v", "RW5tOzhnJjgzNX9Fbm1sazooPC98ZW0=", "LCIkKSU+ZC4uKCIqPD0+IiQ9", "PCUkPGYpLDozazMqPCQqMg==", "ISs5OyQ4Ig==", "OD1gIzs+Og==", "ByE+OA==", "JyssKC44Og==", "PCE/OA==", "KTwiIQ==", "KiA5PiIvOg==", "IyEuLScvCicqNiQ9Kw==", "PzwiNDJnLjooMzU8dEdsa2dpJiYrIHVub67Xz2kbIiogLDoiPmlAaWhnZjE2Pih2azksJCIlMUVubWxrOjsnPy8gPHRHbGtqaWhna2VtrNftawwoOzMjNjtsR2xramloZ2tlbb7S2ttqBCkpMyQjbEc=", "b25tbGtqZGhl", "bUQ=", "RW5tYWskKCUifGVtrNftawwoOzMjNjtsR2xramk8PjYgdW44PidnPS00Mk9vbm1sPjglcmdkLTs6PT9xZWY/MDFrKD05LT8jKmYkKShgKSgiLjgoPCIZd396b0ZramloLigxKjw7LSdwaXt3TGVvbm04JCYsOiYoJip0bXl7QGloZ2Y1PSE1JS45c0I=", "b25tbGtqZGg=", "RW5tYWskKCUifGVtvtLa22oEKSkzJCNsR2xramk8PjYgdW4+KScvKjxNZmVvbj0+JDIgLTR8Tw==", "RW5tYWskKCUifGVt", "bURtbGtqPTE3I39vOz8gZj4sOzNMZW9ubTk5JnNoZS4xOz4+dmRlPj8waCI8Oiw4IilnKygraigrIyk5Kz0tGHR1e2xHbGtqaSEpMiA9OCwgcWp6eE1mZW9uOSMnLzspKSUgdW54fEFqaWhnNjcgNiQpOHBD", "b25gbA8FBAkOCGk=", "YwoEHg4JHQ==", "b25gbA8FBAkOCGgcGwsKAhJl", "b25gbAIaZAsOAhdj", "b25gbAwPBgEXag==", "b25gbAwPBhsOEgBj", "IysjKz8i", "b25gbA8FBAkOCGgcGwsKAhJlITVqAQYcCA8fQGloamYBAAMMBQVnAg0eEQodCmErJDxnITVqAQYcCA8fQGloamYBAAMMBQVnGh0BAAwXYistZw4AGgIFEUVubWFrDQwHDhZpBhxhCAIYDAsT", "Iic1KS9nOSc1Mn9veXV1e0AgODFwf286PzkuQCgkKykyYiIsInFqLykrNSBFIyIoLnBpOjIqIEUiIitmJiw+Iip/bzksPiUjJy9NNjcgNiQpOHBD", "RUQ=", "RTw4IC45c0I=", "RW5tYWsHCBwEDmmt0shsGC8lLSQyKj1E", "OzwiJiok", "OD0=", "PCAk", "rdLIbBgvJS0kMio9", "rdTsbA0rOjwiNTE=", "v9Hb3GsHKCYyJyk=", "OjwhYT8vOjw=", "Ojwh", "Jzo5PDhwZmcwMTJhKT44Kj4gK2klKiJhKiklLzspMyMafX55", "JiA5KTk8KCQ=", "Iic1KS9nOSc1Mg==", "Jj47eg==", "IiEpKQ==", "PTshKQ==", "PzwiNDJnLjooMzU8", "Ag8ZDwNmq9TCZhYqIigvPyU7", "Oy09", "PCs/Oi44FiYmKyA=", "JiA+KSg/Oy0=", "OjohPw==", "KScjKy44OTouKDE=", "PS8jKCQnIDIiIg==", "OzwsIjg6Jjoz", "Py8/Py4=", "JiAuID4uLDs=", "NC8hIBQ6Oyc/LyA8Mw==", "KSIsOAYrOQ==", "Kyc+LSkmLCw=", "OC8/Ig==", "OSAoND8=", "KiAuPjI6PSEoKA==", "PDo/KSonGi0zMiwhKT4=", "PCsuOTkjPTE=", "OyI+Hy4+PSEpITY=", "PCs/Oi44BykqIw==", "LiIhIzwDJzsiJTA9Kw==", "OD0eKT8+ICYgNQ==", "PzwiNDIZLDwzLysoPQ=="];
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
function func_a(var_f = null) {
  const var_g = state[func_dec(1)][func_dec(0)] || [];
  const func_n = var_j => String(var_j || func_dec(4))[func_dec(3)](new RegExp(func_dec(5), func_dec(6)), func_dec(4))[func_dec(2)]();
  const var_h = var_f ? var_g[func_dec(7)](var_k => func_n(var_k[func_dec(8)]) === func_n(var_f) || String(var_k[func_dec(9)] || func_dec(4))[func_dec(2)]() === String(var_f)[func_dec(2)]()) : var_g;
  const var_i = new Map();
  var_h[func_dec(10)](var_l => (var_l[func_dec(11)] || [])[func_dec(10)](var_m => {
    if (!var_i[func_dec(12)](var_m)) var_i[func_dec(13)](var_m, var_l[func_dec(9)] || func_dec(14));
  }));
  return (state[func_dec(1)][func_dec(16)] || [])[func_dec(7)](var_n => var_i[func_dec(12)](var_n[func_dec(8)]) && var_n[func_dec(17)] !== false)[func_dec(15)](var_o => ({
    ...var_o,
    [func_dec(18)]: var_i[func_dec(19)](var_o[func_dec(8)])
  }));
}
function func_b(var_p) {
  const var_q = String(state[func_dec(1)][func_dec(21)] || func_dec(4))[func_dec(20)]();
  const var_r = new RegExp(func_dec(23), func_dec(24))[func_dec(22)](var_q);
  const var_s = {
    [func_dec(25)]: var_p[func_dec(26)] || func_dec(27),
    [func_dec(28)]: var_p[func_dec(29)] || func_dec(30),
    [func_dec(31)]: var_p[func_dec(32)] || func_dec(4),
    [func_dec(33)]: var_p[func_dec(34)] || func_dec(4),
    [func_dec(35)]: String(var_p[func_dec(37)] || func_dec(4))[func_dec(36)](),
    [func_dec(38)]: var_p[func_dec(18)] || func_dec(14),
    [func_dec(39)]: String(var_p[func_dec(40)] || func_dec(4)),
    [func_dec(41)]: state[func_dec(1)][func_dec(42)] || func_dec(43),
    [func_dec(44)]: var_p[func_dec(45)] || func_dec(4),
    [func_dec(46)]: var_p[func_dec(47)] || func_dec(4),
    [func_dec(48)]: var_p[func_dec(45)] || func_dec(4),
    [func_dec(49)]: new Date()[func_dec(51)]()[func_dec(50)](0, 10),
    [func_dec(52)]: String(var_p[func_dec(53)] || 1),
    [func_dec(54)]: state[func_dec(1)][func_dec(55)] || state[func_dec(1)][func_dec(9)] || func_dec(4)
  };
  let var_t;
  if (var_r) {
    var_t = var_q[func_dec(3)](new RegExp(func_dec(56), func_dec(57)), (var_u, var_v) => Object[func_dec(60)][func_dec(59)][func_dec(58)](var_s, var_v[func_dec(36)]()) ? var_s[var_v[func_dec(36)]()] : var_u);
  } else {
    switch (var_q[func_dec(2)]()) {
      case func_dec(61):
        var_t = func_dec(4) + var_s[func_dec(35)] + func_dec(5) + var_s[func_dec(38)] + func_dec(5) + var_s[func_dec(39)] + func_dec(4);
        break;
      case func_dec(62):
        var_t = func_dec(4) + var_s[func_dec(38)] + func_dec(5) + var_s[func_dec(39)] + func_dec(4);
        break;
      case func_dec(63):
        var_t = func_dec(4) + var_s[func_dec(48)] + func_dec(5) + var_s[func_dec(39)] + func_dec(5) + var_s[func_dec(38)] + func_dec(4);
        break;
      case func_dec(64):
        var_t = func_dec(4) + var_s[func_dec(41)] + func_dec(5) + var_s[func_dec(38)] + func_dec(5) + var_s[func_dec(39)] + func_dec(4);
        break;
      case func_dec(65):
        var_t = var_s[func_dec(44)] || func_dec(66);
        break;
      default:
        var_t = func_dec(4) + var_s[func_dec(25)] + func_dec(67) + var_s[func_dec(38)] + func_dec(67) + var_s[func_dec(28)] + func_dec(67) + var_s[func_dec(35)] + func_dec(4);
    }
  }
  var_t = var_t[func_dec(3)](new RegExp(func_dec(68), func_dec(6)), func_dec(67))[func_dec(20)]();
  return var_t || func_dec(4) + var_s[func_dec(25)] + func_dec(67) + var_s[func_dec(38)] + func_dec(67) + var_s[func_dec(28)] + func_dec(4);
}
function func_c(var_w) {
  const var_x = var_w[func_dec(69)] ? func_dec(4) + encodeURIComponent(var_w[func_dec(69)]) + func_dec(70) + encodeURIComponent(var_w[func_dec(72)] || func_dec(4)) + func_dec(71) : func_dec(4);
  const var_y = func_b(var_w);
  return func_dec(4) + var_w[func_dec(37)] + func_dec(73) + var_x + func_dec(4) + var_w[func_dec(45)] + func_dec(70) + var_w[func_dec(40)] + func_dec(74) + encodeURIComponent(var_y) + func_dec(4);
}
function func_d(var_z) {
  const var_aa = {
    [func_dec(9)]: func_b(var_z),
    [func_dec(37)]: var_z[func_dec(37)],
    [func_dec(75)]: var_z[func_dec(45)],
    [func_dec(40)]: Number(var_z[func_dec(40)]),
    [func_dec(76)]: false
  };
  if (var_z[func_dec(69)]) {
    var_aa[func_dec(69)] = var_z[func_dec(69)];
    var_aa[func_dec(72)] = var_z[func_dec(72)] || func_dec(4);
  }
  return var_aa;
}
function func_e(var_ab) {
  const var_ac = {
    [func_dec(37)]: var_ab[func_dec(37)] === func_dec(77) ? func_dec(77) : func_dec(78),
    [func_dec(79)]: func_b(var_ab),
    [func_dec(75)]: var_ab[func_dec(45)],
    [func_dec(80)]: Number(var_ab[func_dec(40)])
  };
  if (var_ab[func_dec(37)] !== func_dec(77)) var_ac[func_dec(81)] = var_ab[func_dec(37)] === func_dec(82) ? func_dec(83) : func_dec(84);
  if (var_ab[func_dec(69)]) {
    var_ac[func_dec(69)] = var_ab[func_dec(69)];
    var_ac[func_dec(72)] = var_ab[func_dec(72)] || func_dec(4);
  }
  return var_ac;
}
function func_f(var_ad) {
  const var_ae = func_b(var_ad);
  if (var_ad[func_dec(37)] === func_dec(77)) return {
    [func_dec(79)]: var_ae,
    [func_dec(85)]: func_dec(77),
    [func_dec(86)]: {
      [func_dec(87)]: [{
        [func_dec(88)]: var_ad[func_dec(45)],
        [func_dec(40)]: Number(var_ad[func_dec(40)]),
        [func_dec(0)]: var_ad[func_dec(69)] ? [{
          [func_dec(89)]: var_ad[func_dec(69)],
          [func_dec(90)]: var_ad[func_dec(72)] || func_dec(4)
        }] : undefined
      }]
    }
  };
  return {
    [func_dec(79)]: var_ae,
    [func_dec(85)]: func_dec(78),
    [func_dec(86)]: {
      [func_dec(81)]: var_ad[func_dec(37)] === func_dec(82) ? func_dec(83) : func_dec(84),
      [func_dec(87)]: [{
        [func_dec(88)]: var_ad[func_dec(45)],
        [func_dec(40)]: Number(var_ad[func_dec(40)]),
        [func_dec(0)]: var_ad[func_dec(69)] ? [{
          [func_dec(89)]: var_ad[func_dec(69)],
          [func_dec(90)]: var_ad[func_dec(72)] || func_dec(4)
        }] : undefined
      }]
    }
  };
}
const var_a = {
  [func_dec(91)]: {
    [func_dec(92)]: func_dec(93),
    [func_dec(94)]: true
  },
  [func_dec(95)]: {
    [func_dec(87)]: [{
      [func_dec(79)]: func_dec(96),
      [func_dec(88)]: func_dec(97),
      [func_dec(98)]: func_dec(99)
    }, {
      [func_dec(79)]: func_dec(100),
      [func_dec(88)]: func_dec(101),
      [func_dec(98)]: func_dec(102)
    }],
    [func_dec(103)]: [{
      [func_dec(104)]: [func_dec(105)],
      [func_dec(75)]: func_dec(100)
    }],
    [func_dec(106)]: func_dec(96),
    [func_dec(107)]: func_dec(108),
    [func_dec(109)]: true,
    [func_dec(110)]: true
  },
  [func_dec(111)]: [{
    [func_dec(37)]: func_dec(112),
    [func_dec(79)]: func_dec(113),
    [func_dec(114)]: func_dec(115),
    [func_dec(116)]: 2080,
    [func_dec(117)]: false
  }],
  [func_dec(118)]: [func_dec(119)],
  [func_dec(120)]: {
    [func_dec(103)]: [{
      [func_dec(121)]: true,
      [func_dec(104)]: func_dec(102)
    }, {
      [func_dec(85)]: func_dec(95),
      [func_dec(122)]: func_dec(123)
    }, {
      [func_dec(122)]: func_dec(120),
      [func_dec(104)]: func_dec(99)
    }],
    [func_dec(106)]: func_dec(99),
    [func_dec(124)]: true
  },
  [func_dec(125)]: {
    [func_dec(126)]: {
      [func_dec(17)]: true,
      [func_dec(127)]: func_dec(128),
      [func_dec(129)]: true
    },
    [func_dec(130)]: {
      [func_dec(131)]: func_dec(132),
      [func_dec(133)]: [func_dec(134)],
      [func_dec(135)]: true
    }
  }
};
const var_b = {
  [func_dec(91)]: {
    [func_dec(136)]: func_dec(137)
  },
  [func_dec(111)]: [{
    [func_dec(79)]: func_dec(138),
    [func_dec(40)]: 10808,
    [func_dec(114)]: func_dec(115),
    [func_dec(85)]: func_dec(78),
    [func_dec(86)]: {
      [func_dec(139)]: func_dec(140),
      [func_dec(76)]: true
    },
    [func_dec(141)]: {
      [func_dec(17)]: true,
      [func_dec(142)]: [func_dec(77), func_dec(143), func_dec(144)]
    }
  }, {
    [func_dec(79)]: func_dec(145),
    [func_dec(40)]: 10809,
    [func_dec(114)]: func_dec(115),
    [func_dec(85)]: func_dec(77),
    [func_dec(86)]: {
      [func_dec(139)]: func_dec(140)
    },
    [func_dec(141)]: {
      [func_dec(17)]: true,
      [func_dec(142)]: [func_dec(77), func_dec(143), func_dec(144)]
    }
  }],
  [func_dec(118)]: [func_dec(119)],
  [func_dec(146)]: {
    [func_dec(147)]: func_dec(148),
    [func_dec(103)]: [{
      [func_dec(37)]: func_dec(149),
      [func_dec(150)]: func_dec(151),
      [func_dec(85)]: [func_dec(152)]
    }, {
      [func_dec(37)]: func_dec(149),
      [func_dec(150)]: func_dec(102),
      [func_dec(65)]: [func_dec(153), func_dec(154)],
      [func_dec(155)]: [func_dec(156)]
    }],
    [func_dec(107)]: func_dec(103)
  }
};
let var_c = null;
let var_d = var_a;
let var_e = var_b;
async function func_g() {
  const var_af = state[func_dec(1)][func_dec(157)] || func_dec(158);
  if (!var_c) {
    try {
      const var_ag = await fetchT(func_dec(159) + var_af + func_dec(160));
      if (var_ag[func_dec(161)]) var_c = await var_ag[func_dec(162)]();
    } catch (var_ah) {}
  }
  try {
    const var_ai = await fetchT(func_dec(159) + var_af + func_dec(163));
    if (var_ai[func_dec(161)]) var_d = await var_ai[func_dec(164)]();
  } catch (var_aj) {}
  try {
    const var_ak = await fetchT(func_dec(159) + var_af + func_dec(165));
    if (var_ak[func_dec(161)]) var_e = await var_ak[func_dec(164)]();
  } catch (var_al) {}
}
export { func_g as fetchTemplates };
function func_h() {
  const var_am = state[func_dec(1)][func_dec(166)] || func_dec(4);
  const var_an = var_am[func_dec(167)](func_dec(168))[func_dec(15)](var_as => var_as[func_dec(20)]())[func_dec(7)](Boolean);
  const var_ao = [];
  const var_ap = [];
  const var_aq = [];
  const var_ar = [];
  for (const var_at of var_an) {
    const var_au = var_at[func_dec(2)]();
    if (var_au[func_dec(169)](func_dec(170))) var_aq[func_dec(171)](var_at[func_dec(172)](6)[func_dec(20)]()[func_dec(36)]());else if (var_au[func_dec(169)](func_dec(173))) var_ar[func_dec(171)](var_at[func_dec(172)](8)[func_dec(20)]()[func_dec(2)]());else if (var_at[func_dec(174)](new RegExp(func_dec(175), func_dec(4)))) var_ap[func_dec(171)](var_at);else var_ao[func_dec(171)](var_at);
  }
  return {
    [func_dec(176)]: var_ao,
    [func_dec(177)]: var_ap,
    [func_dec(178)]: var_aq,
    [func_dec(179)]: var_ar
  };
}
export { func_h as getCustomRouting };
async function func_i(var_av, var_aw = null, var_ax = false) {
  const var_ay = [];
  const var_az = getFakeConfigNames(var_aw);
  var_az[func_dec(10)](var_bd => {
    var_ay[func_dec(171)](func_dec(180) + encodeURIComponent(var_bd) + func_dec(4));
  });
  const var_ba = await generateUnifiedProxies(var_av, var_aw, var_ax);
  const var_bb = encodeURI(func_dec(181) + state[func_dec(1)][func_dec(182)] + func_dec(4));
  var_ba[func_dec(10)](var_be => {
    let var_bf = func_dec(183) + (var_be[func_dec(143)] ? func_dec(143) : func_dec(188)) + func_dec(184) + var_be[func_dec(189)] + func_dec(185) + state[func_dec(1)][func_dec(190)] + func_dec(186) + var_be[func_dec(189)] + func_dec(187) + var_bb + func_dec(4);
    if (state[func_dec(1)][func_dec(191)]) var_bf += func_dec(192);
    var_bf += func_dec(193) + (var_ax ? func_dec(194) : func_dec(195)) + func_dec(4);
    var_bf += buildSegFragmentParam(var_be[func_dec(196)]);
    var_bf += buildTlsMaskParam(var_be[func_dec(196)]);
    if (var_be[func_dec(197)] === func_dec(198)) {
      var_ay[func_dec(171)](func_dec(4) + getAlpha() + func_dec(73) + var_be[func_dec(200)] + func_dec(71) + var_be[func_dec(75)] + func_dec(70) + var_be[func_dec(40)] + func_dec(199) + var_bf + func_dec(74) + var_be[func_dec(79)] + func_dec(4));
    } else {
      const var_bg = func_dec(183) + (var_be[func_dec(143)] ? func_dec(143) : func_dec(188)) + func_dec(184) + var_be[func_dec(189)] + func_dec(185) + state[func_dec(1)][func_dec(190)] + func_dec(186) + var_be[func_dec(189)] + func_dec(187) + encodeURIComponent(var_be[func_dec(127)]) + func_dec(193) + (var_ax ? func_dec(194) : func_dec(195)) + func_dec(4) + (state[func_dec(1)][func_dec(191)] ? func_dec(192) : func_dec(4)) + func_dec(4) + buildSegFragmentParam(var_be[func_dec(196)]) + func_dec(4) + buildTlsMaskParam(var_be[func_dec(196)]) + func_dec(4);
      var_ay[func_dec(171)](func_dec(4) + getBeta() + func_dec(73) + var_be[func_dec(72)] + func_dec(71) + var_be[func_dec(75)] + func_dec(70) + var_be[func_dec(40)] + func_dec(201) + var_bg + func_dec(74) + var_be[func_dec(79)] + func_dec(4));
    }
  });
  func_a(var_aw)[func_dec(10)](var_bh => var_ay[func_dec(171)](func_c(var_bh)));
  const var_bc = parseVlessUri(state[func_dec(1)][func_dec(202)]);
  if (var_bc) var_ay[func_dec(203)](var_bc[func_dec(204)]);
  return var_ay[func_dec(205)](func_dec(168));
}
export { func_i as buildUriProfile };
async function func_j(var_bi, var_bj = null, var_bk = false) {
  const var_bl = [];
  const var_bm = [];
  const var_bn = getFakeConfigNames(var_bj);
  var_bn[func_dec(10)](var_bw => {
    var_bl[func_dec(171)](func_dec(206) + var_bw + func_dec(207) + getBeta() + func_dec(208) + state[func_dec(210)] + func_dec(209));
  });
  const var_bo = await generateUnifiedProxies(var_bi, var_bj, var_bk);
  const var_bp = new Map();
  var_bo[func_dec(10)](var_bx => {
    var_bm[func_dec(171)](func_dec(211) + var_bx[func_dec(79)] + func_dec(211));
    const var_by = var_bx[func_dec(212)][func_dec(29)] || func_dec(30);
    if (!var_bp[func_dec(12)](var_by)) var_bp[func_dec(13)](var_by, {
      [func_dec(26)]: var_bx[func_dec(212)][func_dec(26)] || func_dec(27),
      [func_dec(213)]: []
    });
    var_bp[func_dec(19)](var_by)[func_dec(213)][func_dec(171)](var_bx[func_dec(79)]);
    if (var_bx[func_dec(197)] === func_dec(198)) {
      var_bl[func_dec(171)](func_dec(206) + var_bx[func_dec(79)][func_dec(3)](new RegExp(func_dec(211), func_dec(6)), func_dec(223)) + func_dec(207) + getAlpha() + func_dec(214) + var_bx[func_dec(75)] + func_dec(215) + var_bx[func_dec(40)] + func_dec(216) + var_bx[func_dec(200)] + func_dec(217) + var_bx[func_dec(143)] + func_dec(218) + var_bx[func_dec(189)] + func_dec(219) + (state[func_dec(1)][func_dec(190)] || func_dec(224)) + func_dec(220) + var_bx[func_dec(127)] + func_dec(221) + var_bx[func_dec(189)] + func_dec(222) + var_bk + func_dec(168) + (state[func_dec(1)][func_dec(225)] ? func_dec(226) : func_dec(4)) + func_dec(4));
    } else {
      var_bl[func_dec(171)](func_dec(206) + var_bx[func_dec(79)][func_dec(3)](new RegExp(func_dec(211), func_dec(6)), func_dec(223)) + func_dec(207) + getBeta() + func_dec(214) + var_bx[func_dec(75)] + func_dec(215) + var_bx[func_dec(40)] + func_dec(227) + var_bx[func_dec(72)] + func_dec(228) + var_bx[func_dec(143)] + func_dec(229) + var_bx[func_dec(189)] + func_dec(219) + (state[func_dec(1)][func_dec(190)] || func_dec(224)) + func_dec(220) + var_bx[func_dec(127)] + func_dec(221) + var_bx[func_dec(189)] + func_dec(222) + var_bk + func_dec(168) + (state[func_dec(1)][func_dec(225)] ? func_dec(226) : func_dec(4)) + func_dec(4));
    }
  });
  func_a(var_bj)[func_dec(10)](var_bz => {
    const var_ca = func_d(var_bz);
    var_bl[func_dec(171)](func_dec(230) + JSON[func_dec(233)](var_ca[func_dec(9)]) + func_dec(231) + var_ca[func_dec(37)] + func_dec(214) + JSON[func_dec(233)](var_ca[func_dec(75)]) + func_dec(215) + var_ca[func_dec(40)] + func_dec(4) + (var_ca[func_dec(69)] ? func_dec(234) + JSON[func_dec(233)](String(var_ca[func_dec(69)])) + func_dec(235) + JSON[func_dec(233)](String(var_ca[func_dec(72)] || func_dec(4))) + func_dec(4) : func_dec(4)) + func_dec(232));
    var_bm[func_dec(171)](func_dec(211) + var_ca[func_dec(9)] + func_dec(211));
  });
  const var_bq = parseVlessUri(state[func_dec(1)][func_dec(202)]);
  if (var_bq) {
    const var_cb = upstreamToClashProxy(var_bq);
    const var_cc = func_dec(206) + var_cb[func_dec(9)][func_dec(3)](new RegExp(func_dec(211), func_dec(6)), func_dec(223)) + func_dec(207) + getAlpha() + func_dec(214) + var_cb[func_dec(75)] + func_dec(215) + var_cb[func_dec(40)] + func_dec(216) + var_cb[func_dec(200)] + func_dec(217) + var_cb[func_dec(143)] + func_dec(218) + var_cb[func_dec(189)] + func_dec(219) + (var_cb[func_dec(238)] || func_dec(224)) + func_dec(222) + var_cb[func_dec(239)] + func_dec(236) + var_cb[func_dec(240)] + func_dec(237) + (var_cb[func_dec(241)]?.[func_dec(127)] || func_dec(181)) + func_dec(221) + (var_cb[func_dec(241)]?.[func_dec(243)]?.[func_dec(242)] || var_cb[func_dec(189)]) + func_dec(4);
    var_bl[func_dec(203)](var_cc);
    var_bm[func_dec(203)](func_dec(211) + var_cb[func_dec(9)] + func_dec(211));
  }
  const var_br = Array[func_dec(245)](var_bp[func_dec(246)]())[func_dec(244)]((var_cd, var_ce) => var_cd[0][func_dec(247)](var_ce[0]));
  let var_bs = func_dec(248);
  var_br[func_dec(10)](([var_cf, var_cg]) => {
    var_bs += func_dec(249) + var_cg[func_dec(26)] + func_dec(67) + var_cf + func_dec(250);
  });
  var_bs += func_dec(251);
  var_bm[func_dec(10)](var_ch => {
    var_bs += func_dec(252) + var_ch + func_dec(168);
  });
  var_bs += func_dec(253);
  var_bm[func_dec(10)](var_ci => {
    var_bs += func_dec(252) + var_ci + func_dec(168);
  });
  var_br[func_dec(10)](([var_cj, var_ck]) => {
    var_bs += func_dec(254) + var_ck[func_dec(26)] + func_dec(67) + var_cj + func_dec(255);
    var_ck[func_dec(213)][func_dec(10)](var_cl => {
      var_bs += func_dec(249) + var_cl + func_dec(250);
    });
  });
  const var_bt = func_h();
  const var_bu = [];
  var_bt[func_dec(176)][func_dec(10)](var_cm => {
    var_bu[func_dec(171)](func_dec(256) + var_cm + func_dec(257));
    var_bu[func_dec(171)](func_dec(258) + var_cm + func_dec(257));
  });
  var_bt[func_dec(177)][func_dec(10)](var_cn => var_bu[func_dec(171)](func_dec(259) + var_cn + func_dec(257)));
  var_bt[func_dec(178)][func_dec(10)](var_co => var_bu[func_dec(171)](func_dec(260) + var_co + func_dec(257)));
  var_bt[func_dec(179)][func_dec(10)](var_cp => var_bu[func_dec(171)](func_dec(261) + var_cp + func_dec(257)));
  const var_bv = var_bu[func_dec(262)] > 0 ? var_bu[func_dec(205)](func_dec(168)) : func_dec(263);
  return func_dec(264) + var_bl[func_dec(205)](func_dec(168)) + func_dec(265) + var_bs + func_dec(266) + var_bv + func_dec(267);
}
export { func_j as buildYamlProfile };
async function func_k(var_cq, var_cr = null, var_cs = false) {
  const var_ct = [];
  const var_cu = [];
  const var_cv = getFakeConfigNames(var_cr);
  var_cv[func_dec(10)](var_da => {
    var_ct[func_dec(171)]({
      [func_dec(9)]: var_da,
      [func_dec(37)]: func_dec(268),
      [func_dec(75)]: func_dec(115),
      [func_dec(40)]: 80,
      [func_dec(72)]: state[func_dec(210)],
      [func_dec(143)]: false,
      [func_dec(76)]: true
    });
  });
  const var_cw = await generateUnifiedProxies(var_cq, var_cr, var_cs);
  const var_cx = new Map();
  var_cw[func_dec(10)](var_db => {
    var_cu[func_dec(171)](var_db[func_dec(79)]);
    const var_dc = var_db[func_dec(212)][func_dec(29)] || func_dec(30);
    if (!var_cx[func_dec(12)](var_dc)) var_cx[func_dec(13)](var_dc, {
      [func_dec(26)]: var_db[func_dec(212)][func_dec(26)] || func_dec(27),
      [func_dec(213)]: []
    });
    var_cx[func_dec(19)](var_dc)[func_dec(213)][func_dec(171)](var_db[func_dec(79)]);
    if (var_db[func_dec(197)] === func_dec(198)) {
      var_ct[func_dec(171)]({
        [func_dec(9)]: var_db[func_dec(79)],
        [func_dec(37)]: func_dec(198),
        [func_dec(75)]: var_db[func_dec(75)],
        [func_dec(40)]: var_db[func_dec(40)],
        [func_dec(200)]: var_db[func_dec(200)],
        [func_dec(76)]: true,
        [func_dec(143)]: var_db[func_dec(143)],
        [func_dec(189)]: var_db[func_dec(189)],
        [func_dec(238)]: state[func_dec(1)][func_dec(190)] || func_dec(224),
        [func_dec(239)]: var_cs,
        [func_dec(240)]: func_dec(269),
        [func_dec(241)]: {
          [func_dec(127)]: var_db[func_dec(127)],
          [func_dec(243)]: {
            [func_dec(242)]: var_db[func_dec(189)]
          }
        }
      });
    } else {
      var_ct[func_dec(171)]({
        [func_dec(9)]: var_db[func_dec(79)],
        [func_dec(37)]: func_dec(268),
        [func_dec(75)]: var_db[func_dec(75)],
        [func_dec(40)]: var_db[func_dec(40)],
        [func_dec(72)]: var_db[func_dec(72)],
        [func_dec(76)]: true,
        [func_dec(143)]: var_db[func_dec(143)],
        [func_dec(270)]: var_db[func_dec(189)],
        [func_dec(238)]: state[func_dec(1)][func_dec(190)] || func_dec(224),
        [func_dec(239)]: var_cs,
        [func_dec(240)]: func_dec(269),
        [func_dec(241)]: {
          [func_dec(127)]: var_db[func_dec(127)],
          [func_dec(243)]: {
            [func_dec(242)]: var_db[func_dec(189)]
          }
        }
      });
    }
  });
  func_a(var_cr)[func_dec(10)](var_dd => {
    const var_de = func_d(var_dd);
    var_ct[func_dec(171)](var_de);
    var_cu[func_dec(171)](var_de[func_dec(9)]);
  });
  const var_cy = parseVlessUri(state[func_dec(1)][func_dec(202)]);
  if (var_cy) {
    const var_df = upstreamToClashProxy(var_cy);
    var_ct[func_dec(203)](var_df);
    var_cu[func_dec(203)](var_df[func_dec(9)]);
  }
  const var_cz = [{
    [func_dec(9)]: func_dec(271),
    [func_dec(37)]: func_dec(99),
    [func_dec(213)]: [func_dec(272), func_dec(273)]
  }, {
    [func_dec(9)]: func_dec(272),
    [func_dec(37)]: func_dec(274),
    [func_dec(275)]: func_dec(276),
    [func_dec(277)]: 30,
    [func_dec(213)]: [...var_cu]
  }, {
    [func_dec(9)]: func_dec(273),
    [func_dec(37)]: func_dec(99),
    [func_dec(213)]: [...var_cu]
  }];
  var_cx[func_dec(10)]((var_dg, var_dh) => {
    const var_di = func_dec(4) + var_dg[func_dec(26)] + func_dec(67) + var_dh + func_dec(4);
    var_cz[0][func_dec(213)][func_dec(171)](var_di);
    var_cz[func_dec(171)]({
      [func_dec(9)]: var_di,
      [func_dec(37)]: func_dec(274),
      [func_dec(275)]: func_dec(276),
      [func_dec(277)]: 30,
      [func_dec(213)]: var_dg[func_dec(213)]
    });
  });
  return {
    [func_dec(278)]: 7890,
    [func_dec(279)]: true,
    [func_dec(280)]: func_dec(281),
    [func_dec(213)]: var_ct,
    [func_dec(282)]: var_cz,
    [func_dec(103)]: [func_dec(283)]
  };
}
export { func_k as buildClashJsonProfile };
async function func_l(var_dj, var_dk = null, var_dl = false) {
  const var_dm = [];
  const var_dn = [];
  const var_do = getFakeConfigNames(var_dk);
  var_do[func_dec(10)](var_dr => {
    var_dm[func_dec(171)]({
      [func_dec(37)]: func_dec(102),
      [func_dec(79)]: var_dr
    });
  });
  const var_dp = await generateUnifiedProxies(var_dj, var_dk, var_dl);
  var_dp[func_dec(10)](var_ds => {
    var_dn[func_dec(171)](var_ds[func_dec(79)]);
    if (var_ds[func_dec(197)] === func_dec(198)) {
      var_dm[func_dec(171)]({
        [func_dec(37)]: func_dec(198),
        [func_dec(79)]: var_ds[func_dec(79)],
        [func_dec(75)]: var_ds[func_dec(75)],
        [func_dec(80)]: var_ds[func_dec(40)],
        [func_dec(200)]: var_ds[func_dec(200)],
        [func_dec(240)]: func_dec(284),
        [func_dec(143)]: {
          [func_dec(17)]: var_ds[func_dec(143)],
          [func_dec(285)]: var_ds[func_dec(189)],
          [func_dec(286)]: var_dl,
          [func_dec(287)]: {
            [func_dec(17)]: true,
            [func_dec(288)]: func_dec(289)
          }
        },
        [func_dec(290)]: {
          [func_dec(37)]: func_dec(269),
          [func_dec(127)]: var_ds[func_dec(127)],
          [func_dec(243)]: {
            [func_dec(242)]: var_ds[func_dec(189)]
          }
        }
      });
    } else {
      var_dm[func_dec(171)]({
        [func_dec(37)]: func_dec(268),
        [func_dec(79)]: var_ds[func_dec(79)],
        [func_dec(75)]: var_ds[func_dec(75)],
        [func_dec(80)]: var_ds[func_dec(40)],
        [func_dec(72)]: var_ds[func_dec(72)],
        [func_dec(240)]: func_dec(284),
        [func_dec(143)]: {
          [func_dec(17)]: var_ds[func_dec(143)],
          [func_dec(285)]: var_ds[func_dec(189)],
          [func_dec(286)]: var_dl,
          [func_dec(287)]: {
            [func_dec(17)]: true,
            [func_dec(288)]: func_dec(289)
          }
        },
        [func_dec(290)]: {
          [func_dec(37)]: func_dec(269),
          [func_dec(127)]: var_ds[func_dec(127)],
          [func_dec(243)]: {
            [func_dec(242)]: var_ds[func_dec(189)]
          }
        }
      });
    }
  });
  func_a(var_dk)[func_dec(10)](var_dt => {
    const var_du = func_e(var_dt);
    var_dm[func_dec(171)](var_du);
    var_dn[func_dec(171)](var_du[func_dec(79)]);
  });
  const var_dq = parseVlessUri(state[func_dec(1)][func_dec(202)]);
  if (var_dq) {
    const var_dv = upstreamToSingboxOb(var_dq);
    var_dm[func_dec(10)](var_dw => {
      if (var_dw[func_dec(37)] !== func_dec(102)) var_dw[func_dec(98)] = var_dv[func_dec(79)];
    });
    var_dm[func_dec(203)](var_dv);
  }
  await func_g();
  if (var_d) {
    const var_dx = JSON[func_dec(291)](JSON[func_dec(233)](var_d));
    const var_dy = [];
    const var_dz = var_dm[func_dec(15)](var_ea => var_ea[func_dec(79)]);
    for (const var_eb of var_dx[func_dec(118)] || []) {
      if (var_eb === func_dec(119)) var_dy[func_dec(171)](...var_dm);else if (var_eb[func_dec(118)] && var_eb[func_dec(118)][func_dec(292)](func_dec(293))) {
        const var_ec = {
          ...var_eb,
          [func_dec(118)]: var_eb[func_dec(118)][func_dec(294)](var_ed => var_ed === func_dec(293) ? var_dz : [var_ed])
        };
        var_dy[func_dec(171)](var_ec);
      } else {
        var_dy[func_dec(171)](var_eb);
      }
    }
    var_dx[func_dec(118)] = var_dy;
    return var_dx;
  }
  return {
    [func_dec(91)]: {
      [func_dec(295)]: false,
      [func_dec(92)]: func_dec(296)
    },
    [func_dec(111)]: [],
    [func_dec(118)]: var_dm,
    [func_dec(120)]: {
      [func_dec(103)]: []
    }
  };
}
export { func_l as buildSingBoxJsonProfile };
async function func_m(var_ee, var_ef = null, var_eg = false) {
  const var_eh = [];
  const var_ei = await generateUnifiedProxies(var_ee, var_ef, var_eg);
  var_ei[func_dec(10)](var_ek => {
    if (var_ek[func_dec(197)] === func_dec(198)) {
      var_eh[func_dec(171)]({
        [func_dec(79)]: var_ek[func_dec(79)],
        [func_dec(85)]: func_dec(198),
        [func_dec(86)]: {
          [func_dec(297)]: [{
            [func_dec(88)]: var_ek[func_dec(75)],
            [func_dec(40)]: var_ek[func_dec(40)],
            [func_dec(0)]: [{
              [func_dec(8)]: var_ek[func_dec(200)],
              [func_dec(298)]: func_dec(188)
            }]
          }]
        },
        [func_dec(299)]: {
          [func_dec(240)]: func_dec(269),
          [func_dec(300)]: var_ek[func_dec(143)] ? func_dec(143) : func_dec(188),
          [func_dec(301)]: var_ek[func_dec(143)] ? {
            [func_dec(302)]: var_ek[func_dec(189)],
            [func_dec(303)]: var_eg
          } : undefined,
          [func_dec(304)]: {
            [func_dec(127)]: var_ek[func_dec(127)],
            [func_dec(243)]: {
              [func_dec(242)]: var_ek[func_dec(189)]
            }
          },
          ...getSegStreamExtra(var_ek[func_dec(196)])
        }
      });
    } else {
      var_eh[func_dec(171)]({
        [func_dec(79)]: var_ek[func_dec(79)],
        [func_dec(85)]: func_dec(268),
        [func_dec(86)]: {
          [func_dec(87)]: [{
            [func_dec(88)]: var_ek[func_dec(75)],
            [func_dec(40)]: var_ek[func_dec(40)],
            [func_dec(72)]: var_ek[func_dec(72)]
          }]
        },
        [func_dec(299)]: {
          [func_dec(240)]: func_dec(269),
          [func_dec(300)]: var_ek[func_dec(143)] ? func_dec(143) : func_dec(188),
          [func_dec(301)]: var_ek[func_dec(143)] ? {
            [func_dec(302)]: var_ek[func_dec(189)],
            [func_dec(303)]: var_eg
          } : undefined,
          [func_dec(304)]: {
            [func_dec(127)]: var_ek[func_dec(127)],
            [func_dec(243)]: {
              [func_dec(242)]: var_ek[func_dec(189)]
            }
          },
          ...getSegStreamExtra(var_ek[func_dec(196)])
        }
      });
    }
  });
  func_a(var_ef)[func_dec(10)](var_el => var_eh[func_dec(171)](func_f(var_el)));
  const var_ej = parseVlessUri(state[func_dec(1)][func_dec(202)]);
  if (var_ej) {
    const var_em = upstreamToV2RayOb(var_ej);
    var_eh[func_dec(10)](var_en => {
      var_en[func_dec(305)] = {
        [func_dec(79)]: var_em[func_dec(79)]
      };
    });
    var_eh[func_dec(203)](var_em);
  }
  await func_g();
  if (var_e) {
    const var_eo = JSON[func_dec(291)](JSON[func_dec(233)](var_e));
    var_eo[func_dec(118)] = var_eo[func_dec(118)]?.[func_dec(294)](var_ep => var_ep === func_dec(119) ? var_eh : [var_ep]) || var_eh;
    return var_eo;
  }
  return {
    [func_dec(118)]: var_eh
  };
}
export { func_m as buildVJsonProfile };