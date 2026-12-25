import { jsxs as u, jsx as r, Fragment as Ae } from "react/jsx-runtime";
import Z, { forwardRef as pt, createElement as De, useState as C, useMemo as ue, useEffect as q, useCallback as J, useRef as U } from "react";
import { createRoot as qt } from "react-dom/client";
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ft = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), ut = (...e) => e.filter((t, i, s) => !!t && t.trim() !== "" && s.indexOf(t) === i).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Ht = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vt = pt(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: i = 2,
    absoluteStrokeWidth: s,
    className: l = "",
    children: n,
    iconNode: p,
    ...a
  }, o) => De(
    "svg",
    {
      ref: o,
      ...Ht,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: s ? Number(i) * 24 / Number(t) : i,
      className: ut("lucide", l),
      ...a
    },
    [
      ...p.map(([c, d]) => De(c, d)),
      ...Array.isArray(n) ? n : [n]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const I = (e, t) => {
  const i = pt(
    ({ className: s, ...l }, n) => De(Vt, {
      ref: n,
      iconNode: t,
      className: ut(`lucide-${Ft(e)}`, s),
      ...l
    })
  );
  return i.displayName = `${e}`, i;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Kt = I("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ut = I("BookOpen", [
  ["path", { d: "M12 7v14", key: "1akyts" }],
  [
    "path",
    {
      d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
      key: "ruj8y"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ot = I("Camera", [
  [
    "path",
    {
      d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z",
      key: "1tc9qg"
    }
  ],
  ["circle", { cx: "12", cy: "13", r: "3", key: "1vg3eu" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Be = I("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Re = I("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gt = I("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wt = I("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Le = I("ChevronUp", [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yt = I("CircleAlert", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jt = I("CircleHelp", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const et = I("Clock", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ht = I("Compass", [
  [
    "path",
    {
      d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
      key: "9ktpf1"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mt = I("Copy", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tt = I("Crosshair", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "22", x2: "18", y1: "12", y2: "12", key: "l9bcsi" }],
  ["line", { x1: "6", x2: "2", y1: "12", y2: "12", key: "13hhkx" }],
  ["line", { x1: "12", x2: "12", y1: "6", y2: "2", key: "10w3f3" }],
  ["line", { x1: "12", x2: "12", y1: "22", y2: "18", key: "15g9kq" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xt = I("Download", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qe = I("ExternalLink", [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qt = I("FastForward", [
  ["polygon", { points: "13 19 22 12 13 5 13 19", key: "587y9g" }],
  ["polygon", { points: "2 19 11 12 2 5 2 19", key: "3pweh0" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zt = I("Globe", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const er = I("Headphones", [
  [
    "path",
    {
      d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
      key: "1xhozi"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tr = I("Link2", [
  ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
  ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
  ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rr = I("List", [
  ["path", { d: "M3 12h.01", key: "nlz23k" }],
  ["path", { d: "M3 18h.01", key: "1tta3j" }],
  ["path", { d: "M3 6h.01", key: "1rqtza" }],
  ["path", { d: "M8 12h13", key: "1za7za" }],
  ["path", { d: "M8 18h13", key: "1lx6n3" }],
  ["path", { d: "M8 6h13", key: "ik3vkj" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ar = I("Map", [
  [
    "path",
    {
      d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",
      key: "169xi5"
    }
  ],
  ["path", { d: "M15 5.764v15", key: "1pn4in" }],
  ["path", { d: "M9 3.236v15", key: "1uimfh" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const or = I("Maximize2", [
  ["polyline", { points: "15 3 21 3 21 9", key: "mznyad" }],
  ["polyline", { points: "9 21 3 21 3 15", key: "1avn1i" }],
  ["line", { x1: "21", x2: "14", y1: "3", y2: "10", key: "ota7mn" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gt = I("Minimize2", [
  ["polyline", { points: "4 14 10 14 10 20", key: "11kfnr" }],
  ["polyline", { points: "20 10 14 10 14 4", key: "rlmsce" }],
  ["line", { x1: "14", x2: "21", y1: "10", y2: "3", key: "o5lafz" }],
  ["line", { x1: "3", x2: "10", y1: "21", y2: "14", key: "1atl0r" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ir = I("Moon", [
  ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z", key: "a7tn18" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const nr = I("Package", [
  [
    "path",
    {
      d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",
      key: "1a0edw"
    }
  ],
  ["path", { d: "M12 22V12", key: "d0xqtd" }],
  ["path", { d: "m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7", key: "yx3hmr" }],
  ["path", { d: "m7.5 4.27 9 5.15", key: "1c824w" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sr = I("PanelLeftClose", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "m16 15-3-3 3-3", key: "14y99z" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const lr = I("PanelLeftOpen", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "m14 9 3 3-3 3", key: "8010ee" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const bt = I("Pause", [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ft = I("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cr = I("Presentation", [
  ["path", { d: "M2 3h20", key: "91anmk" }],
  ["path", { d: "M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3", key: "2k9sn8" }],
  ["path", { d: "m7 21 5-5 5 5", key: "bip4we" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dr = I("Quote", [
  [
    "path",
    {
      d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
      key: "rib7q0"
    }
  ],
  [
    "path",
    {
      d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
      key: "1ymkrd"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pr = I("RotateCcw", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ur = I("Share2", [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hr = I("SlidersHorizontal", [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mr = I("Sun", [
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "m4.93 4.93 1.41 1.41", key: "149t6j" }],
  ["path", { d: "m17.66 17.66 1.41 1.41", key: "ptbguv" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "m6.34 17.66-1.41 1.41", key: "1m8zz5" }],
  ["path", { d: "m19.07 4.93-1.41 1.41", key: "1shlcs" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gr = I("Type", [
  ["polyline", { points: "4 7 4 4 20 4 20 7", key: "1nosan" }],
  ["line", { x1: "9", x2: "15", y1: "20", y2: "20", key: "swin9y" }],
  ["line", { x1: "12", x2: "12", y1: "4", y2: "20", key: "1tx1rr" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const br = I("Volume2", [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
  ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fr = I("VolumeX", [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw"
    }
  ],
  ["line", { x1: "22", x2: "16", y1: "9", y2: "15", key: "1ewh16" }],
  ["line", { x1: "16", x2: "22", y1: "9", y2: "15", key: "5ykzw1" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const he = I("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), ua = [
  "iiif",
  "glb",
  "linked-art",
  "provenance",
  "chrono",
  "dicom",
  "rti",
  "narrative",
  "compare"
], wt = ["folio", "split-left", "split-right", "overlay", "minimal"], yt = ["light", "dark", "auto"], wr = ["teal", "indigo", "amber", "emerald", "rose"], yr = ["inter", "editorial", "humanist", "geometric", "accessible"], ha = ["guided", "freeform"];
function R(e, t = "en") {
  return typeof e == "string" ? e : e && typeof e == "object" && !Array.isArray(e) ? String(e[t] ?? e.en ?? Object.values(e)[0] ?? "") : "";
}
function ae(e = {}) {
  if (!e || typeof e != "object") return {};
  const t = { ...e };
  return e.camera && typeof e.camera == "object" && (t.camera = {
    position: Array.isArray(e.camera.position) ? e.camera.position.map(Number) : void 0,
    target: Array.isArray(e.camera.target) ? e.camera.target.map(Number) : void 0,
    fov: e.camera.fov !== void 0 ? Number(e.camera.fov) : void 0
  }), Array.isArray(e.regionBox) && e.regionBox.length === 4 && (t.regionBox = e.regionBox.map((i) => Math.max(0, Math.min(1, Number(i) || 0)))), e.canvasIndex !== void 0 && (t.canvasIndex = Math.max(0, parseInt(e.canvasIndex, 10) || 0)), e.zoom !== void 0 && (t.zoom = Number(e.zoom)), Array.isArray(e.center) && e.center.length === 2 && (t.center = [Number(e.center[0]) || 0, Number(e.center[1]) || 0]), e.lightAzimuth !== void 0 && (t.lightAzimuth = Number(e.lightAzimuth)), e.lightElevation !== void 0 && (t.lightElevation = Number(e.lightElevation)), e.shaderMode !== void 0 && (t.shaderMode = String(e.shaderMode)), e.sliceIndex !== void 0 && (t.sliceIndex = Math.max(0, parseInt(e.sliceIndex, 10) || 0)), e.preset !== void 0 && (t.preset = String(e.preset)), e.mprLayout !== void 0 && (t.mprLayout = String(e.mprLayout)), e.layerOpacity !== void 0 && (t.layerOpacity = Math.max(0, Math.min(1, Number(e.layerOpacity)))), e.selectedEntityId !== void 0 && (t.selectedEntityId = String(e.selectedEntityId)), t;
}
function xr(e) {
  const t = [], i = [];
  if (!e || typeof e != "object" || Array.isArray(e))
    return { valid: !1, errors: ["Story manifest must be a JSON object."], warnings: i };
  (!e.title || typeof e.title != "string" && (typeof e.title != "object" || Array.isArray(e.title))) && t.push('Manifest requires a string or localized object "title".');
  const s = Array.isArray(e.chapters) && e.chapters.length > 0, l = Array.isArray(e.beats) && e.beats.length > 0;
  !s && !l && t.push('Manifest must contain a non-empty "chapters" array (or "beats" array).'), e.theme && !yt.includes(e.theme) && i.push(`Unknown theme "${e.theme}"; defaulting to "auto".`), e.layout && !wt.includes(e.layout) && i.push(`Unknown layout "${e.layout}"; defaulting to "split-left".`);
  const n = s ? e.chapters : l ? [{ id: "ch-1", title: e.title || "Story", beats: e.beats }] : [], p = /* @__PURE__ */ new Set();
  return n.forEach((a, o) => {
    if (!a || typeof a != "object") {
      t.push(`Chapter at index ${o} must be an object.`);
      return;
    }
    if (!Array.isArray(a.beats) || a.beats.length === 0) {
      t.push(`Chapter "${a.title || a.id || o}" must contain at least one beat.`);
      return;
    }
    a.beats.forEach((c, d) => {
      if (!c || typeof c != "object") {
        t.push(`Beat at chapter ${o}, index ${d} must be an object.`);
        return;
      }
      const h = c.id || `beat-${o + 1}-${d + 1}`;
      p.has(h) && i.push(`Duplicate beat id "${h}".`), p.add(h), (!c.viewer || typeof c.viewer != "string") && t.push(`Beat "${h}" is missing a "viewer" adapter identifier.`), !c.title && !c.narrative && i.push(`Beat "${h}" has neither "title" nor "narrative".`);
    });
  }), {
    valid: t.length === 0,
    errors: t,
    warnings: i
  };
}
function rt(e) {
  const t = xr(e);
  if (!t.valid)
    throw new Error(t.errors.join(" "));
  const s = (Array.isArray(e.chapters) && e.chapters.length > 0 ? e.chapters : [{ id: "ch-1", title: e.title || "Narrative", beats: e.beats || [] }]).map((l, n) => {
    const p = l.id || `ch-${n + 1}`, a = (l.beats || []).map((o, c) => {
      const d = o.id || `beat-${n + 1}-${c + 1}`;
      return {
        id: d,
        chapterId: p,
        chapterTitle: l.title || `Chapter ${n + 1}`,
        title: o.title || `Beat ${c + 1}`,
        narrative: o.narrative || "",
        viewer: String(o.viewer || "iiif").toLowerCase(),
        src: o.src || "",
        summarySrc: o.summarySrc || "",
        data: o.data ?? null,
        viewState: ae(o.viewState || {}),
        citations: Array.isArray(o.citations) ? o.citations.filter((h) => h && (h.label || h.url)) : [],
        media: Array.isArray(o.media) ? o.media.filter((h) => h && h.src).map((h) => ({
          type: ["image", "video", "audio"].includes(h.type) ? h.type : "image",
          src: String(h.src),
          caption: h.caption ? String(h.caption) : "",
          alt: h.alt ? String(h.alt) : ""
        })) : [],
        audioCue: o.audioCue && typeof o.audioCue == "object" ? o.audioCue : null,
        compare: o.compare && typeof o.compare == "object" ? o.compare : null,
        hotspots: Array.isArray(o.hotspots) ? o.hotspots.filter((h) => h && h.label).map((h, y) => ({
          id: h.id || `${d}-hs-${y + 1}`,
          label: h.label,
          viewState: ae(h.viewState || {})
        })) : [],
        prompt: o.prompt && typeof o.prompt == "object" && (o.prompt.question || o.prompt.focusViewState) ? {
          question: o.prompt.question || "",
          hint: o.prompt.hint || "",
          answer: o.prompt.answer || "",
          focusViewState: o.prompt.focusViewState ? ae(o.prompt.focusViewState) : null
        } : null,
        coverImage: o.coverImage ? String(o.coverImage) : "",
        timelineEventId: o.timelineEventId || null,
        date: o.date ? String(o.date) : "",
        location: o.location && typeof o.location == "object" ? {
          lat: o.location.lat !== "" && o.location.lat !== void 0 ? Number(o.location.lat) : void 0,
          lng: o.location.lng !== "" && o.location.lng !== void 0 ? Number(o.location.lng) : void 0,
          place: o.location.place ? String(o.location.place) : ""
        } : null,
        caption: o.caption || "",
        sourceUrl: o.sourceUrl || o.src || "",
        durationMs: Number(o.durationMs) > 0 ? Number(o.durationMs) : 8e3
      };
    });
    return {
      id: p,
      title: l.title || `Chapter ${n + 1}`,
      description: l.description || "",
      beats: a
    };
  });
  return {
    id: e.id || "untitled-story",
    title: e.title || "Untitled Heritage Story",
    subtitle: e.subtitle || "",
    author: e.author || "",
    institution: e.institution || "",
    license: e.license || "CC-BY-4.0",
    theme: yt.includes(e.theme) ? e.theme : "auto",
    accent: wr.includes(e.accent) ? e.accent : "teal",
    font: yr.includes(e.font) ? e.font : "inter",
    logos: Array.isArray(e.logos) ? e.logos.filter((l) => l && l.url).map((l) => ({
      url: String(l.url),
      alt: l.alt ? String(l.alt) : "Institutional logo",
      href: l.href ? String(l.href) : ""
    })) : [],
    layout: e.layout === "shorthand" ? "folio" : wt.includes(e.layout) ? e.layout : "split-left",
    timeline: e.timeline && typeof e.timeline == "object" ? e.timeline : null,
    hero: e.hero && typeof e.hero == "object" ? e.hero : null,
    audioGuide: e.audioGuide && typeof e.audioGuide == "object" ? e.audioGuide : null,
    languages: Array.isArray(e.languages) && e.languages.length > 0 ? e.languages.map((l) => String(l).toLowerCase()) : ["en"],
    chapters: s,
    warnings: t.warnings
  };
}
function Ee(e) {
  if (!e || !Array.isArray(e.chapters)) return [];
  const t = [];
  return e.chapters.forEach((i, s) => {
    (i.beats || []).forEach((l, n) => {
      t.push({
        ...l,
        globalIndex: t.length,
        chapterIndex: s,
        beatInChapterIndex: n
      });
    });
  }), t;
}
function at() {
  if (typeof window > "u") return null;
  const t = (window.location.hash || "").match(/beat=([^&]+)/);
  return t ? decodeURIComponent(t[1]) : null;
}
function vr(e) {
  if (!(typeof window > "u" || !e))
    try {
      const t = `#beat=${encodeURIComponent(e)}`;
      window.location.hash !== t && window.history.replaceState(null, "", t);
    } catch {
    }
}
function kr({
  src: e,
  storyData: t,
  initialBeat: i,
  initialMode: s = "guided",
  syncHash: l = !0,
  onStoryLoaded: n,
  onBeatChange: p,
  onModeChange: a,
  onStoryError: o
}) {
  const [c, d] = C(null), [h, y] = C(!1), [m, w] = C(null), [g, k] = C(0), [x, N] = C(s === "freeform" ? "freeform" : "guided"), [f, S] = C(!1), [D, _] = C({}), E = ue(() => Ee(c), [c]), M = E[g] || null;
  q(() => {
    let z = !1;
    async function H() {
      if (w(null), t) {
        try {
          const P = typeof t == "string" ? JSON.parse(t) : t, L = rt(P);
          if (z) return;
          d(L), n == null || n({ story: L, beatCount: Ee(L).length });
        } catch (P) {
          if (z) return;
          const L = (P == null ? void 0 : P.message) || "Failed to parse storyData.";
          w(L), o == null || o({ message: L });
        }
        return;
      }
      if (!e) {
        d(null);
        return;
      }
      y(!0);
      try {
        const P = await fetch(e);
        if (!P.ok)
          throw new Error(`HTTP ${P.status} while loading story manifest from ${e}`);
        const L = await P.json(), W = rt(L);
        if (z) return;
        d(W), n == null || n({ story: W, beatCount: Ee(W).length });
      } catch (P) {
        if (z) return;
        const L = (P == null ? void 0 : P.message) || "Failed to load story manifest.";
        w(L), o == null || o({ message: L });
      } finally {
        z || y(!1);
      }
    }
    return H(), () => {
      z = !0;
    };
  }, [e, t]), q(() => {
    var L;
    if (!E.length) return;
    const H = (l ? at() : null) ?? i;
    let P = 0;
    if (H != null && H !== "") {
      const W = E.findIndex((j) => j.id === String(H));
      if (W >= 0)
        P = W;
      else {
        const j = Number(H);
        Number.isInteger(j) && j >= 0 && j < E.length && (P = j);
      }
    }
    k(P), _(ae(((L = E[P]) == null ? void 0 : L.viewState) || {}));
  }, [c, i, l]), q(() => {
    if (!l || !E.length) return;
    const z = () => {
      var L;
      const H = at();
      if (!H) return;
      const P = E.findIndex((W) => W.id === H);
      P >= 0 && P !== g && (k(P), _(ae(((L = E[P]) == null ? void 0 : L.viewState) || {})));
    };
    return window.addEventListener("hashchange", z), () => window.removeEventListener("hashchange", z);
  }, [l, E, g]);
  const $ = J(
    (z, { snapToGuided: H = !1 } = {}) => {
      if (!E.length) return;
      let P = g;
      if (typeof z == "number")
        P = Math.max(0, Math.min(E.length - 1, z));
      else if (typeof z == "string") {
        const W = E.findIndex((j) => j.id === z);
        W >= 0 && (P = W);
      }
      const L = E[P];
      L && (k(P), _(ae(L.viewState || {})), l && vr(L.id), H && x !== "guided" && (N("guided"), a == null || a({ mode: "guided", reason: "return-to-narrative" })), p == null || p({
        beat: L,
        index: P,
        total: E.length,
        chapterId: L.chapterId
      }));
    },
    [E, g, l, x, p, a]
  ), F = J(() => {
    g < E.length - 1 ? $(g + 1) : S(!1);
  }, [g, E.length, $]), K = J(() => {
    g > 0 && $(g - 1);
  }, [g, $]), V = J(
    (z, H = "user") => {
      const P = z === "freeform" ? "freeform" : "guided";
      P !== x && (N(P), P === "freeform" && S(!1), a == null || a({ mode: P, reason: H }));
    },
    [x, a]
  ), A = J(() => {
    M && (_(ae(M.viewState || {})), N("guided"), a == null || a({ mode: "guided", reason: "return-to-narrative" }));
  }, [M, a]), O = J(
    (z) => {
      z && typeof z == "object" && _((H) => ae({ ...H, ...z })), x === "guided" && (N("freeform"), S(!1), a == null || a({ mode: "freeform", reason: "stage-interaction" }));
    },
    [x, a]
  );
  return q(() => {
    if (!f || x !== "guided" || !M) return;
    const z = M.durationMs || 8e3, H = setTimeout(() => {
      g < E.length - 1 ? $(g + 1) : S(!1);
    }, z);
    return () => clearTimeout(H);
  }, [f, x, M, g, E.length, $]), {
    story: c,
    beats: E,
    activeBeat: M,
    activeBeatIndex: g,
    loading: h,
    error: m,
    mode: x,
    isPlaying: f,
    liveViewState: D,
    setLiveViewState: _,
    setIsPlaying: S,
    setMode: V,
    goToBeat: $,
    nextBeat: F,
    prevBeat: K,
    returnToNarrative: A,
    handleStageInteraction: O
  };
}
function Nr({
  containerRef: e,
  beatIds: t,
  activeBeatId: i,
  enabled: s = !0,
  onSelectBeat: l
}) {
  const n = U(/* @__PURE__ */ new Map()), p = U(!1), a = U(null), o = (d) => (h) => {
    h ? n.current.set(d, h) : n.current.delete(d);
  }, c = (d) => {
    const h = n.current.get(d);
    h && (p.current = !0, clearTimeout(a.current), h.scrollIntoView({ behavior: "smooth", block: "center" }), a.current = setTimeout(() => {
      p.current = !1;
    }, 550));
  };
  return q(() => {
    if (!s || typeof IntersectionObserver > "u") return;
    const d = (e == null ? void 0 : e.current) || null;
    if (!d) return;
    const h = /* @__PURE__ */ new Map(), y = new IntersectionObserver(
      (m) => {
        if (p.current) return;
        m.forEach((k) => {
          const x = k.target.getAttribute("data-beat-id");
          x && h.set(x, k.isIntersecting ? k.intersectionRatio : 0);
        });
        let w = null, g = 0.45;
        h.forEach((k, x) => {
          k > g && (g = k, w = x);
        }), w && w !== i && (l == null || l(w));
      },
      {
        root: d,
        rootMargin: "-22% 0px -38% 0px",
        threshold: [0.25, 0.5, 0.75]
      }
    );
    return t.forEach((m) => {
      const w = n.current.get(m);
      w && y.observe(w);
    }), () => {
      y.disconnect(), clearTimeout(a.current);
    };
  }, [s, e, t.join("|"), i, l]), { registerCardRef: o, scrollToBeat: c };
}
const Ar = {
  id: "story-bm-egyptian-archaeology",
  languages: ["en", "fr"],
  title: {
    en: "Kingship, Ritual & Stone: Ancient Egypt in the British Museum",
    fr: "Royauté, rituel et pierre : l’Égypte ancienne au British Museum"
  },
  subtitle: {
    en: "A 2,250-year journey through Room 4 of the British Museum—from the Old Kingdom tomb of Ptahshepses and Nubian royal guardians to Saite funerary magic and the Rosetta Stone",
    fr: "Un voyage de 2 250 ans à travers la salle 4 du British Museum, de l’Ancien Empire à la pierre de Rosette"
  },
  author: "Department of Egypt and Sudan",
  institution: "The British Museum",
  license: "CC-BY-NC-SA",
  theme: "light",
  layout: "folio",
  hero: {
    badge: "British Museum · Egypt & Sudan",
    ctaLabel: "Begin Exhibition"
  },
  audioGuide: {
    title: "Curatorial Audio Tour — Egyptian Sculpture Gallery (Room 4)",
    src: ""
  },
  timeline: {
    title: "Egyptian Sculpture Gallery Chronology (2440 BCE – 2022)",
    events: [
      { id: "evt-2440bce-ptahshepses", date: "c. 2440 BCE", year: -2440, lat: 29.8713, lng: 31.2164, title: "False Door of Ptahshepses Carved (EA682)", actor: "5th Dynasty Royal Workshops", place: "Saqqara, Egypt" },
      { id: "evt-1370bce-prudhoe", date: "c. 1370 BCE", year: -1370, lat: 20.4396, lng: 30.3333, title: "Prudhoe Lions Erected at Soleb (EA1 & EA2)", actor: "Amenhotep III Workshops", place: "Soleb, Nubia (Sudan)" },
      { id: "evt-1210bce-roy", date: "c. 1210 BCE", year: -1210, lat: 25.7188, lng: 32.6573, title: "Statue of Roy, High Priest of Amun (EA81)", actor: "19th Dynasty Theban Sculptors", place: "Karnak, Thebes, Egypt" },
      { id: "evt-0680bce-taharqa", date: "c. 680 BCE", year: -680, lat: 19.1244, lng: 30.4956, title: "Ram of Amun Protecting King Taharqa (EA1779)", actor: "25th Dynasty Kushite Workshops", place: "Kawa, Nubia (Sudan)" },
      { id: "evt-0645bce-nesptah", date: "c. 645 BCE", year: -645, lat: 25.7347, lng: 32.6128, title: "Offering Table of Nesptah Carved", actor: "Saite Period Theban Artisans", place: "Asasif, Thebes, Egypt" },
      { id: "evt-0600bce-hapmen", date: "c. 600 BCE", year: -600, lat: 30.0444, lng: 31.2357, title: "Sarcophagus of Hapmen Inscribed (EA23)", actor: "26th Dynasty Funerary Workshop", place: "Lower Egypt" },
      { id: "evt-0196bce-memphis", date: "196 BCE", year: -196, lat: 29.8447, lng: 31.2508, title: "Memphis Decree Inscribed (Rosetta Stone, EA24)", actor: "Priests of Memphis for Ptolemy V", place: "Memphis, Egypt" },
      { id: "evt-1450-mamluk", date: "c. 1450 CE", year: 1450, lat: 31.4408, lng: 30.3822, title: "EA24 Built into Fort Julien Foundations", actor: "Mamluk Builders", place: "Rashid (Rosetta), Egypt" },
      { id: "evt-1799-rosetta", date: "1799-07-15", year: 1799, lat: 31.4408, lng: 30.3822, title: "Rediscovery of the Rosetta Stone at Fort Julien", actor: "Pierre-François Bouchard", place: "Rashid (Rosetta), Egypt" },
      { id: "evt-1801-alexandria", date: "1801-09", year: 1801, lat: 31.2001, lng: 29.9187, title: "Treaty of Alexandria Transfer (EA23 & EA24)", actor: "British & French Expeditions", place: "Alexandria, Egypt" },
      { id: "evt-1802-bm", date: "1802-03", year: 1802, lat: 51.5194, lng: -0.127, title: "Presented to the British Museum by George III", actor: "The British Museum", place: "London, UK" },
      { id: "evt-1822-champollion", date: "1822-09-27", year: 1822, lat: 48.8566, lng: 2.3522, title: "Lettre à M. Dacier: Decipherment of Hieroglyphs", actor: "Jean-François Champollion", place: "Paris, France" },
      { id: "evt-1835-prudhoe", date: "1835", year: 1835, lat: 18.5364, lng: 31.8286, title: "Prudhoe Lions Donated to British Museum", actor: "Lord Prudhoe (Algernon Percy)", place: "Jebel Barkal → London" },
      { id: "evt-1933-kawa", date: "1933", year: 1933, lat: 19.1244, lng: 30.4956, title: "Kawa Excavations & Accession of EA1779", actor: "Prof. Francis Llewellyn Griffith", place: "Kawa → London" },
      { id: "evt-1999-cleaning", date: "1999", year: 1999, lat: 51.5194, lng: -0.127, title: "Conservation Cleaning of EA24 Surface", actor: "BM Department of Conservation", place: "London, UK" },
      { id: "evt-2022-rosetta200", date: "2022", year: 2022, lat: 51.5194, lng: -0.127, title: "Hieroglyphs: Unlocking Ancient Egypt", actor: "The British Museum", place: "London, UK" }
    ]
  },
  chapters: [
    {
      id: "ch-1",
      title: {
        en: "I. Eternal Stone & the Old Kingdom Threshold",
        fr: "I. Pierre éternelle et seuil de l’Ancien Empire"
      },
      description: "Monumental stone architecture and the 5th Dynasty false door of Ptahshepses.",
      beats: [
        {
          id: "beat-1",
          title: {
            en: "Power, Permanence & the Egyptian Sculpture Gallery",
            fr: "Pouvoir, permanence et galerie de sculpture égyptienne"
          },
          narrative: {
            en: `Walking the length of **Room 4** in the British Museum means moving across more than two millennia of Egyptian and Nubian monumental art. From the painted limestone tombs of Old Kingdom **Saqqara** to the red Aswan granite temples of **Soleb**, the Kushite sanctuaries of **Kawa**, and the dark [[granodiorite|A coarse-grained intrusive igneous rock quarried at Aswan and prized for royal stelae and colossal statuary.]] decrees of Ptolemaic **Memphis**, stone was never merely decorative—it was a technology of eternity.

## Why Build in Hard Stone?

Egyptian kings, priests, and officials were charged with upholding [[Ma’at|The ancient Egyptian principle of cosmic order, harmony, and truth maintained by the pharaoh.]] against chaos. Mudbrick palaces dissolved with the annual Nile floods, but tombs and temples were anchored by carved doors, offering tables, sarcophagi, and guardian sculptures designed to endure forever.

> "A monument in enduring stone speaks the owner’s name before the gods long after mortal voices fall silent."

In the chapters ahead, explore **seven interactive 3D monuments** from the British Museum collection alongside deep-zoom epigraphy of the **Rosetta Stone (EA24)**.`,
            fr: "Parcourir la **salle 4** du British Museum, c’est traverser plus de deux millénaires d’art monumental égyptien et nubien, de Saqqara et Soleb jusqu’à Kawa, Thèbes et Memphis."
          },
          viewer: "narrative",
          src: "",
          date: "c. 2440 BCE",
          location: { place: "London, UK", lat: 51.5194, lng: -0.127 },
          citations: [
            {
              label: "British Museum — Egyptian Sculpture (Room 4)",
              url: "https://www.britishmuseum.org/collection/galleries/egyptian-sculpture"
            }
          ],
          timelineEventId: "evt-2440bce-ptahshepses",
          caption: "Introduction to monumental Egyptian and Nubian stone sculpture in Room 4."
        },
        {
          id: "beat-2",
          title: {
            en: "False Door of Ptahshepses (EA682)",
            fr: "Fausse porte de Ptahchepsès (EA682)"
          },
          narrative: {
            en: `Dating to the **5th Dynasty (c. 2440–2400 BCE)**, this towering limestone **false door** stood in the offering chapel of **Mastaba C 1 at Saqqara**, the tomb of **Ptahshepses**—High Priest of Ptah and son-in-law of King Shepseskaf. Traces of ancient pigment show the limestone was originally painted to imitate precious pink Aswan granite.

In Old Kingdom funerary belief, a false door was a ritual threshold between the living and the dead. Through its recessed central niche, the deceased’s [[ka|The vital life-force or spirit of the deceased, sustained eternally through food and drink offerings.]] emerged to receive bread, beer, and incense placed before it, while the dense autobiographical columns record Ptahshepses’ rise across the reigns of eight successive kings.`,
            fr: "Datée de la **Ve dynastie (v. 2440–2400 av. J.-C.)**, cette monumentale fausse porte en calcaire provenant de Saqqara servait de seuil rituel au *ka* du grand prêtre Ptahchepsès."
          },
          viewer: "glb",
          src: "https://sketchfab.com/3d-models/false-door-of-ptahshepses-482d017409764141accdbd257faf17b0",
          date: "c. 2440 BCE",
          location: { place: "Saqqara, Egypt", lat: 29.8713, lng: 31.2164 },
          prompt: {
            question: {
              en: "Why was this limestone monument painted to resemble speckled pink granite?",
              fr: "Pourquoi ce monument en calcaire fut-il peint pour imiter le granit rose ?"
            },
            answer: {
              en: "Aswan granite was a prestigious, royal stone associated with the sun and eternity. Painting finely carved Saqqara limestone imitated granite’s prestige while allowing crisp, detailed hieroglyphic biography.",
              fr: "Le granit d’Assouan était un matériau royal prestigieux ; imiter sa teinte sur du calcaire permettait de conjuguer prestige visuel et gravure fine des hiéroglyphes."
            }
          },
          citations: [
            {
              label: "British Museum Collection Record EA682",
              url: "https://www.britishmuseum.org/collection/object/Y_EA682"
            },
            {
              label: "3D Source Data (GitHub · CC-BY-NC-SA)",
              url: "https://github.com/BritishMuseumDH/falseDoorOfPtahshepses"
            }
          ],
          timelineEventId: "evt-2440bce-ptahshepses",
          caption: "3D model of the 5th Dynasty False Door of Ptahshepses (EA682), Saqqara."
        }
      ]
    },
    {
      id: "ch-2",
      title: {
        en: "II. New Kingdom Empire: Guardians of Soleb & Priests of Karnak",
        fr: "II. Nouvel Empire : gardiens de Soleb et prêtres de Karnak"
      },
      description: "Imperial monumental sculpture from Nubia and Thebes during the 18th and 19th Dynasties.",
      beats: [
        {
          id: "beat-3",
          title: {
            en: "The Left Prudhoe Lion (EA2)",
            fr: "Le lion Prudhoe gauche (EA2)"
          },
          narrative: {
            en: `Carved from a single block of **red Aswan granite** during the reign of **Amenhotep III (c. 1391–1353 BCE)**, the **Left Prudhoe Lion (EA2)** is widely celebrated as one of the finest animal sculptures from ancient Egypt. Rather than lying rigidly symmetrical like earlier sphinxes, the lion rests on its side with one front paw casually crossed over the other and its head turned alertly outward.

Originally paired with its twin (**EA1**) to guard the entrance of Amenhotep III’s great temple at **Soleb in Nubia** (modern Sudan), the lions were later inscribed by **Tutankhamun** and transported south in antiquity to **Jebel Barkal** by the Kushite king Amanislo. In 1828, **Lord Prudhoe** (Algernon Percy) recorded them at Jebel Barkal and later presented both lions to the British Museum in 1835.`,
            fr: "Taillé dans le granit rouge d’Assouan sous **Amenhotep III**, le **lion Prudhoe gauche (EA2)** gardait à l’origine le temple de Soleb en Nubie avant d’être déplacé à Djebel Barkal puis offert au British Museum en 1835."
          },
          viewer: "glb",
          src: "https://sketchfab.com/3d-models/the-left-prudhoe-lion-9ce750612c4e47daa11b5ce4656ad58e",
          date: "c. 1370 BCE",
          location: { place: "Soleb, Nubia (Sudan)", lat: 20.4396, lng: 30.3333 },
          prompt: {
            question: {
              en: "What makes the pose of the Prudhoe Lion unusual compared to most earlier Egyptian royal guardian statues?",
              fr: "Qu’est-ce qui rend la posture du lion Prudhoe inhabituelle par rapport aux gardiens royaux antérieurs ?"
            },
            answer: {
              en: "Instead of facing strictly straight ahead with parallel paws, the lion reclines asymmetrically on its side with crossed forepaws and a turned head—combining monumental power with naturalism.",
              fr: "Au lieu d’une pose frontale symétrique, le lion s’allonge de côté, les pattes avant croisées et la tête tournée, alliant puissance monumentale et naturalisme."
            }
          },
          audioCue: {
            src: "",
            label: "Curator note: From Soleb to Jebel Barkal (0:32)",
            transcript: "Look along the base of EA2: multiple royal inscriptions trace its reuse across more than a thousand years—commissioned by Amenhotep III, restored by Tutankhamun, and claimed centuries later by the Meroitic ruler Amanislo."
          },
          citations: [
            {
              label: "British Museum Collection Record EA2",
              url: "https://www.britishmuseum.org/collection/object/Y_EA2"
            },
            {
              label: "3D Source Data (GitHub · CC-BY-NC-SA)",
              url: "https://github.com/BritishMuseumDH/prudhoeLionLeft"
            }
          ],
          timelineEventId: "evt-1370bce-prudhoe",
          caption: "3D model of the Left Prudhoe Lion (EA2), red granite, 18th Dynasty."
        },
        {
          id: "beat-4",
          title: {
            en: "Statue of Roy, High Priest of Amun (EA81)",
            fr: "Statue de Roy, grand prêtre d’Amon (EA81)"
          },
          narrative: {
            en: `Two centuries after Amenhotep III, **Roy** (also rendered *Ry*) rose to one of the most influential religious offices in the Egyptian empire: **High Priest of Amun** at [[Karnak|The vast temple complex of Amun-Ra at Thebes (modern Luxor), religious heart of New Kingdom Egypt.]] during the late **19th Dynasty (c. 1220–1200 BCE)**, serving under Ramesses II, Merenptah, and Sety II.

Carved in dark **granodiorite**, this compact **block statue** wraps Roy in a heavy enveloping cloak, knees drawn up to his chest, turning the front plane of his body into a broad inscribed tablet of prayers to Amun-Ra. Placed in a temple courtyard, such statues allowed the priest to participate eternally in daily temple liturgy and share in the god’s reversion of offerings.`,
            fr: "Sculptée en granodiorite à la fin de la **XIXe dynastie**, cette statue-cube de **Roy**, grand prêtre d’Amon à Karnak, transforme le manteau enveloppant en support d’inscriptions votives."
          },
          viewer: "glb",
          src: "https://sketchfab.com/3d-models/a-statue-of-roy-high-priest-of-amun-55fc3feb375842779c07c2a9b4b9f5ea",
          date: "c. 1210 BCE",
          location: { place: "Karnak, Thebes, Egypt", lat: 25.7188, lng: 32.6573 },
          citations: [
            {
              label: "British Museum Collection Record EA81",
              url: "https://www.britishmuseum.org/collection/object/Y_EA81"
            },
            {
              label: "3D Source Data (GitHub · CC-BY-NC-SA)",
              url: "https://github.com/BritishMuseumDH/statueOfRy"
            }
          ],
          timelineEventId: "evt-1210bce-roy",
          caption: "3D model of the granodiorite Statue of Roy, High Priest of Amun (EA81)."
        }
      ]
    },
    {
      id: "ch-3",
      title: {
        en: "III. Kushite Kingship & Saite Funerary Magic",
        fr: "III. Royauté koushite et magie funéraire saïte"
      },
      description: 'The 25th and 26th Dynasties: divine protection in Nubia, eternal sustenance in Thebes, and the "Bathtub" Sarcophagus.',
      beats: [
        {
          id: "beat-5",
          title: {
            en: "Ram of Amun Protecting King Taharqa (EA1779)",
            fr: "Bélier d’Amon protégeant le roi Taharqa (EA1779)"
          },
          narrative: {
            en: `During the **25th Dynasty (c. 690–664 BCE)**, the Kushite pharaoh **Taharqa** ruled a unified Nile empire stretching from the confluence of the Blue and White Niles to the Mediterranean. At the great **Temple of Amun at Kawa** in Nubia (modern Sudan), Taharqa lined the processional avenue with monumental **granitic gneiss** rams—the sacred animal of Amun.

Rotate the 3D model to look directly beneath the ram’s massive chin: nestled safely between its outstretched forepaws stands a small, serene figure of **King Taharqa** himself, physically sheltered by the god. Excavated by **Prof. Francis Llewellyn Griffith** in the 1930s, **EA1779** entered the British Museum in 1933.`,
            fr: "Provenant du temple d’Amon à **Kawa** (Soudan), ce bélier monumental en gneiss granitique de la **XXVe dynastie (EA1779)** abrite entre ses pattes antérieures une figure protectrice du pharaon koushite **Taharqa**."
          },
          viewer: "glb",
          src: "https://sketchfab.com/3d-models/statue-of-the-ram-of-amun-35d49b6d599045d6ba1dd41999b0012e",
          date: "c. 680 BCE",
          location: { place: "Kawa, Nubia (Sudan)", lat: 19.1244, lng: 30.4956 },
          prompt: {
            question: {
              en: "Why is the statue of Pharaoh Taharqa carved so much smaller than the ram of Amun?",
              fr: "Pourquoi la figure du pharaon Taharqa est-elle sculptée bien plus petite que le bélier d’Amon ?"
            },
            answer: {
              en: "In Egyptian and Kushite temple sculpture, hierarchical scale expresses theological relationship: placing the king beneath the ram’s chin visually demonstrates divine guardianship and legitimacy bestowed by Amun.",
              fr: "L’échelle hiérarchique traduit la relation théologique : le roi placé sous le menton du bélier affirme la protection directe et la légitimité conférées par le dieu Amon."
            }
          },
          citations: [
            {
              label: "British Museum Collection Record EA1779",
              url: "https://www.britishmuseum.org/collection/object/Y_EA1779"
            },
            {
              label: "3D Source Data (GitHub · CC-BY-NC-SA)",
              url: "https://github.com/BritishMuseumDH/amunRam"
            }
          ],
          timelineEventId: "evt-0680bce-taharqa",
          caption: "3D model of the Statue of the Ram of Amun protecting King Taharqa (EA1779), Kawa."
        },
        {
          id: "beat-6",
          title: {
            en: "Offering Table of Nesptah",
            fr: "Table d’offrandes de Nesptah"
          },
          narrative: {
            en: `Carved in dark **granodiorite** during the early **26th (Saite) Dynasty (c. 650–640 BCE)**, this monumental offering table belonged to **Nesptah**, son of **Montuemhat**—the powerful Fourth Prophet of Amun and Mayor of Thebes who steered Upper Egypt through the turbulent transition from Kushite to Saite rule.

Orbit above the flat upper surface to examine the carved relief menu of eternal provisions: loaves of bread, libation vessels, and offerings arranged around sunken basins. When priests poured cool Nile water over the stone, the liquid purified the carved food and flowed out through the projecting spout, magically activating sustenance for Nesptah’s spirit in the [[Asasif|The grand elite cemetery in western Thebes where Montuemhat and senior 25th–26th Dynasty officials built monumental tomb complexes.]] necropolis.`,
            fr: "Taillée en granodiorite au début de la **XXVIe dynastie (v. 650–640 av. J.-C.)**, la table d’offrandes de **Nesptah**, fils du gouverneur thébain Montouemhat, rassemble en relief pains et vases à libation."
          },
          viewer: "glb",
          src: "https://sketchfab.com/3d-models/offering-table-of-nesptah-41b4e7d9085b41788f96dbd85c41c0d3",
          date: "c. 645 BCE",
          location: { place: "Asasif, Thebes, Egypt", lat: 25.7347, lng: 32.6128 },
          citations: [
            {
              label: "3D Source Data (GitHub · CC-BY-NC-SA)",
              url: "https://github.com/BritishMuseumDH/tableOfNesptah"
            },
            {
              label: "British Museum — Department of Egypt and Sudan",
              url: "https://www.britishmuseum.org/our-work/departments/egypt-and-sudan"
            }
          ],
          timelineEventId: "evt-0645bce-nesptah",
          caption: "3D model of the granodiorite Offering Table of Nesptah, 26th Dynasty."
        },
        {
          id: "beat-7",
          title: {
            en: 'Sarcophagus of Hapmen — The "Bathtub" Sarcophagus (EA23)',
            fr: "Sarcophage d’Hapmen — Le sarcophage « baignoire » (EA23)"
          },
          narrative: {
            en: `Carved from massive **grey granite** around **600 BCE (26th Dynasty)** for an official named **Hapmen**, **EA23** was designed to protect his mummified body for eternity. Its exterior walls are wrapped in protective funerary deities—**Isis**, **Nephthys**, **Anubis**, the Four Sons of Horus, and paired *wedjat* eyes—alongside spells from **Chapter 72 of the *Book of the Dead***, while the interior floor cradles the sky goddess **Nut**.

## From Funerary Vessel to "Enchanted Bath"

Centuries later in medieval Cairo, a circular drainage hole was drilled through one end and the sarcophagus was reused as a water cistern and ritual basin. Travellers recorded local folklore calling it the **"Lover’s Fountain"**—an enchanted bath believed to cure heartbreak—before French and British expeditions recognized its hieroglyphs and **King George III** presented it to the British Museum in **1802**.`,
            fr: "Taillé en granit gris vers **600 av. J.-C. (EA23)** et orné du chapitre 72 du *Livre des Morts*, le sarcophage d’Hapmen fut percé et remployé au Caire comme bassin rituel avant d’entrer au British Museum en 1802."
          },
          viewer: "glb",
          src: "https://sketchfab.com/3d-models/sarcophagus-c0bf465753ef4a76b2aff585e14b28de",
          date: "c. 600 BCE",
          location: { place: "Cairo, Egypt", lat: 30.0444, lng: 31.2357 },
          prompt: {
            question: {
              en: "What physical modification on the sarcophagus reveals its later medieval reuse in Cairo?",
              fr: "Quelle modification physique du sarcophage témoigne de son remploi médiéval au Caire ?"
            },
            answer: {
              en: "A circular drainage hole was bored through the lower end of the granite trough so it could hold and drain water as a public fountain and ritual bath.",
              fr: "Un orifice d’évacuation circulaire fut percé dans la paroi inférieure du bloc de granit afin qu’il puisse servir de fontaine et de bassin."
            }
          },
          audioCue: {
            src: "",
            label: "Curator note: The afterlife of EA23 (0:26)",
            transcript: "Tilt the 3D model to look inside the granite trough: carved along the interior floor, the outstretched figure of the sky goddess Nut was meant to embrace Hapmen for eternity, just as the night sky embraces the sun."
          },
          citations: [
            {
              label: "British Museum Collection Record EA23",
              url: "https://www.britishmuseum.org/collection/object/Y_EA23"
            },
            {
              label: "3D Source Data (GitHub · CC-BY-NC-SA)",
              url: "https://github.com/BritishMuseumDH/sarcophagusBathtub"
            }
          ],
          timelineEventId: "evt-0600bce-hapmen",
          caption: "3D model of the 26th Dynasty Sarcophagus of Hapmen (EA23)."
        }
      ]
    },
    {
      id: "ch-4",
      title: {
        en: "IV. The Rosetta Stone (EA24): Sculpture & Three Scripts",
        fr: "IV. La pierre de Rosette (EA24) : sculpture et trois écritures"
      },
      description: "Inspecting EA24 first as a three-dimensional fractured stela, then in deep-zoom IIIF epigraphy.",
      beats: [
        {
          id: "beat-8",
          title: {
            en: "The Rosetta Stone in Three Dimensions (EA24)",
            fr: "La pierre de Rosette en trois dimensions (EA24)"
          },
          narrative: {
            en: `Most photographs flatten the **Rosetta Stone (EA24)** into a two-dimensional page of text—but rotating it in **3D** immediately reveals its physical reality as a broken, 760-kilogram **granodiorite** [[stela|An upright stone slab carved with commemorative or official inscriptions.]].

Spin the model around to examine its **roughly dressed reverse** (intended to stand against a temple wall), its **thick broken sides**, and the **painted nineteenth-century accession inscriptions** along the edges recording its capture in 1801 and presentation by King George III in 1802. Next, we step directly into the high-resolution epigraphy on its front face.`,
            fr: "En observant la **pierre de Rosette (EA24)** en 3D, on découvre sa masse de 760 kg de granodiorite, son revers brut et les fractures qui la réduisirent à un fragment de stèle."
          },
          viewer: "glb",
          src: "https://sketchfab.com/3d-models/the-rosetta-stone-1e03509704a3490e99a173e53b93e282",
          date: "196 BCE",
          location: { place: "Memphis, Egypt", lat: 29.8447, lng: 31.2508 },
          citations: [
            {
              label: "British Museum Collection Record EA24",
              url: "https://www.britishmuseum.org/collection/object/Y_EA24"
            },
            {
              label: "3D Source Data (GitHub · CC-BY-NC-SA)",
              url: "https://github.com/portableant/rosettaStone"
            }
          ],
          timelineEventId: "evt-0196bce-memphis",
          caption: "3D model of the Rosetta Stone (British Museum EA24)."
        },
        {
          id: "beat-9",
          title: {
            en: "Hieroglyphic & Demotic Registers (EA24)",
            fr: "Registres hiéroglyphique et démotique (EA24)"
          },
          narrative: {
            en: `Carved in **196 BCE** on the first anniversary of the coronation of the thirteen-year-old **Ptolemy V Epiphanes**, the Memphis Decree was a political bargain: the king granted tax remissions and temple endowments, and the priests established his royal cult across Egypt.

The upper register preserves fourteen lines of sacred **hieroglyphs**, while the central register carries thirty-two lines of cursive **Demotic**—the everyday administrative script of Ptolemaic Egypt. Click any **Annotation** button below to reveal and zoom directly to features on the stone.`,
            fr: "Gravé en **196 av. J.-C.** en l’honneur de Ptolémée V, le décret de Memphis déploie quatorze lignes de hiéroglyphes sacrés au-dessus de trente-deux lignes d’écriture démotique."
          },
          viewer: "iiif",
          src: "https://micropasts.github.io/iiif-viewer/examples/rosetta-stone-manifest.json",
          date: "1799-07-15",
          location: { place: "Rashid (Rosetta), Egypt", lat: 31.4408, lng: 30.3822 },
          viewState: {
            regionBox: [0.1, 0.06, 0.8, 0.5],
            canvasIndex: 0,
            layerOpacity: 1
          },
          prompt: {
            question: {
              en: "Why is the upper hieroglyphic register significantly shorter than the Demotic and Greek sections below it?",
              fr: "Pourquoi le registre hiéroglyphique supérieur est-il beaucoup plus court que les sections démotique et grecque ?"
            },
            answer: {
              en: "The Rosetta Stone is a fragment of a much larger stela. The curved top and upper edges broke away in antiquity, leaving only the final fourteen lines of the hieroglyphic text intact.",
              fr: "La pierre de Rosette est un fragment d’une stèle beaucoup plus grande dont le sommet cintré s’est brisé dans l’Antiquité, ne laissant que les quatorze dernières lignes de hiéroglyphes."
            },
            focusViewState: {
              canvasIndex: 0,
              regionBox: [0.18, 0.08, 0.64, 0.24]
            }
          },
          citations: [
            {
              label: "British Museum EA24",
              url: "https://www.britishmuseum.org/collection/object/Y_EA24"
            }
          ],
          audioCue: {
            src: "",
            label: "Curator note: The Memphis Decree (0:25)",
            transcript: "Notice the diagonal fracture across the top of EA24. Originally the stela stood over a metre and a half tall, crowned with a winged sun-disk and a scene of Ptolemy V before the Egyptian gods."
          },
          timelineEventId: "evt-1799-rosetta",
          caption: "High-resolution IIIF view of the hieroglyphic and Demotic registers of EA24."
        },
        {
          id: "beat-10",
          title: {
            en: "The Greek Register & Key to Decipherment",
            fr: "Le registre grec et la clé du déchiffrement"
          },
          narrative: {
            en: `The bottom fifty-four lines are carved in **Ancient Greek**, the language of the Ptolemaic royal court.

> "Let the decree be inscribed on a stela of hard stone in sacred and native and Greek characters."

Because scholars could read Greek immediately, this closing clause proved that all three scripts carried the same text. Matching *Ptolemy* against enclosed [[cartouche|An oval loop surrounding the hieroglyphs of a royal name.]] rings enabled **Thomas Young** and **Jean-François Champollion** (1822) to prove that hieroglyphs were a phonetic and ideographic writing system.`,
            fr: "Les cinquante-quatre lignes inférieures en grec ancien ont fourni la clé de comparaison qui permit à Thomas Young et Jean-François Champollion (1822) de déchiffrer les hiéroglyphes."
          },
          viewer: "iiif",
          src: "https://micropasts.github.io/iiif-viewer/examples/rosetta-stone-manifest.json",
          date: "1822-09-27",
          location: { place: "Paris, France", lat: 48.8566, lng: 2.3522 },
          viewState: {
            regionBox: [0.14, 0.6, 0.72, 0.34],
            canvasIndex: 0,
            layerOpacity: 1
          },
          prompt: {
            question: {
              en: "Which lines of the Greek register state that the same decree must be carved in all three scripts?",
              fr: "Quelles lignes du registre grec prescrivent de graver le décret dans les trois écritures ?"
            },
            answer: {
              en: "The final clause at the bottom of the Greek register orders the decree to be erected in temples of the first, second, and third rank in sacred (hieroglyphic), native (Demotic), and Greek characters.",
              fr: "La clause finale au bas du registre grec ordonne d’ériger le décret dans les temples en caractères sacrés, indigènes et grecs."
            },
            focusViewState: {
              canvasIndex: 0,
              regionBox: [0.16, 0.76, 0.68, 0.16]
            }
          },
          citations: [
            {
              label: "British Museum EA24",
              url: "https://www.britishmuseum.org/collection/object/Y_EA24"
            }
          ],
          timelineEventId: "evt-1822-champollion",
          caption: "Lower Greek register of the Rosetta Stone (EA24)."
        }
      ]
    },
    {
      id: "ch-5",
      title: {
        en: "V. Custody & Collection History",
        fr: "V. Historique des collections et provenance"
      },
      description: "Tracing seven monuments across Nubia, Upper and Lower Egypt, and the British Museum.",
      beats: [
        {
          id: "beat-11",
          title: {
            en: "From Saqqara & Nubia to Room 4: Custody Timeline",
            fr: "De Saqqara et de Nubie à la salle 4 : chronologie"
          },
          narrative: {
            en: `Every monument in Room 4 carries a double biography: its ancient sacred purpose along the Nile and its modern history of excavation, diplomacy, conservation, and open 3D scholarship.

Synchronized with the 16-event timeline strip below and the **ChronoMap** view in the top toolbar, this custody view connects **Saqqara (EA682)**, **Soleb & Jebel Barkal (EA2)**, **Karnak (EA81)**, **Kawa (EA1779)**, **Thebes (Nesptah)**, **Cairo (EA23)**, and **Rashid (EA24)** to the **British Museum** in London.`,
            fr: "Chaque monument de la salle 4 porte une double biographie, reliant Saqqara, Soleb, Karnak, Kawa, Thèbes, Le Caire et Rosette au British Museum à Londres."
          },
          viewer: "provenance",
          src: "",
          date: "1802-03",
          location: { place: "London, UK", lat: 51.5194, lng: -0.127 },
          data: {
            "@context": "https://linked.art/ns/v1/linked-art.json",
            id: "https://www.britishmuseum.org/collection/galleries/egyptian-sculpture",
            type: "HumanMadeObject",
            _label: "British Museum Egyptian Sculpture Gallery (EA2, EA23, EA24, EA81, EA682, EA1779)",
            produced_by: {
              type: "Production",
              _label: "Old Kingdom to Ptolemaic Stone Monuments",
              timespan: { type: "TimeSpan", _label: "2440–196 BCE", begin_of_the_begin: "-2440-01-01", end_of_the_end: "-0196-12-31" },
              took_place_at: [{ type: "Place", _label: "Nile Valley (Egypt & Nubia)" }]
            },
            changed_ownership_through: [
              {
                type: "Acquisition",
                _label: "Treaty of Alexandria & Royal Presentation (EA23, EA24)",
                timespan: { type: "TimeSpan", _label: "1802", begin_of_the_begin: "1802-01-01", end_of_the_end: "1802-12-31" },
                transferred_title_to: [{ type: "Group", _label: "The British Museum" }]
              },
              {
                type: "Acquisition",
                _label: "Prudhoe Lions Gift (EA1 & EA2)",
                timespan: { type: "TimeSpan", _label: "1835", begin_of_the_begin: "1835-01-01", end_of_the_end: "1835-12-31" },
                transferred_title_to: [{ type: "Group", _label: "The British Museum" }]
              },
              {
                type: "Acquisition",
                _label: "Kawa Excavations Accession (EA1779)",
                timespan: { type: "TimeSpan", _label: "1933", begin_of_the_begin: "1933-06-10", end_of_the_end: "1933-06-10" },
                transferred_title_to: [{ type: "Group", _label: "The British Museum" }]
              }
            ]
          },
          viewState: {
            selectedEntityId: "evt-1802-bm"
          },
          citations: [
            { label: "British Museum — Room 4", url: "https://www.britishmuseum.org/collection/galleries/egyptian-sculpture" },
            { label: "British Museum Digital Humanities (GitHub)", url: "https://github.com/BritishMuseumDH" }
          ],
          timelineEventId: "evt-2022-rosetta200",
          caption: "Custody and collection history across Egypt, Nubia, and London."
        }
      ]
    }
  ]
};
function Er({
  storyTitle: e,
  logos: t = [],
  activeBeatIndex: i,
  totalBeats: s,
  mode: l,
  isPlaying: n,
  showToc: p,
  showAuthorDrawer: a,
  enableAuthoring: o = !1,
  showChronoView: c,
  isFullscreen: d,
  linkCopied: h = !1,
  languages: y = ["en"],
  activeLang: m = "en",
  showReadingSettings: w = !1,
  onChangeLang: g,
  onToggleReadingSettings: k,
  onOpenCite: x,
  onPrev: N,
  onNext: f,
  onTogglePlay: S,
  onToggleMode: D,
  onToggleToc: _,
  onToggleAuthorDrawer: E,
  onToggleChronoView: M,
  onShareBeat: $,
  onTogglePresentation: F,
  onToggleFullscreen: K
}) {
  const V = (A) => String(A).padStart(2, "0");
  return /* @__PURE__ */ u(
    "header",
    {
      role: "banner",
      className: "flex flex-wrap items-center justify-between gap-2 sm:gap-3 px-2.5 sm:px-4 py-2 border-b border-slate-200 bg-white z-20 shrink-0",
      children: [
        /* @__PURE__ */ u("div", { className: "flex items-center gap-2.5 min-w-0", children: [
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: _,
              "aria-expanded": p,
              "aria-controls": "story-toc-dialog",
              "aria-label": "Toggle table of contents (M)",
              title: "Table of contents (M)",
              className: `p-2 rounded-md border text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1 ${p ? "border-teal-700 bg-teal-50 text-teal-900" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"}`,
              children: /* @__PURE__ */ r(rr, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          ),
          t.length > 0 && /* @__PURE__ */ r("div", { className: "hidden md:flex items-center gap-1.5 shrink-0", children: t.slice(0, 3).map((A, O) => {
            const z = /* @__PURE__ */ r(
              "img",
              {
                src: A.url,
                alt: A.alt || "Institutional logo",
                className: "h-6 max-w-[88px] object-contain"
              }
            );
            return A.href ? /* @__PURE__ */ r("a", { href: A.href, target: "_blank", rel: "noopener noreferrer", className: "shrink-0", children: z }, O) : /* @__PURE__ */ r("span", { className: "shrink-0", children: z }, O);
          }) }),
          /* @__PURE__ */ u("div", { className: "min-w-0", children: [
            /* @__PURE__ */ r("h1", { className: "text-sm sm:text-base font-semibold tracking-tight text-slate-900 truncate", children: e || "Heritage Story" }),
            /* @__PURE__ */ u("p", { className: "text-[11px] font-mono text-slate-600", children: [
              "Beat ",
              s > 0 ? V(i + 1) : "00",
              " / ",
              V(s)
            ] })
          ] })
        ] }),
        /* @__PURE__ */ u("div", { className: "flex items-center gap-1", role: "group", "aria-label": "Story navigation", children: [
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: N,
              disabled: i <= 0,
              "aria-label": "Previous beat (K or Arrow Up)",
              title: "Previous beat (K)",
              className: "p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1",
              children: /* @__PURE__ */ r(Gt, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          ),
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              onClick: S,
              "aria-pressed": n,
              "aria-label": n ? "Pause guided tour (Space)" : "Play guided tour (Space)",
              title: n ? "Pause tour (Space)" : "Autoplay tour (Space)",
              className: `flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1 ${n ? "border-teal-700 bg-teal-700 text-white" : "border-slate-300 bg-white text-slate-800 hover:bg-slate-100"}`,
              children: [
                n ? /* @__PURE__ */ r(bt, { className: "w-3.5 h-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ r(ft, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
                /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: n ? "Pause" : "Tour" })
              ]
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: f,
              disabled: i >= s - 1,
              "aria-label": "Next beat (J or Arrow Down)",
              title: "Next beat (J)",
              className: "p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1",
              children: /* @__PURE__ */ r(Wt, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          )
        ] }),
        /* @__PURE__ */ u("div", { className: "flex flex-wrap items-center gap-1 sm:gap-1.5", children: [
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              onClick: M,
              "aria-pressed": c,
              "aria-label": "Toggle whole-story ChronoManifest map view",
              title: "View entire story in ChronoManifest",
              className: `flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1 ${c ? "border-teal-700 bg-teal-700 text-white" : "border-slate-300 bg-white text-slate-800 hover:bg-slate-100"}`,
              children: [
                /* @__PURE__ */ r(ar, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
                /* @__PURE__ */ r("span", { className: "hidden md:inline", children: c ? "Story View" : "ChronoMap" })
              ]
            }
          ),
          /* @__PURE__ */ u(
            "div",
            {
              role: "group",
              "aria-label": "Story mode (E)",
              className: "inline-flex rounded-md border border-slate-300 bg-slate-100 p-0.5 text-xs",
              children: [
                /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    onClick: () => l !== "guided" && D(),
                    "aria-pressed": l === "guided",
                    title: "Guided narrative mode (E)",
                    className: `flex items-center gap-1 px-2 py-1 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${l === "guided" ? "bg-teal-700 text-white font-semibold shadow-sm" : "text-slate-700 hover:text-slate-950"}`,
                    children: [
                      /* @__PURE__ */ r(Ut, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
                      /* @__PURE__ */ r("span", { className: "hidden md:inline", children: "Guided" })
                    ]
                  }
                ),
                /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    onClick: () => l !== "freeform" && D(),
                    "aria-pressed": l === "freeform",
                    title: "Freeform explore mode (E)",
                    className: `flex items-center gap-1 px-2 py-1 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${l === "freeform" ? "bg-teal-700 text-white font-semibold shadow-sm" : "text-slate-700 hover:text-slate-950"}`,
                    children: [
                      /* @__PURE__ */ r(ht, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
                      /* @__PURE__ */ r("span", { className: "hidden md:inline", children: "Freeform" })
                    ]
                  }
                )
              ]
            }
          ),
          o && /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: E,
              "aria-expanded": a,
              "aria-label": "Toggle curator view-state authoring drawer",
              title: "Curator ViewState Capture",
              className: `p-2 rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1 ${a ? "border-teal-700 bg-teal-50 text-teal-900" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"}`,
              children: /* @__PURE__ */ r(hr, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          ),
          y.length > 1 && /* @__PURE__ */ u("div", { className: "inline-flex items-center gap-1 px-1.5 sm:px-2 py-1 rounded-md border border-slate-300 bg-white text-xs text-slate-700", children: [
            /* @__PURE__ */ r(Zt, { className: "w-3.5 h-3.5 text-teal-700", "aria-hidden": "true" }),
            /* @__PURE__ */ r(
              "select",
              {
                "aria-label": "Exhibition language",
                value: m,
                onChange: (A) => g == null ? void 0 : g(A.target.value),
                className: "bg-transparent text-xs font-semibold uppercase focus:outline-none cursor-pointer",
                children: y.map((A) => /* @__PURE__ */ r("option", { value: A, children: A.toUpperCase() }, A))
              }
            )
          ] }),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: k,
              "aria-expanded": w,
              "aria-label": "Reading and accessibility settings",
              title: "Reading settings (text size, spacing, contrast)",
              className: `inline-flex p-1.5 sm:p-2 rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1 ${w ? "border-teal-700 bg-teal-50 text-teal-900" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"}`,
              children: /* @__PURE__ */ r(gr, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: x,
              "aria-label": "Cite this exhibition",
              title: "Cite this exhibition (APA, Chicago, BibTeX)",
              className: "inline-flex p-1.5 sm:p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1",
              children: /* @__PURE__ */ r(dr, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: $,
              "aria-label": "Copy shareable link to current beat",
              title: h ? "Link copied!" : "Copy link to this beat",
              className: "inline-flex p-1.5 sm:p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1",
              children: h ? /* @__PURE__ */ r(Be, { className: "w-4 h-4 text-teal-700", "aria-hidden": "true" }) : /* @__PURE__ */ r(ur, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: F,
              "aria-label": "Enter presentation mode (P)",
              title: "Presentation / Kiosk mode (P)",
              className: "hidden sm:inline-flex p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1",
              children: /* @__PURE__ */ r(cr, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: K,
              "aria-label": d ? "Exit fullscreen" : "Enter fullscreen",
              title: d ? "Exit fullscreen" : "Fullscreen",
              className: "hidden sm:inline-flex p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1",
              children: d ? /* @__PURE__ */ r(gt, { className: "w-4 h-4", "aria-hidden": "true" }) : /* @__PURE__ */ r(or, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          )
        ] })
      ]
    }
  );
}
function ne({ packageName: e, label: t, beat: i, viewState: s }) {
  return /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center p-6 bg-slate-50", children: /* @__PURE__ */ u("div", { className: "max-w-lg w-full rounded-lg border border-slate-200 bg-white p-6 space-y-4 shadow-sm", children: [
    /* @__PURE__ */ u("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ r("div", { className: "w-10 h-10 rounded-lg bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center shrink-0", children: /* @__PURE__ */ r(nr, { className: "w-5 h-5", "aria-hidden": "true" }) }),
      /* @__PURE__ */ u("div", { className: "min-w-0", children: [
        /* @__PURE__ */ r("p", { className: "text-[11px] font-mono uppercase tracking-wider text-teal-800 font-semibold", children: "Optional Peer Package Not Installed" }),
        /* @__PURE__ */ u("h3", { className: "text-base font-semibold text-slate-900 truncate", children: [
          t,
          " · ",
          /* @__PURE__ */ r("code", { className: "font-mono text-xs text-slate-700", children: e })
        ] })
      ] })
    ] }),
    i.caption && /* @__PURE__ */ r("p", { className: "text-sm text-slate-700 leading-relaxed", children: i.caption }),
    /* @__PURE__ */ u("div", { className: "rounded-md bg-slate-900 text-teal-300 p-3 text-xs font-mono overflow-x-auto", children: [
      "npm install ",
      e
    ] }),
    s && Object.keys(s).length > 0 && /* @__PURE__ */ u("details", { className: "text-xs", children: [
      /* @__PURE__ */ r("summary", { className: "cursor-pointer font-mono text-slate-700 hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded", children: "Saved Beat ViewState" }),
      /* @__PURE__ */ r("pre", { className: "mt-2 p-2.5 rounded bg-slate-100 text-slate-800 font-mono text-[11px] overflow-x-auto", children: JSON.stringify(s, null, 2) })
    ] }),
    i.sourceUrl && /* @__PURE__ */ u(
      "a",
      {
        href: i.sourceUrl,
        target: "_blank",
        rel: "noopener noreferrer",
        className: "inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 hover:text-teal-900 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded",
        children: [
          "Open source resource ",
          /* @__PURE__ */ r(qe, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
        ]
      }
    )
  ] }) });
}
function Cr(e) {
  return String(e || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
function de(e) {
  if (!e) return "";
  if (typeof e == "string") return e;
  if (Array.isArray(e)) {
    for (const t of e) {
      const i = de(t);
      if (i) return i;
    }
    return "";
  }
  if (typeof e == "object") {
    if (typeof e.value == "string") return e.value;
    if (typeof e.chars == "string") return e.chars;
    const t = e.en || Object.values(e)[0];
    return de(t);
  }
  return "";
}
function pe(e, t, i) {
  if (!e || !t || !i) return null;
  const s = String(e).match(
    /xywh=percent:([\d.]+),([\d.]+),([\d.]+),([\d.]+)/i
  );
  if (s) {
    const [, n, p, a, o] = s.map(Number);
    return [
      Math.max(0, Math.min(1, n / 100)),
      Math.max(0, Math.min(1, p / 100)),
      Math.max(0.02, Math.min(1, a / 100)),
      Math.max(0.02, Math.min(1, o / 100))
    ];
  }
  const l = String(e).match(/xywh=([\d.]+),([\d.]+),([\d.]+),([\d.]+)/i);
  if (l) {
    const [, n, p, a, o] = l.map(Number);
    return [
      Math.max(0, Math.min(1, n / t)),
      Math.max(0, Math.min(1, p / i)),
      Math.max(0.02, Math.min(1, a / t)),
      Math.max(0.02, Math.min(1, o / i))
    ];
  }
  return null;
}
function je(e, t, i) {
  var s;
  if (!e) return null;
  if (typeof e == "string")
    return pe(e, t, i);
  if (Array.isArray(e)) {
    for (const l of e) {
      const n = je(l, t, i);
      if (n) return n;
    }
    return null;
  }
  if (typeof e == "object") {
    if (typeof e.id == "string") {
      const n = pe(e.id, t, i);
      if (n) return n;
    }
    if (typeof e.source == "string") {
      const n = pe(e.source, t, i);
      if (n) return n;
    }
    const l = Array.isArray(e.selector) ? e.selector : e.selector ? [e.selector] : [];
    for (const n of l)
      if (typeof n == "string") {
        const p = pe(n, t, i);
        if (p) return p;
      } else if (n && typeof n == "object") {
        const p = n.value || ((s = n.default) == null ? void 0 : s.value) || "", a = pe(p, t, i);
        if (a) return a;
      }
  }
  return null;
}
function xt(e, t, i) {
  if (!Array.isArray(e) || e.length !== 4 || !t || !i) return null;
  const [s, l, n, p] = e.map(Number);
  return [s, l, n, p].every(Number.isFinite) ? [
    Math.max(0, Math.min(1, s / t)),
    Math.max(0, Math.min(1, l / i)),
    Math.max(0.02, Math.min(1, n / t)),
    Math.max(0.02, Math.min(1, p / i))
  ] : null;
}
function Mr(e, t, i) {
  if (!Array.isArray(e) || e.length < 2 || !t || !i) return null;
  const s = e.map((c) => Number(Array.isArray(c) ? c[0] : c == null ? void 0 : c.x)).filter(Number.isFinite), l = e.map((c) => Number(Array.isArray(c) ? c[1] : c == null ? void 0 : c.y)).filter(Number.isFinite);
  if (!s.length || !l.length) return null;
  const n = Math.min(...s), p = Math.min(...l), a = Math.max(...s), o = Math.max(...l);
  return xt([n, p, Math.max(1, a - n), Math.max(1, o - p)], t, i);
}
function ot(e) {
  var p, a;
  if (!e || typeof e != "object") return [];
  const t = [], i = /* @__PURE__ */ new Set(), s = (o, c, d, h) => {
    if (!h) return;
    const y = o || `${d}:${h.map((w) => w.toFixed(4)).join(",")}`;
    if (i.has(y)) return;
    i.add(y);
    const m = Cr(c) || `Annotation ${t.length + 1}`;
    t.push({
      id: o || `iiif-hs-${d}-${t.length}`,
      label: m.length > 60 ? `${m.slice(0, 59)}…` : m,
      fullText: m,
      viewState: {
        canvasIndex: d,
        regionBox: h
      }
    });
  };
  if (Array.isArray(e.canvases) && (e.canvases.forEach((o, c) => {
    var m, w;
    const d = Number(o.canvasWidth) || Number((m = o.image) == null ? void 0 : m.width) || 0, h = Number(o.canvasHeight) || Number((w = o.image) == null ? void 0 : w.height) || 0;
    if (!d || !h) return;
    (Array.isArray(o.annotations) ? o.annotations : []).forEach((g, k) => {
      const x = xt(g.xywh, d, h) || Mr(g.polygon, d, h) || je(g.target, d, h);
      if (!x) return;
      const N = g.text || de(g.rawText) || `Annotation ${k + 1}`;
      s(g.id || `iiif-hs-${c}-${k}`, N, c, x);
    });
  }), t.length > 0))
    return t.slice(0, 24);
  const l = e.raw || e;
  return (l.items || ((a = (p = l.sequences) == null ? void 0 : p[0]) == null ? void 0 : a.canvases) || []).forEach((o, c) => {
    var g, k, x, N, f, S;
    const d = (N = (x = (k = (g = o.items) == null ? void 0 : g[0]) == null ? void 0 : k.items) == null ? void 0 : x[0]) == null ? void 0 : N.body, h = (S = (f = o.images) == null ? void 0 : f[0]) == null ? void 0 : S.resource, y = Number(o.width) || Number(d == null ? void 0 : d.width) || Number(h == null ? void 0 : h.width) || 0, m = Number(o.height) || Number(d == null ? void 0 : d.height) || Number(h == null ? void 0 : h.height) || 0;
    if (!y || !m) return;
    [
      ...Array.isArray(o.annotations) ? o.annotations : [],
      ...Array.isArray(o.otherContent) ? o.otherContent : []
    ].forEach((D) => {
      ((D == null ? void 0 : D.items) || (D == null ? void 0 : D.resources) || []).forEach((E, M) => {
        const $ = E.target ?? E.on, F = je($, y, m);
        if (!F) return;
        const K = de(E.body) || de(E.resource) || de(E.label) || `Annotation ${t.length + 1}`;
        s(E.id || E["@id"] || `iiif-hs-${c}-${M}`, K, c, F);
      });
    });
  }), t.slice(0, 24);
}
function it(e, t) {
  var l, n;
  if (Array.isArray(e == null ? void 0 : e.canvases) && e.canvases.length > 0)
    return e.canvases.map((p, a) => {
      var o, c;
      return {
        id: p.id || `canvas-${a}`,
        width: Number(p.canvasWidth) || Number((o = p.image) == null ? void 0 : o.width) || 2e3,
        height: Number(p.canvasHeight) || Number((c = p.image) == null ? void 0 : c.height) || 2e3
      };
    });
  const i = t || (e == null ? void 0 : e.raw) || e;
  return !i || typeof i != "object" ? [] : (i.items || ((n = (l = i.sequences) == null ? void 0 : l[0]) == null ? void 0 : n.canvases) || []).map((p, a) => {
    var d, h, y, m, w, g;
    const o = (m = (y = (h = (d = p.items) == null ? void 0 : d[0]) == null ? void 0 : h.items) == null ? void 0 : y[0]) == null ? void 0 : m.body, c = (g = (w = p.images) == null ? void 0 : w[0]) == null ? void 0 : g.resource;
    return {
      id: p.id || p["@id"] || `canvas-${a}`,
      width: Number(p.width) || Number(o == null ? void 0 : o.width) || Number(c == null ? void 0 : c.width) || 2e3,
      height: Number(p.height) || Number(o == null ? void 0 : o.height) || Number(c == null ? void 0 : c.height) || 2e3
    };
  });
}
function Sr(e, t) {
  if (!Array.isArray(e) || e.length !== 4) return;
  const [i, s, l, n] = e.map(Number);
  if (![i, s, l, n].every(Number.isFinite)) return;
  const p = (t == null ? void 0 : t.width) || 2e3, a = (t == null ? void 0 : t.height) || 2e3;
  return [
    Math.round(Math.max(0, Math.min(1, i)) * p),
    Math.round(Math.max(0, Math.min(1, s)) * a),
    Math.round(Math.max(0.02, Math.min(1, l)) * p),
    Math.round(Math.max(0.02, Math.min(1, n)) * a)
  ];
}
function nt(e, t, i) {
  var a, o, c, d, h, y, m, w, g, k;
  if (!e || !t) return;
  const s = typeof t.canvasIndex == "number" ? t.canvasIndex : 0, l = i[s], n = Sr(t.regionBox, l), p = !!t._highlightRegion;
  if (n) {
    const x = ((a = e.state) == null ? void 0 : a.canvasIndex) === s, N = e.osdController, f = !!((d = (c = (o = N == null ? void 0 : N.osd) == null ? void 0 : o.world) == null ? void 0 : c.getItemAt) != null && d.call(c, 0));
    if (x && f && typeof N.focusAnnotation == "function") {
      (h = N.setStructureRegion) == null || h.call(N, p ? n : null, p && l || null), N.focusAnnotation({
        xywh: n,
        canvasSize: l || null
      });
      return;
    }
    (y = e.goToCanvas) == null || y.call(
      e,
      s,
      p ? { focusRegion: n, exactRegion: n } : { focusRegion: n }
    );
  } else
    (w = (m = e.osdController) == null ? void 0 : m.setStructureRegion) == null || w.call(m, null), typeof t.canvasIndex == "number" && ((g = e.state) == null ? void 0 : g.canvasIndex) !== s && ((k = e.goToCanvas) == null || k.call(e, s));
}
function Tr({ beat: e, viewState: t, theme: i, onInteraction: s, onManifestHotspots: l }) {
  var m;
  const n = U(null), p = U(null), a = U([]), o = U(null), c = U(!1), d = U(t);
  d.current = t;
  const [h, y] = C({ checked: !1, available: !1, mod: null });
  if (q(() => {
    let w = !1;
    return se("@micropasts/iiif-viewer", null).then((g) => {
      w || y({ checked: !0, ...g });
    }), () => {
      w = !0;
    };
  }, []), q(() => {
    var D, _, E;
    if (!h.available || !((D = h.mod) != null && D.IIIFViewer) || !n.current) return;
    const w = n.current;
    w.innerHTML = "";
    let g = !1, k = null, x = null;
    c.current = !1, o.current = null, a.current = [];
    const N = (M, $) => {
      if (g) return;
      const F = M ? ot(M) : [], K = $ ? ot($) : [], V = F.length >= K.length ? F : K;
      V.length > 0 && (l == null || l(e.id, V));
    }, f = new h.mod.IIIFViewer(w, {
      manifestUrl: e.src || "",
      theme: "light",
      height: "100%",
      showUrlInput: !1,
      showSidebar: !1,
      allowManifestDrop: !1,
      externalViewers: !1,
      onManifestLoad: (M, $) => {
        var F, K, V;
        g || ((V = (K = (F = p.current) == null ? void 0 : F.osdController) == null ? void 0 : K.setAnnotationsVisible) == null || V.call(K, !1), o.current = M || null, a.current = it(M, $), c.current = !0, N(M, $), k = setTimeout(() => {
          var A, O;
          g || !p.current || ((O = (A = p.current.osdController) == null ? void 0 : A.setAnnotationsVisible) == null || O.call(A, !1), nt(p.current, d.current, a.current));
        }, 0));
      },
      onCanvasChange: () => {
        var M, $, F;
        g || !o.current || ((F = ($ = (M = p.current) == null ? void 0 : M.osdController) == null ? void 0 : $.setAnnotationsVisible) == null || F.call($, !1), clearTimeout(x), x = setTimeout(() => {
          var K, V, A;
          !g && o.current && ((A = (V = (K = p.current) == null ? void 0 : K.osdController) == null ? void 0 : V.setAnnotationsVisible) == null || A.call(V, !1), N(o.current, null));
        }, 400));
      }
    });
    (E = (_ = f.osdController) == null ? void 0 : _.setAnnotationsVisible) == null || E.call(_, !1), p.current = f, e.src && fetch(e.src).then((M) => M.ok ? M.json() : null).then((M) => {
      g || !M || (a.current.length === 0 && (a.current = it(null, M)), o.current || N(null, M));
    }).catch(() => {
    });
    const S = () => {
      var M, $;
      s == null || s({
        canvasIndex: ((M = d.current) == null ? void 0 : M.canvasIndex) ?? 0,
        regionBox: ($ = d.current) == null ? void 0 : $.regionBox
      });
    };
    return w.addEventListener("pointerdown", S), () => {
      var M;
      g = !0, clearTimeout(k), clearTimeout(x), w.removeEventListener("pointerdown", S), c.current = !1, o.current = null, p.current = null, (M = f == null ? void 0 : f.destroy) == null || M.call(f);
    };
  }, [h, e.id, e.src, i]), q(() => {
    var g, k, x, N;
    const w = p.current;
    if (!(!w || !c.current)) {
      if ((k = (g = w.osdController) == null ? void 0 : g.setAnnotationsVisible) == null || k.call(g, !1), !(t != null && t._highlightRegion) && !(t != null && t._focusNonce)) {
        (N = (x = w.osdController) == null ? void 0 : x.setStructureRegion) == null || N.call(x, null);
        return;
      }
      nt(w, t, a.current);
    }
  }, [
    t == null ? void 0 : t.canvasIndex,
    JSON.stringify(t == null ? void 0 : t.regionBox),
    t == null ? void 0 : t._highlightRegion,
    t == null ? void 0 : t._focusNonce
  ]), !h.checked)
    return /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500", children: "Loading @micropasts/iiif-viewer…" });
  if (h.available && ((m = h.mod) != null && m.IIIFViewer)) {
    const w = t != null && t._highlightRegion && (t != null && t._activeAnnotationText) ? t._activeAnnotationText : "";
    return /* @__PURE__ */ u("div", { className: "relative w-full h-full", children: [
      /* @__PURE__ */ r("div", { ref: n, className: "w-full h-full" }),
      w && /* @__PURE__ */ u(
        "div",
        {
          role: "status",
          "aria-live": "polite",
          className: "absolute bottom-3 right-3 z-20 max-w-xs sm:max-w-sm rounded-lg border-2 border-teal-700 bg-white shadow-2xl px-3.5 py-2.5 text-xs text-slate-900 pointer-events-auto",
          children: [
            /* @__PURE__ */ r("span", { className: "block font-mono uppercase tracking-wider text-[10px] font-bold text-teal-800 mb-0.5", children: "Annotation" }),
            /* @__PURE__ */ r("p", { className: "leading-relaxed", children: w })
          ]
        }
      )
    ] });
  }
  return /* @__PURE__ */ r(
    ne,
    {
      packageName: "@micropasts/iiif-viewer",
      label: "IIIF Viewer",
      beat: e,
      viewState: t
    }
  );
}
const Pr = {
  type: "iiif",
  label: "IIIF",
  packageName: "@micropasts/iiif-viewer",
  optional: !0,
  render(e) {
    return Z.createElement(Tr, e);
  }
};
function Ir(e) {
  if (!e || typeof e != "string" || !/sketchfab\.com/i.test(e)) return null;
  const t = e.match(/sketchfab\.com\/models\/([a-f0-9]{32})/i);
  if (t) return t[1];
  const i = e.match(/sketchfab\.com\/3d-models\/(?:[^/?#]*-)?([a-f0-9]{32})(?:[/?#]|$)/i);
  return i ? i[1] : null;
}
function zr({ beat: e, viewState: t, theme: i, onInteraction: s }) {
  const l = U(null), [n, p] = C({ checked: !1, available: !1, tag: null }), a = Ir(e.src), o = R(e.title) || "3D Model";
  if (q(() => {
    if (a) return;
    let c = !1;
    return se("@micropasts/glb-model-viewer/web-component", "glb-model-viewer").then((d) => {
      c || p({ checked: !0, ...d });
    }), () => {
      c = !0;
    };
  }, [a]), q(() => {
    if (a || !n.available || !n.tag || !l.current) return;
    const c = document.createElement(n.tag);
    c.setAttribute("model-url", e.src || ""), c.setAttribute("initial-theme", i === "light" ? "light" : "dark"), c.setAttribute("title", o), [
      "show-header",
      "show-bottom-toolbar",
      "show-scale-bar",
      "show-reference-objects",
      "show-animation-timeline",
      "show-theme-toggle",
      "show-locale-toggle",
      "show-telemetry",
      "show-paradata",
      "show-controls-toggle",
      "enable-texture-filters",
      "enable-measure",
      "enable-calibrate",
      "enable-export",
      "enable-fullscreen",
      "enable-ar",
      "enable-deep-link",
      "show-annotations",
      "show-filmstrip"
    ].forEach((m) => c.setAttribute(m, "false")), c.style.width = "100%", c.style.height = "100%", c.style.display = "block";
    const h = () => {
      s == null || s({
        camera: t.camera || { position: [2, 1.5, 2.5], target: [0, 0, 0], fov: 38 }
      });
    };
    c.addEventListener("pointerdown", h);
    const y = l.current;
    return y.appendChild(c), () => {
      c.removeEventListener("pointerdown", h), queueMicrotask(() => {
        c.parentNode === y && y.removeChild(c);
      });
    };
  }, [a, n, e.src, o, i]), a) {
    const d = `https://sketchfab.com/models/${a}/embed?autostart=1&ui_theme=${i === "dark" ? "dark" : "light"}&ui_infos=0&ui_watermark_link=0&dnt=1`;
    return /* @__PURE__ */ r("div", { className: "w-full h-full bg-slate-100 relative", children: /* @__PURE__ */ r(
      "iframe",
      {
        title: o,
        src: d,
        className: "w-full h-full border-0 block",
        allow: "autoplay; fullscreen; xr-spatial-tracking",
        allowFullScreen: !0,
        loading: "lazy"
      },
      a
    ) });
  }
  return n.checked ? n.available && n.tag ? /* @__PURE__ */ r("div", { ref: l, className: "w-full h-full" }) : /* @__PURE__ */ r(
    ne,
    {
      packageName: "@micropasts/glb-model-viewer",
      label: "3D GLB Model Viewer",
      beat: e,
      viewState: t
    }
  ) : /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500", children: "Loading @micropasts/glb-model-viewer…" });
}
const _r = {
  type: "glb",
  label: "3D Model",
  packageName: "@micropasts/glb-model-viewer",
  optional: !0,
  render(e) {
    return Z.createElement(zr, e);
  }
};
function $r({ beat: e, viewState: t, theme: i, onInteraction: s }) {
  const l = U(null), [n, p] = C({ checked: !1, available: !1, tag: null, mod: null });
  return q(() => {
    let a = !1;
    return se("@micropasts/linked-art-viewer", "linked-art-viewer").then((o) => {
      a || p({ checked: !0, ...o });
    }), () => {
      a = !0;
    };
  }, []), q(() => {
    var c;
    if (!n.available || !l.current) return;
    const a = l.current;
    a.innerHTML = "";
    const o = () => {
      s == null || s({ selectedEntityId: t.selectedEntityId || e.id });
    };
    if (n.tag && typeof customElements < "u" && customElements.get(n.tag)) {
      const d = document.createElement(n.tag);
      return e.src && d.setAttribute("url", e.src), e.data && d.setAttribute("data", JSON.stringify(e.data)), d.setAttribute("theme", i === "light" ? "light" : "dark"), d.setAttribute("layout", "inline"), d.setAttribute("height", "100%"), d.setAttribute("show-url-input", "false"), d.style.width = "100%", d.style.height = "100%", d.style.display = "block", d.addEventListener("pointerdown", o), a.appendChild(d), () => d.removeEventListener("pointerdown", o);
    }
    if ((c = n.mod) != null && c.LinkedArtViewer) {
      const d = new n.mod.LinkedArtViewer(a, {
        url: e.src || void 0,
        data: e.data || void 0,
        theme: i === "light" ? "light" : "dark",
        layout: "inline",
        height: "100%",
        showUrlInput: !1
      });
      return a.addEventListener("pointerdown", o), () => {
        var h;
        a.removeEventListener("pointerdown", o), (h = d == null ? void 0 : d.destroy) == null || h.call(d);
      };
    }
  }, [n, e.src, e.data, i]), n.checked ? n.available ? /* @__PURE__ */ r("div", { ref: l, className: "w-full h-full" }) : /* @__PURE__ */ r(
    ne,
    {
      packageName: "@micropasts/linked-art-viewer",
      label: "Linked Art Viewer",
      beat: e,
      viewState: t
    }
  ) : /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500", children: "Loading @micropasts/linked-art-viewer…" });
}
const Dr = {
  type: "linked-art",
  label: "Linked Art",
  packageName: "@micropasts/linked-art-viewer",
  optional: !0,
  render(e) {
    return Z.createElement($r, e);
  }
};
function Rr({ beat: e, viewState: t, theme: i, onInteraction: s }) {
  const l = U(null), [n, p] = C({ checked: !1, available: !1, tag: null, mod: null });
  return q(() => {
    let a = !1;
    return se("@micropasts/provenance-timeline/web-component", "provenance-timeline").then(
      (o) => {
        a || p({ checked: !0, ...o });
      }
    ), () => {
      a = !0;
    };
  }, []), q(() => {
    var c;
    if (!n.available || !l.current) return;
    const a = l.current;
    a.innerHTML = "";
    const o = () => {
      s == null || s({ selectedEntityId: t.selectedEntityId || e.timelineEventId });
    };
    if (n.tag && typeof customElements < "u" && customElements.get(n.tag)) {
      const d = document.createElement(n.tag);
      return e.src && d.setAttribute("url", e.src), e.data && d.setAttribute("data", JSON.stringify(e.data)), d.setAttribute("theme", i === "light" ? "light" : "dark"), d.setAttribute("show-url-input", "false"), d.setAttribute("show-theme-toggle", "false"), d.style.width = "100%", d.style.minHeight = "100%", d.style.height = "auto", d.style.display = "block", d.addEventListener("pointerdown", o), a.appendChild(d), () => d.removeEventListener("pointerdown", o);
    }
    if ((c = n.mod) != null && c.ProvenanceTimeline) {
      const d = new n.mod.ProvenanceTimeline(a, {
        url: e.src || "",
        data: e.data || null,
        theme: i === "light" ? "light" : "dark",
        showUrlInput: !1,
        showThemeToggle: !1
      });
      return a.addEventListener("pointerdown", o), () => {
        var h;
        a.removeEventListener("pointerdown", o), (h = d == null ? void 0 : d.destroy) == null || h.call(d);
      };
    }
  }, [n, e.src, e.data, i]), n.checked ? n.available ? /* @__PURE__ */ r(
    "div",
    {
      ref: l,
      className: "w-full h-full overflow-y-auto overscroll-contain story-scroll"
    }
  ) : /* @__PURE__ */ r(
    ne,
    {
      packageName: "@micropasts/provenance-timeline",
      label: "Provenance Timeline",
      beat: e,
      viewState: t
    }
  ) : /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500", children: "Loading @micropasts/provenance-timeline…" });
}
const Lr = {
  type: "provenance",
  label: "Provenance",
  packageName: "@micropasts/provenance-timeline",
  optional: !0,
  render(e) {
    return Z.createElement(Rr, e);
  }
};
function st(e) {
  if (typeof e == "number" && Number.isFinite(e)) {
    const l = /* @__PURE__ */ new Date(0);
    return l.setUTCFullYear(e, 0, 1), l.getTime();
  }
  const t = String(e || ""), i = t.match(/(\d+)\s*BCE/i);
  if (i) {
    const l = /* @__PURE__ */ new Date(0);
    return l.setUTCFullYear(-parseInt(i[1], 10), 0, 1), l.getTime();
  }
  const s = t.match(/(\d{3,4})/);
  if (s) {
    const l = /* @__PURE__ */ new Date(0);
    return l.setUTCFullYear(parseInt(s[1], 10), 0, 1), l.getTime();
  }
  return Date.UTC(2025, 0, 1);
}
function jr(e) {
  var p;
  if (!e) return null;
  const t = Ee(e), i = ((p = e.timeline) == null ? void 0 : p.events) || [], s = new Map(i.map((a) => [a.id, a])), l = /* @__PURE__ */ new Set(), n = [];
  return t.forEach((a) => {
    var m, w, g;
    const o = a.timelineEventId ? s.get(a.timelineEventId) : null, c = a.date || (o == null ? void 0 : o.date) || "", d = Number.isFinite((m = a.location) == null ? void 0 : m.lat) ? a.location.lat : o == null ? void 0 : o.lat, h = Number.isFinite((w = a.location) == null ? void 0 : w.lng) ? a.location.lng : o == null ? void 0 : o.lng;
    let y = "map";
    a.viewer === "iiif" && a.src ? y = "iiif" : a.viewer === "glb" && a.src ? y = "3d" : a.viewer === "linked-art" && (a.src || a.data) && (y = "linked-art"), !(!c && y === "map") && (o != null && o.id && l.add(o.id), n.push({
      id: a.id,
      title: R(a.title),
      displayDate: c || "Undated",
      start: st(a.date || ((o == null ? void 0 : o.year) ?? (o == null ? void 0 : o.date))),
      summary: a.caption || R(a.narrative).slice(0, 220) || "",
      location: Number.isFinite(d) && Number.isFinite(h) ? { lat: d, lng: h, zoom: 5 } : void 0,
      media: {
        type: y,
        sourceUrl: a.src || ((g = a.data) == null ? void 0 : g.id) || ""
      },
      raw: a.data || void 0
    }));
  }), i.forEach((a) => {
    !(a != null && a.date) || l.has(a.id) || n.push({
      id: a.id,
      title: a.title || a.id,
      displayDate: a.date,
      start: st(a.year ?? a.date),
      summary: [a.actor, a.place].filter(Boolean).join(" · "),
      location: Number.isFinite(a.lat) && Number.isFinite(a.lng) ? { lat: a.lat, lng: a.lng, zoom: 5 } : void 0,
      media: {
        type: "map",
        sourceUrl: ""
      },
      raw: a
    });
  }), n.length === 0 ? null : (n.sort((a, o) => a.start - o.start), {
    id: `${e.id || "story"}-chrono`,
    title: R(e.title) || "Story ChronoManifest",
    subtitle: R(e.subtitle) || "Synchronized spatio-temporal resources",
    format: "mixed",
    items: n
  });
}
function vt({ story: e, beat: t, viewState: i, theme: s, onInteraction: l }) {
  const n = U(null), p = U(null), a = U(null), [o, c] = C({ checked: !1, available: !1, tag: null }), [d, h] = C(50), [y, m] = C(!1), [w, g] = C(!1), k = ue(() => jr(e), [e]), x = (f, S, D) => {
    var M;
    const _ = (f == null ? void 0 : f.shadowRoot) || f;
    if (!_) return;
    let E = (M = _.querySelector) == null ? void 0 : M.call(_, "#story-viewer-chrono-layout");
    E || (E = document.createElement("style"), E.id = "story-viewer-chrono-layout", _.appendChild(E)), E.textContent = `
      @media (min-width: 1024px) {
        .lg\\:grid-cols-12 { grid-template-columns: ${S}% ${100 - S}% !important; }
        .lg\\:grid-cols-12 > .lg\\:col-span-5,
        .lg\\:grid-cols-12 > .lg\\:col-span-6,
        .lg\\:grid-cols-12 > .lg\\:col-span-7 { grid-column: auto !important; }
      }
      @media (max-width: 767px) {
        .maplibregl-map { min-height: 260px !important; }
      }
      ${D ? '[data-chrono-timeline], .chrono-timeline, footer, [aria-label*="timeline" i], [aria-label*="Timeline" i] { display: none !important; }' : ""}
    `, window.dispatchEvent(new Event("resize"));
  };
  q(() => {
    a.current && x(a.current, d, w);
  }, [d, w]);
  const N = (f) => {
    f.preventDefault(), m(!0);
    const S = (_) => {
      var F;
      const E = (F = n.current) == null ? void 0 : F.getBoundingClientRect();
      if (!E || E.width <= 0) return;
      const $ = ((_.touches ? _.touches[0].clientX : _.clientX) - E.left) / E.width * 100;
      h(Math.round(Math.max(35, Math.min(85, $))));
    }, D = () => {
      m(!1), window.removeEventListener("pointermove", S), window.removeEventListener("pointerup", D), window.dispatchEvent(new Event("resize"));
    };
    window.addEventListener("pointermove", S), window.addEventListener("pointerup", D);
  };
  return q(() => {
    let f = !1;
    return se("@micropasts/chrono-manifest/web-component", "chrono-manifest").then((S) => {
      f || c({ checked: !0, ...S });
    }), () => {
      f = !0;
    };
  }, []), q(() => {
    if (!o.available || !o.tag || !p.current) return;
    const f = document.createElement(o.tag);
    t.src ? f.setAttribute("initial-url", t.src) : (t.data || k) && (f.initialData = t.data || k), f.setAttribute("theme", s === "light" ? "light" : "dark"), i.selectedEntityId && f.setAttribute("initial-item-id", i.selectedEntityId), f.setAttribute("show-ingest", "false"), f.setAttribute("show-theme-toggle", "false"), f.style.width = "100%", f.style.height = "100%", f.style.minHeight = "360px", f.style.display = "block";
    const S = () => {
      l == null || l({ selectedEntityId: i.selectedEntityId || t.id });
    };
    f.addEventListener("pointerdown", S);
    const D = p.current;
    a.current = f, D.appendChild(f);
    const _ = setTimeout(() => x(f, d, w), 120);
    return () => {
      clearTimeout(_), a.current = null, f.removeEventListener("pointerdown", S), queueMicrotask(() => {
        f.parentNode === D && D.removeChild(f);
      });
    };
  }, [o, t.src, t.data, k, s, i.selectedEntityId]), o.checked ? o.available && o.tag ? /* @__PURE__ */ u("div", { className: "w-full h-full flex flex-col bg-slate-50", children: [
    /* @__PURE__ */ u("div", { className: "flex items-center justify-between gap-2 px-3 py-1.5 bg-white border-b border-slate-200 text-xs shrink-0", children: [
      /* @__PURE__ */ u("span", { className: "text-[11px] font-mono text-slate-600", children: [
        "ChronoMap · ",
        /* @__PURE__ */ u("span", { className: "hidden lg:inline", children: [
          "Drag center divider to resize (",
          d,
          "%)"
        ] })
      ] }),
      /* @__PURE__ */ r(
        "button",
        {
          type: "button",
          onClick: () => g((f) => !f),
          "aria-pressed": w,
          className: "px-2.5 py-1 rounded-md border border-slate-300 bg-slate-50 hover:bg-slate-100 text-[11px] font-semibold text-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
          children: w ? "Show Map Timeline" : "Hide Map Timeline"
        }
      )
    ] }),
    /* @__PURE__ */ u("div", { ref: n, className: "relative flex-1 min-h-0 w-full isolate", children: [
      /* @__PURE__ */ r("div", { ref: p, className: "relative z-0 w-full h-full" }),
      /* @__PURE__ */ r(
        "div",
        {
          role: "separator",
          "aria-orientation": "vertical",
          "aria-label": "Resize ChronoMap window",
          "aria-valuemin": 35,
          "aria-valuemax": 85,
          "aria-valuenow": d,
          tabIndex: 0,
          onPointerDown: N,
          onKeyDown: (f) => {
            f.key === "ArrowLeft" ? (f.preventDefault(), h((S) => Math.max(35, S - 5))) : f.key === "ArrowRight" && (f.preventDefault(), h((S) => Math.min(85, S + 5)));
          },
          style: { left: `${d}%` },
          title: "Drag to resize map window (or use Left/Right arrows)",
          className: `hidden lg:flex items-center justify-center absolute top-0 bottom-0 -translate-x-1/2 w-3 z-30 cursor-col-resize group focus-visible:outline-none ${y ? "bg-teal-500/20" : "hover:bg-teal-500/15"}`,
          children: /* @__PURE__ */ r(
            "div",
            {
              className: `w-1 h-12 rounded-full transition-colors ${y ? "bg-teal-700" : "bg-slate-400/80 group-hover:bg-teal-700"}`
            }
          )
        }
      )
    ] })
  ] }) : /* @__PURE__ */ r(
    ne,
    {
      packageName: "@micropasts/chrono-manifest",
      label: "ChronoManifest",
      beat: t,
      viewState: i
    }
  ) : /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500", children: "Loading @micropasts/chrono-manifest…" });
}
const Br = {
  type: "chrono",
  label: "Chrono Map",
  packageName: "@micropasts/chrono-manifest",
  optional: !0,
  render(e) {
    return Z.createElement(vt, e);
  }
};
function qr({ beat: e, viewState: t, theme: i, onInteraction: s }) {
  const l = U(null), [n, p] = C({ checked: !1, available: !1, tag: null });
  return q(() => {
    let a = !1;
    return se("@micropasts/dicom-viewer", "micropasts-dicom-viewer").then((o) => {
      a || p({ checked: !0, ...o });
    }), () => {
      a = !0;
    };
  }, []), q(() => {
    if (!n.available || !n.tag || !l.current) return;
    const a = document.createElement(n.tag);
    a.setAttribute("src", e.src || "synthetic://amphora"), a.setAttribute("theme", i === "light" ? "light" : "dark"), t.preset && a.setAttribute("preset", t.preset), t.mprLayout && a.setAttribute("layout", t.mprLayout), a.style.width = "100%", a.style.height = "100%", a.style.display = "block";
    const o = (d) => {
      var h;
      return s == null ? void 0 : s({ sliceIndex: ((h = d.detail) == null ? void 0 : h.axial) ?? t.sliceIndex });
    };
    a.addEventListener("slice-change", o);
    const c = l.current;
    return c.appendChild(a), () => {
      a.removeEventListener("slice-change", o), queueMicrotask(() => {
        a.parentNode === c && c.removeChild(a);
      });
    };
  }, [n, e.src, i, t.preset, t.mprLayout]), n.checked ? n.available && n.tag ? /* @__PURE__ */ r("div", { ref: l, className: "w-full h-full" }) : /* @__PURE__ */ r(
    ne,
    {
      packageName: "@micropasts/dicom-viewer",
      label: "DICOM CT Viewer",
      beat: e,
      viewState: t
    }
  ) : /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500", children: "Loading @micropasts/dicom-viewer…" });
}
const Fr = {
  type: "dicom",
  label: "DICOM CT",
  packageName: "@micropasts/dicom-viewer",
  optional: !0,
  render(e) {
    return Z.createElement(qr, e);
  }
};
function Hr({ beat: e, viewState: t, theme: i, onInteraction: s }) {
  const l = U(null), [n, p] = C({ checked: !1, available: !1, tag: null });
  return q(() => {
    let a = !1;
    return se("@micropasts/rti-viewer", "micropasts-rti-viewer").then((o) => {
      a || p({ checked: !0, ...o });
    }), () => {
      a = !0;
    };
  }, []), q(() => {
    if (!n.available || !n.tag || !l.current) return;
    const a = document.createElement(n.tag);
    a.setAttribute("src", e.src || ""), a.setAttribute("theme", i === "light" ? "light" : "dark"), t.shaderMode && a.setAttribute("mode", t.shaderMode), t.lightAzimuth !== void 0 && a.setAttribute("light-azimuth", String(t.lightAzimuth)), t.lightElevation !== void 0 && a.setAttribute("light-elevation", String(t.lightElevation)), a.style.width = "100%", a.style.height = "100%", a.style.display = "block";
    const o = () => {
      s == null || s({
        lightAzimuth: t.lightAzimuth ?? 38,
        lightElevation: t.lightElevation ?? 24,
        shaderMode: t.shaderMode || "default"
      });
    };
    a.addEventListener("pointerdown", o);
    const c = l.current;
    return c.appendChild(a), () => {
      a.removeEventListener("pointerdown", o), queueMicrotask(() => {
        a.parentNode === c && c.removeChild(a);
      });
    };
  }, [n, e.src, i, t.shaderMode, t.lightAzimuth, t.lightElevation]), n.checked ? n.available && n.tag ? /* @__PURE__ */ r("div", { ref: l, className: "w-full h-full" }) : /* @__PURE__ */ r(
    ne,
    {
      packageName: "@micropasts/rti-viewer",
      label: "RTI Relighting Viewer",
      beat: e,
      viewState: t
    }
  ) : /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500", children: "Loading @micropasts/rti-viewer…" });
}
const Vr = {
  type: "rti",
  label: "RTI",
  packageName: "@micropasts/rti-viewer",
  optional: !0,
  render(e) {
    return Z.createElement(Hr, e);
  }
};
function Kr({ term: e, definition: t }) {
  const [i, s] = C(!1);
  return /* @__PURE__ */ u("span", { className: "relative inline-block", children: [
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: (l) => {
          l.stopPropagation(), s((n) => !n);
        },
        "aria-expanded": i,
        className: "font-medium text-teal-800 underline decoration-dotted decoration-teal-600 underline-offset-2 hover:text-teal-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded",
        children: e
      }
    ),
    i && /* @__PURE__ */ u(
      "span",
      {
        role: "tooltip",
        className: "absolute left-0 bottom-full mb-1.5 z-50 w-60 p-2.5 rounded-md border border-slate-300 bg-white text-slate-800 text-xs leading-snug shadow-lg block",
        children: [
          /* @__PURE__ */ r("strong", { className: "block text-teal-900 font-semibold mb-0.5", children: e }),
          t
        ]
      }
    )
  ] });
}
function ce(e) {
  const t = /(\[\[[^|\]]+\|[^\]]+\]\]|!\[[^\]]*\]\([^)]+\)|\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  return String(e).split(t).map((s, l) => {
    if (!s) return null;
    if (s.startsWith("[[") && s.endsWith("]]")) {
      const n = s.match(/^\[\[([^|\]]+)\|([^\]]+)\]\]$/);
      if (n)
        return /* @__PURE__ */ r(Kr, { term: n[1].trim(), definition: n[2].trim() }, l);
    }
    if (s.startsWith("![")) {
      const n = s.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (n)
        return /* @__PURE__ */ u("figure", { className: "my-3", children: [
          /* @__PURE__ */ r(
            "img",
            {
              src: n[2],
              alt: n[1] || "Story illustration",
              loading: "lazy",
              className: "w-full max-h-64 object-cover rounded-md border border-slate-200 dark:border-slate-700 shadow-sm"
            }
          ),
          n[1] && /* @__PURE__ */ r("figcaption", { className: "mt-1 text-[11px] text-slate-500 dark:text-slate-400 italic", children: n[1] })
        ] }, l);
    }
    if (s.startsWith("[")) {
      const n = s.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (n)
        return /* @__PURE__ */ r(
          "a",
          {
            href: n[2],
            target: "_blank",
            rel: "noopener noreferrer",
            onClick: (p) => p.stopPropagation(),
            className: "text-amber-700 dark:text-amber-400 underline decoration-amber-500/50 hover:text-amber-600",
            children: n[1]
          },
          l
        );
    }
    return s.startsWith("**") && s.endsWith("**") ? /* @__PURE__ */ r("strong", { className: "font-semibold text-slate-900 dark:text-slate-100", children: s.slice(2, -2) }, l) : s.startsWith("*") && s.endsWith("*") ? /* @__PURE__ */ r("em", { className: "italic", children: s.slice(1, -1) }, l) : s.startsWith("`") && s.endsWith("`") ? /* @__PURE__ */ r(
      "code",
      {
        className: "px-1 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-[11px] font-mono text-amber-800 dark:text-amber-300",
        children: s.slice(1, -1)
      },
      l
    ) : s;
  });
}
function kt(e) {
  if (!e) return null;
  const t = String(e).split(/\r?\n/), i = [];
  let s = [];
  const l = (n) => {
    s.length > 0 && (i.push(
      /* @__PURE__ */ r("ul", { className: "list-disc pl-5 space-y-1 my-2", children: s.map((p, a) => /* @__PURE__ */ r("li", { children: ce(p) }, a)) }, `${n}-ul`)
    ), s = []);
  };
  return t.forEach((n, p) => {
    const a = n.trim();
    if (!a) {
      l(p);
      return;
    }
    if (a.startsWith("- ") || a.startsWith("* ")) {
      s.push(a.slice(2));
      return;
    }
    l(p), a.startsWith("### ") ? i.push(
      /* @__PURE__ */ r("h4", { className: "text-sm font-semibold text-slate-900 dark:text-slate-100 mt-3 mb-1", children: ce(a.slice(4)) }, p)
    ) : a.startsWith("## ") ? i.push(
      /* @__PURE__ */ r("h3", { className: "text-base font-semibold text-slate-900 dark:text-slate-100 mt-3 mb-1", children: ce(a.slice(3)) }, p)
    ) : a.startsWith("# ") ? i.push(
      /* @__PURE__ */ r("h2", { className: "text-lg font-semibold text-slate-900 dark:text-slate-100 mt-3 mb-1", children: ce(a.slice(2)) }, p)
    ) : a.startsWith("> ") ? i.push(
      /* @__PURE__ */ r(
        "blockquote",
        {
          className: "my-2 pl-3 border-l-2 border-amber-500/70 italic text-slate-600 dark:text-slate-300",
          children: ce(a.slice(2))
        },
        p
      )
    ) : i.push(
      /* @__PURE__ */ r("p", { className: "my-1.5", children: ce(a) }, p)
    );
  }), l("end"), i;
}
function Ur(e) {
  if (!e || typeof e != "string") return null;
  const t = e.trim(), i = t.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/i
  );
  if (i)
    return `https://www.youtube-nocookie.com/embed/${i[1]}`;
  const s = t.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  return s ? `https://player.vimeo.com/video/${s[1]}` : null;
}
function Nt({ item: e, fallbackAlt: t = "Story media", compact: i = !1 }) {
  if (!(e != null && e.src)) return null;
  if (e.type === "video") {
    const s = Ur(e.src);
    return s ? /* @__PURE__ */ r("div", { className: "relative w-full aspect-video rounded overflow-hidden bg-slate-900", children: /* @__PURE__ */ r(
      "iframe",
      {
        src: s,
        title: e.caption || t,
        className: "absolute inset-0 w-full h-full border-0",
        allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
        allowFullScreen: !0,
        loading: "lazy"
      }
    ) }) : /* @__PURE__ */ r(
      "video",
      {
        controls: !0,
        playsInline: !0,
        className: `w-full rounded bg-black ${i ? "max-h-48" : "max-h-80"}`,
        src: e.src
      }
    );
  }
  return e.type === "audio" ? /* @__PURE__ */ r("audio", { controls: !0, className: `w-full ${i ? "h-8" : ""}`, src: e.src }) : /* @__PURE__ */ r(
    "img",
    {
      src: e.src,
      alt: e.alt || e.caption || t,
      loading: "lazy",
      className: `w-full rounded ${i ? "max-h-48 object-cover" : "max-h-96 object-contain"}`
    }
  );
}
function Or({ beat: e }) {
  const t = Array.isArray(e.media) ? e.media : [], i = R(e.chapterTitle) || "Editorial Narrative Panel", s = R(e.title), l = R(e.narrative);
  return /* @__PURE__ */ u("div", { className: "w-full h-full overflow-y-auto overscroll-contain story-scroll bg-slate-50 relative flex justify-center", children: [
    e.coverImage && /* @__PURE__ */ u("div", { className: "absolute inset-0 pointer-events-none", children: [
      /* @__PURE__ */ r(
        "img",
        {
          src: e.coverImage,
          alt: "",
          "aria-hidden": "true",
          className: "w-full h-full object-cover opacity-20"
        }
      ),
      /* @__PURE__ */ r("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-50 via-slate-50/85 to-slate-50/60" })
    ] }),
    /* @__PURE__ */ u("article", { className: "relative z-10 max-w-2xl w-full p-6 sm:p-10 space-y-6 my-auto", children: [
      /* @__PURE__ */ u("header", { className: "space-y-2 border-b border-slate-200 pb-4", children: [
        /* @__PURE__ */ r("span", { className: "text-[11px] font-mono uppercase tracking-wider text-teal-800 font-semibold", children: i }),
        /* @__PURE__ */ r("h2", { className: "text-2xl sm:text-3xl font-bold text-slate-900", children: s })
      ] }),
      l && /* @__PURE__ */ r("div", { className: "text-base leading-relaxed text-slate-700", children: kt(l) }),
      t.length > 0 && /* @__PURE__ */ r("div", { className: "space-y-4", children: t.map((n, p) => /* @__PURE__ */ u(
        "figure",
        {
          className: "rounded-lg border border-slate-200 bg-white p-3 shadow-sm",
          children: [
            /* @__PURE__ */ r(Nt, { item: n, fallbackAlt: e.title }),
            n.caption && /* @__PURE__ */ r("figcaption", { className: "mt-2 text-xs text-slate-600", children: n.caption })
          ]
        },
        p
      )) })
    ] })
  ] });
}
const Gr = {
  type: "narrative",
  label: "Narrative",
  packageName: "",
  optional: !1,
  render(e) {
    return Z.createElement(Or, e);
  }
};
function Wr({ beat: e, onInteraction: t }) {
  var c, d, h, y;
  const [i, s] = C(50), l = ((c = e.compare) == null ? void 0 : c.leftSrc) || e.src || "", n = ((d = e.compare) == null ? void 0 : d.rightSrc) || "", p = ((h = e.compare) == null ? void 0 : h.leftLabel) || "Before", a = ((y = e.compare) == null ? void 0 : y.rightLabel) || "After", o = (m) => {
    const w = Math.max(0, Math.min(100, Number(m)));
    s(w), t == null || t({ compareSplit: w });
  };
  return /* @__PURE__ */ u("div", { className: "w-full h-full flex flex-col justify-between p-4 bg-slate-100 select-none overflow-hidden", children: [
    /* @__PURE__ */ u("div", { className: "flex-1 min-h-0 rounded-lg border border-slate-300 bg-slate-900 relative overflow-hidden flex items-center justify-center", children: [
      n ? /* @__PURE__ */ r(
        "img",
        {
          src: n,
          alt: a,
          className: "absolute inset-0 w-full h-full object-contain pointer-events-none"
        }
      ) : /* @__PURE__ */ r("div", { className: "text-xs font-mono text-slate-400", children: "No right comparison image set" }),
      l && /* @__PURE__ */ r(
        "div",
        {
          className: "absolute inset-0 overflow-hidden pointer-events-none",
          style: { clipPath: `inset(0 ${100 - i}% 0 0)` },
          children: /* @__PURE__ */ r(
            "img",
            {
              src: l,
              alt: p,
              className: "w-full h-full object-contain"
            }
          )
        }
      ),
      /* @__PURE__ */ r(
        "div",
        {
          className: "absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.6)] pointer-events-none",
          style: { left: `${i}%` }
        }
      ),
      /* @__PURE__ */ r("span", { className: "absolute top-3 left-3 px-2 py-0.5 rounded bg-slate-900/80 text-white text-[11px] font-mono", children: p }),
      /* @__PURE__ */ r("span", { className: "absolute top-3 right-3 px-2 py-0.5 rounded bg-slate-900/80 text-white text-[11px] font-mono", children: a }),
      /* @__PURE__ */ r(
        "input",
        {
          type: "range",
          min: 0,
          max: 100,
          value: i,
          "aria-label": `Compare ${p} and ${a}`,
          onChange: (m) => o(m.target.value),
          className: "absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        }
      )
    ] }),
    /* @__PURE__ */ u("div", { className: "mt-2.5 flex items-center justify-between gap-3 text-xs text-slate-700", children: [
      /* @__PURE__ */ u("span", { className: "font-medium", children: [
        p,
        " vs. ",
        a
      ] }),
      /* @__PURE__ */ u("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ r(
          "input",
          {
            type: "range",
            min: 0,
            max: 100,
            value: i,
            "aria-label": "Comparison curtain position",
            onChange: (m) => o(m.target.value),
            className: "w-32 accent-teal-700"
          }
        ),
        /* @__PURE__ */ u("span", { className: "font-mono text-[11px] w-9 text-right", children: [
          i,
          "%"
        ] })
      ] })
    ] })
  ] });
}
const Yr = {
  type: "compare",
  label: "Compare",
  packageName: "",
  optional: !1,
  render(e) {
    return Z.createElement(Wr, e);
  }
}, Ce = /* @__PURE__ */ new Map(), At = /* @__PURE__ */ new Map();
function ma(e, t) {
  e && typeof t == "function" && At.set(e, t);
}
function te(e, t) {
  if (!e || typeof e != "string")
    throw new Error("registerAdapter: type must be a non-empty string.");
  if (!t || typeof t.render != "function")
    throw new Error(`registerAdapter("${e}"): adapter must define a render() function.`);
  Ce.set(e.toLowerCase(), {
    type: e.toLowerCase(),
    label: t.label || e.toUpperCase(),
    packageName: t.packageName || "",
    optional: !!t.optional,
    ...t
  });
}
function Et(e) {
  return e && Ce.get(String(e).toLowerCase()) || null;
}
function ga(e) {
  return e ? Ce.has(String(e).toLowerCase()) : !1;
}
function ba() {
  return Array.from(Ce.values());
}
async function se(e, t) {
  if (typeof customElements < "u" && t && customElements.get(t))
    return { available: !0, via: "custom-element", tag: t, mod: null };
  const i = At.get(e);
  if (i)
    try {
      const s = await i();
      return { available: !0, via: "loader", tag: t || null, mod: s };
    } catch {
    }
  try {
    const s = await import(
      /* @vite-ignore */
      e
    );
    return { available: !0, via: "esm", tag: t || null, mod: s };
  } catch {
    return { available: !1, via: null, tag: t || null, mod: null };
  }
}
te("iiif", Pr);
te("glb", _r);
te("linked-art", Dr);
te("provenance", Lr);
te("chrono", Br);
te("dicom", Fr);
te("rti", Vr);
te("narrative", Gr);
te("compare", Yr);
function Jr(e) {
  const t = U(null), [i, s] = C(!1), l = J(() => {
    t.current && (t.current.pause(), t.current.currentTime = 0), s(!1);
  }, []);
  q(() => {
    l();
  }, [e == null ? void 0 : e.src, e == null ? void 0 : e.label, l]);
  const n = J(() => {
    if (e) {
      if (i) {
        l();
        return;
      }
      if (e.src) {
        try {
          (!t.current || t.current.src !== e.src) && (t.current = new Audio(e.src), t.current.onended = () => s(!1), t.current.onerror = () => s(!1)), t.current.play().then(
            () => s(!0),
            () => s(!1)
          );
        } catch {
          s(!1);
        }
        return;
      }
      try {
        const p = window.AudioContext || window.webkitAudioContext;
        if (!p) return;
        const a = new p(), o = a.createOscillator(), c = a.createGain();
        o.type = "sine", o.frequency.setValueAtTime(528, a.currentTime), c.gain.setValueAtTime(1e-3, a.currentTime), c.gain.exponentialRampToValueAtTime(0.08, a.currentTime + 0.05), c.gain.exponentialRampToValueAtTime(1e-3, a.currentTime + 0.65), o.connect(c), c.connect(a.destination), o.start(), o.stop(a.currentTime + 0.7), s(!0), setTimeout(() => {
          s(!1), a.close().catch(() => {
          });
        }, 720);
      } catch {
        s(!1);
      }
    }
  }, [e, i, l]);
  return q(() => () => l(), [l]), { isPlayingAudio: i, toggleAudio: n, stopAudio: l };
}
const Xr = {
  iiif: "text-teal-900 bg-teal-50 border border-teal-300",
  glb: "text-emerald-900 bg-emerald-50 border border-emerald-300",
  "linked-art": "text-violet-900 bg-violet-50 border border-violet-300",
  provenance: "text-sky-900 bg-sky-50 border border-sky-300",
  chrono: "text-cyan-900 bg-cyan-50 border border-cyan-300",
  dicom: "text-indigo-900 bg-indigo-50 border border-indigo-300",
  rti: "text-amber-900 bg-amber-50 border border-amber-300",
  narrative: "text-rose-900 bg-rose-50 border border-rose-300"
};
function Qr(e, t = 145) {
  const i = String(e || "").replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, "$1").replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/^#{1,6}\s+/gm, "").replace(/^>\s*/gm, "").replace(/^[-*+]\s+/gm, "").replace(/[*_`~]/g, "").replace(/\s+/g, " ").trim();
  return i.length <= t ? i : `${i.slice(0, t).trim()}…`;
}
function lt({
  beat: e,
  isActive: t,
  registerRef: i,
  onSelect: s,
  isFolio: l,
  activeLang: n = "en",
  onFocusHotspot: p,
  activeHotspotId: a = null,
  onClearHotspot: o,
  manifestHotspots: c = []
}) {
  var M, $, F, K, V;
  const [d, h] = C(!1), [y, m] = C(!1), { isPlayingAudio: w, toggleAudio: g } = Jr(e.audioCue), k = Et(e.viewer), x = Xr[e.viewer] || "text-slate-900 bg-slate-100 border border-slate-300", N = R(e.title, n), f = R(e.narrative, n), S = e.viewer === "narrative", D = S ? Qr(f, 145) : "", _ = !S && f.length > 300, E = _ && !d ? `${f.slice(0, 300).trim()}…` : f;
  return /* @__PURE__ */ u(
    "article",
    {
      ref: i,
      "data-beat-id": e.id,
      onClick: s,
      tabIndex: 0,
      onKeyDown: (A) => {
        (A.key === "Enter" || A.key === " ") && (A.preventDefault(), s());
      },
      "aria-current": t ? "step" : void 0,
      className: l ? `pointer-events-auto max-w-lg rounded-lg border p-4 sm:p-5 transition-all cursor-pointer shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${t ? "border-teal-700 bg-white ring-2 ring-teal-700/25 shadow-xl" : "border-slate-300 bg-white/95 hover:bg-white hover:border-slate-400"}` : `pl-4 pr-3 py-3.5 border-l-4 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${t ? "border-l-teal-700 bg-white shadow-sm rounded-r-md" : "border-l-slate-300 hover:border-l-slate-500 bg-white/95 hover:bg-white"}`,
      children: [
        /* @__PURE__ */ u("div", { className: "flex items-center justify-between gap-2 mb-1.5", children: [
          /* @__PURE__ */ r(
            "span",
            {
              className: `inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-semibold uppercase tracking-wider ${x}`,
              children: (k == null ? void 0 : k.label) || e.viewer
            }
          ),
          /* @__PURE__ */ r("span", { className: "text-[11px] font-mono text-slate-700 font-medium", children: String(e.globalIndex + 1).padStart(2, "0") })
        ] }),
        /* @__PURE__ */ r("h3", { className: "text-base sm:text-lg font-semibold text-slate-950 leading-snug", children: N }),
        f && /* @__PURE__ */ r("div", { className: "mt-2 text-sm leading-relaxed text-slate-800", children: S ? /* @__PURE__ */ r("p", { className: "text-slate-700", children: D }) : /* @__PURE__ */ u(Ae, { children: [
          /* @__PURE__ */ r("div", { children: kt(E) }),
          _ && /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: (A) => {
                A.stopPropagation(), h((O) => !O);
              },
              className: "mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-teal-800 hover:text-teal-950 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded",
              children: d ? /* @__PURE__ */ u(Ae, { children: [
                "Show less ",
                /* @__PURE__ */ r(Le, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
              ] }) : /* @__PURE__ */ u(Ae, { children: [
                "Read full note ",
                /* @__PURE__ */ r(Re, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
              ] })
            }
          )
        ] }) }),
        !S && ((M = e.media) == null ? void 0 : M.length) > 0 && /* @__PURE__ */ r("div", { className: "mt-3 space-y-2.5", onClick: (A) => A.stopPropagation(), children: e.media.map((A, O) => /* @__PURE__ */ u(
          "figure",
          {
            className: "rounded-md border border-slate-200 bg-slate-50 p-2",
            children: [
              /* @__PURE__ */ r(Nt, { item: A, fallbackAlt: e.title, compact: !0 }),
              A.caption && /* @__PURE__ */ r("figcaption", { className: "mt-1.5 text-xs text-slate-600", children: A.caption })
            ]
          },
          O
        )) }),
        e.audioCue && /* @__PURE__ */ u("div", { className: "mt-3 space-y-2", onClick: (A) => A.stopPropagation(), children: [
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              onClick: () => g(),
              "aria-pressed": w,
              className: `inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${w ? "border-teal-700 bg-teal-700 text-white" : "border-slate-300 bg-white text-slate-800 hover:bg-slate-100"}`,
              children: [
                w ? /* @__PURE__ */ r(fr, { className: "w-3.5 h-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ r(br, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
                /* @__PURE__ */ r("span", { children: e.audioCue.label || "Audio cue" })
              ]
            }
          ),
          e.audioCue.transcript && /* @__PURE__ */ u("details", { className: "text-xs rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5", children: [
            /* @__PURE__ */ r("summary", { className: "cursor-pointer font-medium text-teal-800 hover:text-teal-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded", children: "Audio transcript" }),
            /* @__PURE__ */ r("p", { className: "mt-1.5 text-slate-700 leading-relaxed whitespace-pre-line", children: e.audioCue.transcript })
          ] })
        ] }),
        ((($ = e.hotspots) == null ? void 0 : $.length) > 0 || c.length > 0) && (() => {
          const A = [...e.hotspots || [], ...c], O = t ? A.find((z, H) => (z.id || `${e.id}-hs-${H}`) === a) : null;
          return /* @__PURE__ */ u("div", { className: "mt-3 space-y-2", onClick: (z) => z.stopPropagation(), children: [
            /* @__PURE__ */ u("span", { className: "font-mono uppercase tracking-wider text-[10px] font-semibold text-teal-800 block", children: [
              c.length > 0 ? "Annotations" : "Hotspots",
              " (",
              A.length,
              ")"
            ] }),
            /* @__PURE__ */ r("div", { className: "flex flex-wrap gap-1.5", children: A.map((z, H) => {
              const P = z.id || `${e.id}-hs-${H}`, L = R(z.label, n), W = z.fullText || L, j = t && a === P;
              return /* @__PURE__ */ u(
                "button",
                {
                  type: "button",
                  "aria-pressed": j,
                  title: W,
                  onClick: () => {
                    t || s(), p == null || p(z.viewState, e.id, {
                      highlight: !0,
                      id: P,
                      label: L,
                      fullText: W
                    });
                  },
                  className: `inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-medium text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${j ? "bg-teal-700 border-teal-700 text-white" : "bg-teal-50 hover:bg-teal-100 border-teal-300 text-teal-900"}`,
                  children: [
                    /* @__PURE__ */ r(
                      tt,
                      {
                        className: `w-3 h-3 shrink-0 ${j ? "text-teal-100" : "text-teal-700"}`,
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ u("span", { className: "truncate max-w-[240px]", children: [
                      H + 1,
                      ". ",
                      L
                    ] })
                  ]
                },
                P
              );
            }) }),
            O && /* @__PURE__ */ u("div", { className: "rounded-md border border-teal-300 bg-teal-50/80 p-2.5 text-xs text-slate-800 flex items-start justify-between gap-2", children: [
              /* @__PURE__ */ r("p", { className: "leading-relaxed", children: O.fullText || R(O.label, n) }),
              /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  onClick: () => o == null ? void 0 : o(),
                  "aria-label": "Hide annotation highlight",
                  title: "Hide annotation",
                  className: "p-0.5 rounded text-teal-800 hover:bg-teal-100 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
                  children: /* @__PURE__ */ r(he, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
                }
              )
            ] })
          ] });
        })(),
        (((F = e.prompt) == null ? void 0 : F.question) || ((K = e.prompt) == null ? void 0 : K.focusViewState)) && /* @__PURE__ */ u(
          "div",
          {
            className: "mt-3 rounded-lg border border-amber-300 bg-amber-50/70 p-3 space-y-2",
            onClick: (A) => A.stopPropagation(),
            children: [
              /* @__PURE__ */ u("div", { className: "flex items-start gap-2", children: [
                /* @__PURE__ */ r(Jt, { className: "w-4 h-4 text-amber-700 shrink-0 mt-0.5", "aria-hidden": "true" }),
                /* @__PURE__ */ u("div", { className: "text-xs text-slate-800", children: [
                  /* @__PURE__ */ r("span", { className: "font-semibold text-amber-900 uppercase tracking-wider text-[10px] font-mono block mb-0.5", children: "Look Closer" }),
                  e.prompt.question && /* @__PURE__ */ r("p", { className: "font-medium", children: R(e.prompt.question, n) })
                ] })
              ] }),
              /* @__PURE__ */ u("div", { className: "flex flex-wrap items-center gap-2", children: [
                e.prompt.answer && /* @__PURE__ */ r(
                  "button",
                  {
                    type: "button",
                    onClick: () => m((A) => !A),
                    className: "px-2.5 py-1 rounded bg-white hover:bg-amber-100 border border-amber-300 text-amber-950 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
                    children: y ? "Hide Curator Note" : "Reveal Answer"
                  }
                ),
                e.prompt.focusViewState && /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      t || s(), p == null || p(e.prompt.focusViewState, e.id, { highlight: !0 });
                    },
                    className: "inline-flex items-center gap-1 px-2.5 py-1 rounded bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
                    children: [
                      /* @__PURE__ */ r(tt, { className: "w-3 h-3", "aria-hidden": "true" }),
                      /* @__PURE__ */ r("span", { children: "Show on Stage" })
                    ]
                  }
                )
              ] }),
              y && e.prompt.answer && /* @__PURE__ */ r("p", { className: "text-xs text-slate-700 leading-relaxed pt-1 border-t border-amber-200", children: R(e.prompt.answer, n) })
            ]
          }
        ),
        ((V = e.citations) == null ? void 0 : V.length) > 0 && /* @__PURE__ */ r("ul", { className: "mt-3 pt-2 border-t border-slate-200 flex flex-wrap gap-2.5", children: e.citations.map((A, O) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ u(
          "a",
          {
            href: A.url || "#",
            target: "_blank",
            rel: "noopener noreferrer",
            onClick: (z) => z.stopPropagation(),
            className: "inline-flex items-center gap-1 text-xs font-medium text-teal-800 hover:text-teal-950 underline decoration-teal-600/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded",
            children: [
              /* @__PURE__ */ r("span", { children: A.label || A.url }),
              /* @__PURE__ */ r(qe, { className: "w-3 h-3", "aria-hidden": "true" })
            ]
          }
        ) }, O)) })
      ]
    }
  );
}
function ke({
  story: e,
  beats: t,
  activeBeatId: i,
  activeBeatIndex: s,
  railRef: l,
  registerCardRef: n,
  onSelectBeat: p,
  layout: a,
  activeLang: o = "en",
  onFocusHotspot: c,
  activeHotspotId: d = null,
  onClearHotspot: h,
  manifestHotspotsByBeat: y = {}
}) {
  var g, k;
  const m = t.length > 0 ? Math.round((s + 1) / t.length * 100) : 0;
  return a === "folio" ? /* @__PURE__ */ r(
    "nav",
    {
      ref: l,
      "aria-label": "Long-form Folio narrative",
      className: "h-full overflow-y-auto overscroll-contain story-scroll px-3 sm:px-6 py-4 lg:py-8 pointer-events-auto",
      children: /* @__PURE__ */ u("div", { className: "space-y-4 lg:space-y-[26vh] pb-12 lg:pb-[36vh]", children: [
        /* @__PURE__ */ u("header", { className: "pointer-events-auto rounded-lg border border-slate-300 bg-white p-4 sm:p-6 shadow-xl space-y-2.5", children: [
          /* @__PURE__ */ r("p", { className: "text-[11px] font-mono uppercase tracking-wider text-teal-800 font-semibold", children: (e == null ? void 0 : e.institution) || "Digital Exhibition" }),
          /* @__PURE__ */ r("h2", { className: "text-xl sm:text-2xl font-bold tracking-tight text-slate-950 leading-tight", children: R(e == null ? void 0 : e.title, o) }),
          (e == null ? void 0 : e.subtitle) && /* @__PURE__ */ r("p", { className: "text-xs sm:text-sm leading-relaxed text-slate-800", children: R(e.subtitle, o) }),
          /* @__PURE__ */ u("div", { className: "pt-2 flex items-center justify-between text-xs font-mono text-slate-700 border-t border-slate-200", children: [
            /* @__PURE__ */ r("span", { children: (e == null ? void 0 : e.author) || "Curatorial Team" }),
            /* @__PURE__ */ r("span", { children: "Scroll narrative ↓" })
          ] })
        ] }),
        (g = e == null ? void 0 : e.chapters) == null ? void 0 : g.map((x) => /* @__PURE__ */ u("section", { className: "space-y-3 lg:space-y-[28vh]", children: [
          /* @__PURE__ */ r("div", { className: "pointer-events-auto inline-block px-3.5 py-1.5 rounded-md border border-slate-300 bg-white shadow-md", children: /* @__PURE__ */ r("h2", { className: "text-xs font-mono font-bold uppercase tracking-wider text-teal-900", children: R(x.title, o) }) }),
          x.beats.map((N) => {
            const f = t.find((S) => S.id === N.id) || N;
            return /* @__PURE__ */ r(
              lt,
              {
                beat: f,
                isActive: N.id === i,
                registerRef: n(N.id),
                onSelect: () => p(N.id),
                activeLang: o,
                onFocusHotspot: c,
                activeHotspotId: d,
                onClearHotspot: h,
                manifestHotspots: y[N.id] || [],
                isFolio: !0
              },
              N.id
            );
          })
        ] }, x.id))
      ] })
    }
  ) : /* @__PURE__ */ u(
    "nav",
    {
      ref: l,
      "aria-label": "Story narrative rail",
      className: `h-full overflow-y-auto overscroll-contain story-scroll p-4 sm:p-5 space-y-5 ${a === "overlay" ? "bg-white" : "bg-slate-50"}`,
      children: [
        /* @__PURE__ */ u("div", { className: "space-y-2.5 pb-3 border-b border-slate-200", children: [
          (e == null ? void 0 : e.subtitle) && /* @__PURE__ */ r("p", { className: "text-xs leading-relaxed text-slate-700", children: R(e.subtitle, o) }),
          /* @__PURE__ */ r(
            "div",
            {
              className: "w-full h-1.5 rounded-full bg-slate-200 overflow-hidden",
              role: "progressbar",
              "aria-valuenow": m,
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-label": "Reading progress",
              children: /* @__PURE__ */ r(
                "div",
                {
                  className: "h-full bg-teal-700 transition-all duration-300",
                  style: { width: `${m}%` }
                }
              )
            }
          )
        ] }),
        (k = e == null ? void 0 : e.chapters) == null ? void 0 : k.map((x) => /* @__PURE__ */ u("section", { className: "space-y-3", children: [
          /* @__PURE__ */ r("div", { className: "sticky top-0 z-10 py-1.5 bg-slate-50/95 backdrop-blur-sm border-b border-slate-200", children: /* @__PURE__ */ r("h2", { className: "text-[11px] font-mono font-bold uppercase tracking-wider text-teal-800", children: R(x.title, o) }) }),
          /* @__PURE__ */ r("div", { className: "space-y-2.5", children: x.beats.map((N) => {
            const f = t.find((S) => S.id === N.id) || N;
            return /* @__PURE__ */ r(
              lt,
              {
                beat: f,
                isActive: N.id === i,
                registerRef: n(N.id),
                onSelect: () => p(N.id),
                activeLang: o,
                onFocusHotspot: c,
                activeHotspotId: d,
                onClearHotspot: h,
                manifestHotspots: y[N.id] || []
              },
              N.id
            );
          }) })
        ] }, x.id))
      ]
    }
  );
}
const Zr = /* @__PURE__ */ new Set(["iiif", "glb", "chrono"]);
function ea({ beat: e }) {
  return /* @__PURE__ */ r("div", { className: "w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-100 dark:bg-slate-900", children: /* @__PURE__ */ u("div", { className: "max-w-md rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 p-6 space-y-3 shadow-sm", children: [
    /* @__PURE__ */ r("div", { className: "w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 flex items-center justify-center mx-auto", children: /* @__PURE__ */ r(Yt, { className: "w-5 h-5" }) }),
    /* @__PURE__ */ u("h3", { className: "text-sm font-semibold text-slate-900 dark:text-slate-100", children: [
      "Viewer adapter “",
      e.viewer,
      "” not registered"
    ] }),
    e.caption && /* @__PURE__ */ r("p", { className: "text-xs text-slate-600 dark:text-slate-400", children: e.caption }),
    e.sourceUrl && /* @__PURE__ */ u(
      "a",
      {
        href: e.sourceUrl,
        target: "_blank",
        rel: "noopener noreferrer",
        className: "inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400 hover:underline",
        children: [
          "Open source resource ",
          /* @__PURE__ */ r(qe, { className: "w-3.5 h-3.5" })
        ]
      }
    )
  ] }) });
}
function ta({
  story: e,
  beat: t,
  viewState: i,
  theme: s,
  mode: l,
  layout: n,
  onInteraction: p,
  onManifestHotspots: a
}) {
  if (!t)
    return /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-slate-500 text-sm", children: "No story beat selected." });
  const o = Et(t.viewer), c = n === "folio" && !Zr.has(t.viewer);
  return /* @__PURE__ */ r(
    "div",
    {
      className: `w-full h-full transition-opacity duration-300 bg-slate-100 dark:bg-slate-900 ${c ? "lg:pl-[440px] xl:pl-[480px]" : ""}`,
      "aria-label": `Stage viewer: ${(o == null ? void 0 : o.label) || t.viewer}`,
      children: o ? o.render({
        story: e,
        beat: t,
        viewState: i,
        theme: s,
        mode: l,
        onInteraction: p,
        onManifestHotspots: a
      }) : /* @__PURE__ */ r(ea, { beat: t })
    },
    t.viewer
  );
}
function fa({ mode: e, onReturnToNarrative: t }) {
  return e !== "freeform" ? null : /* @__PURE__ */ u(
    "div",
    {
      role: "status",
      "aria-live": "polite",
      className: "w-full px-4 py-1.5 border-b border-teal-200 bg-teal-50/95 text-slate-800 flex items-center justify-between gap-3 shrink-0 z-20",
      children: [
        /* @__PURE__ */ u("span", { className: "flex items-center gap-1.5 text-xs font-medium text-teal-800", children: [
          /* @__PURE__ */ r(ht, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }),
          /* @__PURE__ */ r("span", { children: "Freeform Explore — stage unlocked from narrative" })
        ] }),
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            onClick: t,
            className: "flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition-colors shrink-0 focus:outline-none focus:ring-2 focus:ring-teal-500",
            children: [
              /* @__PURE__ */ r(pr, { className: "w-3 h-3" }),
              "Return to narrative"
            ]
          }
        )
      ]
    }
  );
}
function ra({ timeline: e, beats: t, activeBeat: i, onSelectBeat: s }) {
  var y;
  const [l, n] = C(!1), [p, a] = C(!1), o = e == null ? void 0 : e.events;
  if (!Array.isArray(o) || o.length === 0) return null;
  const c = (i == null ? void 0 : i.timelineEventId) || ((y = i == null ? void 0 : i.viewState) == null ? void 0 : y.selectedEntityId), d = o.find((m) => m.id === c) || o[0], h = (m) => {
    const w = t.find(
      (g) => {
        var k;
        return g.timelineEventId === m || ((k = g.viewState) == null ? void 0 : k.selectedEntityId) === m;
      }
    );
    w && (s == null || s(w.id), n(!1));
  };
  return /* @__PURE__ */ u(
    "section",
    {
      "aria-label": "Provenance timeline synchronization",
      className: "border-t border-slate-200 bg-white shrink-0",
      children: [
        /* @__PURE__ */ u("div", { className: "md:hidden", children: [
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              onClick: () => n((m) => !m),
              "aria-expanded": l,
              className: "w-full px-3 py-2 flex items-center justify-between gap-2 text-xs text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-700",
              children: [
                /* @__PURE__ */ u("span", { className: "flex items-center gap-1.5 min-w-0", children: [
                  /* @__PURE__ */ r(et, { className: "w-3.5 h-3.5 text-teal-700 shrink-0", "aria-hidden": "true" }),
                  /* @__PURE__ */ r("span", { className: "font-mono text-[11px] font-semibold text-teal-800 shrink-0", children: d == null ? void 0 : d.date }),
                  /* @__PURE__ */ r("span", { className: "truncate font-medium", children: d == null ? void 0 : d.title })
                ] }),
                /* @__PURE__ */ u("span", { className: "flex items-center gap-1 text-[11px] font-mono text-slate-600 shrink-0", children: [
                  /* @__PURE__ */ r("span", { children: o.length }),
                  l ? /* @__PURE__ */ r(Re, { className: "w-3.5 h-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ r(Le, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
                ] })
              ]
            }
          ),
          l && /* @__PURE__ */ r("div", { className: "max-h-48 overflow-y-auto overscroll-contain story-scroll border-t border-slate-200 px-3 py-2 space-y-1.5 bg-slate-50", children: o.map((m) => {
            const w = m.id === c, g = t.some(
              (k) => {
                var x;
                return k.timelineEventId === m.id || ((x = k.viewState) == null ? void 0 : x.selectedEntityId) === m.id;
              }
            );
            return /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                disabled: !g,
                onClick: () => h(m.id),
                className: `w-full px-2.5 py-1.5 rounded-md border text-left flex items-center justify-between gap-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${w ? "border-teal-700 bg-teal-50 text-teal-950 font-semibold" : g ? "border-slate-300 bg-white text-slate-800 hover:border-teal-600" : "border-transparent text-slate-500 cursor-default"}`,
                children: [
                  /* @__PURE__ */ r("span", { className: "truncate font-medium", children: m.title }),
                  /* @__PURE__ */ r("span", { className: "text-[11px] font-mono font-semibold text-teal-800 shrink-0", children: m.date })
                ]
              },
              m.id
            );
          }) })
        ] }),
        /* @__PURE__ */ u("div", { className: "hidden md:flex px-4 py-1.5 items-center justify-between gap-3", children: [
          /* @__PURE__ */ u("div", { className: "flex items-center gap-3 min-w-0 flex-1 overflow-x-auto story-scroll", children: [
            /* @__PURE__ */ u("div", { className: "flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-700 shrink-0", children: [
              /* @__PURE__ */ r(et, { className: "w-3.5 h-3.5 text-teal-700", "aria-hidden": "true" }),
              /* @__PURE__ */ u("span", { children: [
                e.title || "Provenance",
                " (",
                o.length,
                ")"
              ] })
            ] }),
            !p && /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5", children: o.map((m) => {
              const w = m.id === c, g = t.some(
                (k) => {
                  var x;
                  return k.timelineEventId === m.id || ((x = k.viewState) == null ? void 0 : x.selectedEntityId) === m.id;
                }
              );
              return /* @__PURE__ */ u(
                "button",
                {
                  type: "button",
                  disabled: !g,
                  onClick: () => h(m.id),
                  title: g ? `${m.date} — ${m.title} (${m.place || m.actor || ""}) — Click to jump` : `${m.date} — ${m.title} (${m.place || m.actor || ""})`,
                  className: `shrink-0 px-2.5 py-1 rounded-md border text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${w ? "border-teal-700 bg-teal-50 text-teal-950 font-semibold" : g ? "border-slate-300 bg-white text-slate-800 hover:border-teal-600" : "border-slate-200 bg-slate-50 text-slate-500 cursor-default"}`,
                  children: [
                    /* @__PURE__ */ r("span", { className: "text-[11px] font-mono font-semibold mr-1.5 text-teal-800", children: m.date }),
                    /* @__PURE__ */ r("span", { className: "text-xs font-medium", children: m.title })
                  ]
                },
                m.id
              );
            }) })
          ] }),
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              onClick: () => a((m) => !m),
              "aria-expanded": !p,
              "aria-label": p ? "Expand timeline" : "Collapse timeline",
              className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-300 bg-slate-50 hover:bg-slate-100 text-[11px] font-semibold text-slate-700 shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
              children: [
                /* @__PURE__ */ r("span", { children: p ? "Show timeline" : "Collapse" }),
                p ? /* @__PURE__ */ r(Le, { className: "w-3.5 h-3.5 text-teal-700", "aria-hidden": "true" }) : /* @__PURE__ */ r(Re, { className: "w-3.5 h-3.5 text-teal-700", "aria-hidden": "true" })
              ]
            }
          )
        ] })
      ]
    }
  );
}
function aa({
  isOpen: e,
  story: t,
  activeBeat: i,
  liveViewState: s,
  onCaptureViewState: l,
  onClose: n
}) {
  const [p, a] = C(!1);
  if (!e || !i) return null;
  const o = t ? {
    ...t,
    chapters: t.chapters.map((y) => ({
      ...y,
      beats: y.beats.map(
        (m) => m.id === i.id ? { ...m, viewState: s } : m
      )
    }))
  } : null, c = JSON.stringify(s || {}, null, 2), d = async () => {
    try {
      await navigator.clipboard.writeText(c), a(!0), setTimeout(() => a(!1), 1800);
    } catch {
    }
  }, h = () => {
    if (!o) return;
    const y = new Blob([JSON.stringify(o, null, 2)], {
      type: "application/json"
    }), m = URL.createObjectURL(y), w = document.createElement("a");
    w.href = m, w.download = `${o.id || "story"}.json`, w.click(), URL.revokeObjectURL(m);
  };
  return /* @__PURE__ */ u(
    "aside",
    {
      "aria-label": "Curator view-state authoring drawer",
      className: "border-t border-stone-200 dark:border-neutral-800 bg-stone-50 dark:bg-neutral-950 p-4 space-y-3 shrink-0",
      children: [
        /* @__PURE__ */ u("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ u("div", { children: [
            /* @__PURE__ */ r("h2", { className: "text-[11px] font-mono font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-400", children: "Curator View-State Capture" }),
            /* @__PURE__ */ u("p", { className: "text-xs text-stone-600 dark:text-stone-400", children: [
              "Beat: ",
              /* @__PURE__ */ r("code", { className: "font-mono", children: i.id }),
              " (",
              i.viewer,
              ")"
            ] })
          ] }),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: n,
              "aria-label": "Close authoring drawer",
              className: "p-1.5 rounded-md text-stone-500 hover:bg-stone-200 dark:hover:bg-neutral-800",
              children: /* @__PURE__ */ r(he, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ r("pre", { className: "p-3 rounded-lg bg-neutral-900 text-amber-300 text-[11px] font-mono overflow-x-auto max-h-36 story-scroll", children: c }),
        /* @__PURE__ */ u("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              onClick: () => l == null ? void 0 : l({ beatId: i.id, viewState: s }),
              className: "flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-amber-600 hover:bg-amber-500 text-white text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400",
              children: [
                /* @__PURE__ */ r(Ot, { className: "w-3.5 h-3.5" }),
                "Capture Current View"
              ]
            }
          ),
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              onClick: d,
              className: "flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-300 dark:border-neutral-700 text-stone-700 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-neutral-800 text-xs font-medium transition-colors",
              children: [
                p ? /* @__PURE__ */ r(Be, { className: "w-3.5 h-3.5 text-emerald-500" }) : /* @__PURE__ */ r(mt, { className: "w-3.5 h-3.5" }),
                p ? "Copied" : "Copy ViewState"
              ]
            }
          ),
          o && /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              onClick: h,
              className: "flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-300 dark:border-neutral-700 text-stone-700 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-neutral-800 text-xs font-medium transition-colors",
              children: [
                /* @__PURE__ */ r(Xt, { className: "w-3.5 h-3.5" }),
                "Export story.json"
              ]
            }
          )
        ] })
      ]
    }
  );
}
function ct(e) {
  if (!Number.isFinite(e) || e < 0) return "0:00";
  const t = Math.floor(e / 60), i = Math.floor(e % 60);
  return `${t}:${i < 10 ? "0" : ""}${i}`;
}
function oa({ audioGuide: e, activeBeat: t, onAutoAdvance: i }) {
  var k, x, N;
  const s = U(null), [l, n] = C(!1), [p, a] = C(0), [o, c] = C(0), [d, h] = C(!1), y = ((k = t == null ? void 0 : t.audioCue) == null ? void 0 : k.src) || (e == null ? void 0 : e.src) || "", m = ((x = t == null ? void 0 : t.audioCue) == null ? void 0 : x.label) || (e == null ? void 0 : e.label) || "Exhibition Audio Guide";
  if (q(() => {
    n(!1), a(0), c(0), s.current && (s.current.pause(), s.current.load());
  }, [y]), !e && !((N = t == null ? void 0 : t.audioCue) != null && N.src)) return null;
  const w = async () => {
    const f = s.current;
    if (!(!f || !y))
      if (l)
        f.pause(), n(!1);
      else
        try {
          await f.play(), n(!0);
        } catch {
          n(!1);
        }
  }, g = (f) => {
    const S = Number(f.target.value);
    s.current && Number.isFinite(S) && (s.current.currentTime = S, a(S));
  };
  return /* @__PURE__ */ u(
    "div",
    {
      role: "region",
      "aria-label": "Exhibition audio guide",
      className: "flex flex-wrap items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 bg-white border-t border-slate-200 text-slate-800 shrink-0",
      children: [
        /* @__PURE__ */ r(
          "audio",
          {
            ref: s,
            src: y || void 0,
            onTimeUpdate: (f) => a(f.currentTarget.currentTime),
            onLoadedMetadata: (f) => c(f.currentTarget.duration || 0),
            onEnded: () => {
              n(!1), d && i && i();
            }
          }
        ),
        /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: w,
            disabled: !y,
            "aria-label": l ? "Pause audio guide" : "Play audio guide",
            className: "w-8 h-8 rounded-full bg-teal-700 hover:bg-teal-800 disabled:bg-slate-200 disabled:text-slate-400 text-white flex items-center justify-center shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
            children: l ? /* @__PURE__ */ r(bt, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ r(ft, { className: "w-3.5 h-3.5 ml-0.5" })
          }
        ),
        /* @__PURE__ */ u("div", { className: "flex items-center gap-2 min-w-0 shrink-0 max-w-[180px] sm:max-w-[240px]", children: [
          /* @__PURE__ */ r(er, { className: "w-3.5 h-3.5 text-teal-700 shrink-0", "aria-hidden": "true" }),
          /* @__PURE__ */ r("span", { className: "text-xs font-semibold truncate", title: m, children: m })
        ] }),
        /* @__PURE__ */ u("div", { className: "flex-1 flex items-center gap-2 min-w-[100px]", children: [
          /* @__PURE__ */ r("span", { className: "text-[11px] font-mono text-slate-500 w-9 text-right", children: ct(p) }),
          /* @__PURE__ */ r(
            "input",
            {
              type: "range",
              min: 0,
              max: o || 100,
              step: 0.5,
              value: p,
              disabled: !y || !o,
              onChange: g,
              "aria-label": "Audio guide progress",
              className: "flex-1 accent-teal-700 h-1.5 cursor-pointer disabled:cursor-not-allowed"
            }
          ),
          /* @__PURE__ */ r("span", { className: "text-[11px] font-mono text-slate-500 w-9", children: ct(o) })
        ] }),
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            onClick: () => h((f) => !f),
            "aria-pressed": d,
            title: "Automatically advance to the next plate when audio finishes",
            className: `hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${d ? "bg-teal-50 border-teal-600 text-teal-800" : "border-slate-200 text-slate-600 hover:bg-slate-100"}`,
            children: [
              /* @__PURE__ */ r(Qt, { className: "w-3 h-3", "aria-hidden": "true" }),
              /* @__PURE__ */ r("span", { children: "Auto-advance" })
            ]
          }
        )
      ]
    }
  );
}
function ia({ isOpen: e, story: t, activeBeat: i, activeLang: s = "en", onClose: l }) {
  const [n, p] = C("apa"), [a, o] = C(!1);
  if (!e || !t) return null;
  const c = R(t.title, s) || "Untitled Exhibition", d = i ? R(i.title, s) : "", h = t.author || t.institution || "MicroPasts Contributors", y = t.institution || "Digital Heritage Archive", m = (/* @__PURE__ */ new Date()).getFullYear(), w = typeof window < "u" ? `${window.location.origin}${window.location.pathname}` : "https://micropasts.org", g = i ? `${w}#beat=${encodeURIComponent(i.id)}` : w, k = {
    apa: `${h}. (${m}). ${d ? `${d}. In ` : ""}${c}. ${y}. ${g}`,
    chicago: `${h}. "${d || c}." In ${c}. ${y}, ${m}. ${g}.`,
    bibtex: `@misc{${(t.id || "exhibition").replace(/[^a-zA-Z0-9_-]/g, "_")}_${m},
  author = {${h}},
  title = {${d ? `${d} — ${c}` : c}},
  howpublished = {${y}},
  year = {${m}},
  url = {${g}}
}`
  }, x = k[n] || k.apa, N = async () => {
    try {
      await navigator.clipboard.writeText(x), o(!0), setTimeout(() => o(!1), 1800);
    } catch {
    }
  };
  return /* @__PURE__ */ r(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "Cite this exhibition",
      className: "absolute inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4",
      children: /* @__PURE__ */ u("div", { className: "w-full max-w-lg rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden", children: [
        /* @__PURE__ */ u("div", { className: "flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-slate-50", children: [
          /* @__PURE__ */ r("h2", { className: "text-sm font-semibold text-slate-900", children: "Cite this Exhibition" }),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: l,
              "aria-label": "Close citation dialog",
              className: "p-1 rounded text-slate-600 hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
              children: /* @__PURE__ */ r(he, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          )
        ] }),
        /* @__PURE__ */ u("div", { className: "p-4 space-y-3", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5", role: "tablist", "aria-label": "Citation format", children: [
            { id: "apa", label: "APA" },
            { id: "chicago", label: "Chicago" },
            { id: "bibtex", label: "BibTeX" }
          ].map((f) => /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": n === f.id,
              onClick: () => p(f.id),
              className: `px-3 py-1 rounded-md text-xs font-semibold border transition-colors ${n === f.id ? "bg-teal-700 border-teal-700 text-white" : "bg-white border-slate-300 text-slate-700 hover:bg-slate-100"}`,
              children: f.label
            },
            f.id
          )) }),
          /* @__PURE__ */ r("pre", { className: "p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-800 whitespace-pre-wrap break-words select-all", children: x }),
          /* @__PURE__ */ u("div", { className: "flex items-center justify-between gap-2 pt-1", children: [
            /* @__PURE__ */ u("span", { className: "inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 truncate", children: [
              /* @__PURE__ */ r(tr, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": "true" }),
              /* @__PURE__ */ r("span", { className: "truncate", children: g })
            ] }),
            /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                onClick: N,
                className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
                children: [
                  a ? /* @__PURE__ */ r(Be, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ r(mt, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ r("span", { children: a ? "Copied" : "Copy Citation" })
                ]
              }
            )
          ] })
        ] })
      ] })
    }
  );
}
function na({
  src: e = "",
  storyData: t = null,
  theme: i = "light",
  layout: s = "split-left",
  mode: l = "guided",
  initialBeat: n = "",
  syncHash: p = !0,
  enableAuthoring: a = !1,
  className: o = "",
  onStoryLoaded: c,
  onBeatChange: d,
  onModeChange: h,
  onViewStateCaptured: y,
  onStoryError: m
}) {
  var Ze;
  const w = U(null), g = U(null), [k, x] = C(i || "auto"), [N, f] = C(
    () => typeof window < "u" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)").matches : !0
  ), [S, D] = C(!1), [_, E] = C(!1), [M, $] = C(!1), [F, K] = C(!1), [V, A] = C(!1), [O, z] = C(!!n), [H, P] = C(!1), [L, W] = C(!1), [j, Ct] = C("en"), [He, Ve] = C(!1), [Me, Mt] = C(100), [Ke, St] = C(!1), [Ue, Tt] = C(!1), [Pt, Oe] = C(!1), [Q, me] = C(null), [ge, It] = C({}), Ge = J((b, B) => {
    !b || !Array.isArray(B) || It((G) => ({ ...G, [b]: B }));
  }, []);
  q(() => {
    x(i || "auto");
  }, [i]), q(() => {
    var G;
    if (typeof window > "u" || !window.matchMedia) return;
    const b = window.matchMedia("(prefers-color-scheme: dark)"), B = (ee) => f(ee.matches);
    return (G = b.addEventListener) == null || G.call(b, "change", B), () => {
      var ee;
      return (ee = b.removeEventListener) == null ? void 0 : ee.call(b, "change", B);
    };
  }, []);
  const We = ue(() => t ? { storyData: t, src: "" } : e ? { storyData: null, src: e } : { storyData: Ar, src: "" }, [e, t]), {
    story: v,
    beats: Y,
    activeBeat: T,
    activeBeatIndex: re,
    loading: zt,
    error: Ye,
    mode: le,
    isPlaying: _t,
    liveViewState: be,
    setIsPlaying: Se,
    setMode: Te,
    goToBeat: Pe,
    nextBeat: fe,
    prevBeat: Ie,
    returnToNarrative: Je,
    handleStageInteraction: Xe
  } = kr({
    src: We.src,
    storyData: We.storyData,
    initialBeat: n,
    initialMode: l,
    syncHash: p,
    onStoryLoaded: c,
    onBeatChange: d,
    onModeChange: h,
    onStoryError: m
  }), ze = "light", we = J(
    (b, B, { highlight: G = !1, id: ee = null, label: ie = "", fullText: Bt = "" } = {}) => {
      !b || typeof b != "object" || me(($e) => ({
        beatId: B || (T == null ? void 0 : T.id) || null,
        viewState: b,
        highlight: !!G,
        id: ee,
        label: ie,
        fullText: Bt,
        nonce: (($e == null ? void 0 : $e.nonce) || 0) + 1
      }));
    },
    [T == null ? void 0 : T.id]
  ), ye = J(() => {
    me(null);
  }, []), xe = Q && Q.beatId === (T == null ? void 0 : T.id) ? Q.id : null, $t = ue(() => Q && Q.beatId === (T == null ? void 0 : T.id) ? {
    ...be || {},
    ...Q.viewState,
    _highlightRegion: Q.highlight,
    _activeAnnotationText: Q.fullText || "",
    _activeAnnotationLabel: Q.label || "",
    _focusNonce: Q.nonce
  } : be, [be, Q, T == null ? void 0 : T.id]), Dt = J(async () => {
    if (typeof window > "u" || !T) return;
    const b = `${window.location.origin}${window.location.pathname}#beat=${encodeURIComponent(T.id)}`;
    try {
      await navigator.clipboard.writeText(b), W(!0), setTimeout(() => W(!1), 1800);
    } catch {
    }
  }, [T]), X = s || (v == null ? void 0 : v.layout) || "split-left", Rt = ue(() => Y.map((b) => b.id), [Y]), { registerCardRef: ve, scrollToBeat: Qe } = Nr({
    containerRef: g,
    beatIds: Rt,
    activeBeatId: T == null ? void 0 : T.id,
    enabled: le === "guided" && X !== "minimal",
    onSelectBeat: (b) => Pe(b)
  }), oe = J(
    (b) => {
      me(null), Pe(b, { snapToGuided: !0 });
      const B = typeof b == "number" ? Y[b] : Y.find((G) => G.id === b);
      B && Qe(B.id);
    },
    [Pe, Y, Qe]
  ), _e = J(() => {
    me(null), Je();
  }, [Je]), Lt = J(
    (b) => {
      var G, ee;
      const B = (ee = (G = b.target) == null ? void 0 : G.tagName) == null ? void 0 : ee.toLowerCase();
      B === "input" || B === "textarea" || B === "select" || (b.key === "ArrowDown" || b.key === "j" || b.key === "J" ? (b.preventDefault(), fe()) : b.key === "ArrowUp" || b.key === "k" || b.key === "K" ? (b.preventDefault(), Ie()) : b.key === " " ? (b.preventDefault(), Se((ie) => !ie)) : b.key === "m" || b.key === "M" ? (b.preventDefault(), D((ie) => !ie)) : b.key === "e" || b.key === "E" ? (b.preventDefault(), Te(le === "guided" ? "freeform" : "guided", "keyboard")) : b.key === "r" || b.key === "R" ? (b.preventDefault(), _e()) : b.key === "p" || b.key === "P" ? (b.preventDefault(), A((ie) => !ie)) : b.key === "Escape" && (D(!1), E(!1), A(!1)));
    },
    [fe, Ie, Se, Te, le, _e]
  ), jt = J(() => {
    var B, G;
    const b = w.current;
    b && (document.fullscreenElement ? (G = document.exitFullscreen) == null || G.call(document).then(() => P(!1)).catch(() => {
    }) : (B = b.requestFullscreen) == null || B.call(b).then(() => P(!0)).catch(() => {
    }));
  }, []);
  return J(() => {
    x("dark");
  }, [ze]), /* @__PURE__ */ r(
    "div",
    {
      ref: w,
      tabIndex: 0,
      onKeyDown: Lt,
      role: "region",
      "aria-label": R(v == null ? void 0 : v.title, j) || "MicroPasts Story Viewer",
      className: ` w-full h-full flex flex-col focus:outline-none overscroll-contain ${o}`,
      children: /* @__PURE__ */ u(
        "div",
        {
          className: `w-full h-full flex flex-col bg-slate-50 text-slate-900 border border-slate-200 rounded-lg overflow-hidden shadow-sm relative overscroll-contain ${Ue ? "contrast-125" : ""} ${Ke ? "leading-loose tracking-wide" : ""} ${Me === 115 ? "story-scale-115" : Me === 130 ? "story-scale-130" : ""} ${v != null && v.accent && v.accent !== "teal" ? `story-accent-${v.accent}` : ""} ${v != null && v.font ? `story-font-${v.font}` : "story-font-inter"}`,
          children: [
            /* @__PURE__ */ r("div", { className: "sr-only", "aria-live": "polite", "aria-atomic": "true", children: T ? `Beat ${re + 1} of ${Y.length}: ${R(T.title, j)}` : "" }),
            (v == null ? void 0 : v.hero) && !O && /* @__PURE__ */ u(
              "div",
              {
                role: "dialog",
                "aria-label": R(v.title, j),
                className: "absolute inset-0 z-50 flex items-center justify-center bg-slate-900 text-white overflow-hidden",
                children: [
                  v.hero.image && /* @__PURE__ */ r(
                    "img",
                    {
                      src: v.hero.image,
                      alt: "",
                      "aria-hidden": "true",
                      className: "absolute inset-0 w-full h-full object-cover scale-105"
                    }
                  ),
                  /* @__PURE__ */ r(
                    "div",
                    {
                      className: "absolute inset-0 bg-slate-950 transition-opacity",
                      style: {
                        opacity: v.hero.overlayOpacity !== void 0 ? Math.max(0, Math.min(95, Number(v.hero.overlayOpacity))) / 100 : 0.7
                      }
                    }
                  ),
                  /* @__PURE__ */ u("div", { className: "relative z-10 max-w-2xl mx-auto px-6 text-center space-y-5", children: [
                    ((Ze = v.logos) == null ? void 0 : Ze.length) > 0 && /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-center gap-4 pb-1", children: v.logos.map((b, B) => /* @__PURE__ */ r(
                      "img",
                      {
                        src: b.url,
                        alt: b.alt || "Institutional logo",
                        className: "max-w-full h-auto rounded bg-white/90 px-2 py-1 shadow-sm"
                      },
                      B
                    )) }),
                    /* @__PURE__ */ r("span", { className: "inline-block px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/40 text-teal-200 text-xs font-mono uppercase tracking-widest", children: v.hero.badge || v.institution || "Digital Exhibition" }),
                    /* @__PURE__ */ r("h1", { className: "text-3xl sm:text-5xl font-bold tracking-tight leading-tight", children: R(v.title, j) }),
                    v.subtitle && /* @__PURE__ */ r("p", { className: "text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl mx-auto", children: R(v.subtitle, j) }),
                    /* @__PURE__ */ u("div", { className: "text-xs font-mono text-slate-300", children: [
                      Y.length,
                      " Plates · ~",
                      Math.max(2, Math.ceil(Y.length * 0.8)),
                      " min read",
                      v.author ? ` · ${v.author}` : ""
                    ] }),
                    /* @__PURE__ */ r("div", { className: "pt-2", children: /* @__PURE__ */ u(
                      "button",
                      {
                        type: "button",
                        onClick: () => z(!0),
                        className: "inline-flex items-center gap-2 px-6 py-3 rounded-full bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold shadow-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300",
                        children: [
                          /* @__PURE__ */ r("span", { children: v.hero.ctaLabel || "Begin Exhibition" }),
                          /* @__PURE__ */ r(Kt, { className: "w-4 h-4", "aria-hidden": "true" })
                        ]
                      }
                    ) })
                  ] })
                ]
              }
            ),
            V && /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                onClick: () => A(!1),
                className: "absolute top-3 right-3 z-50 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-800 text-white text-xs font-semibold shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400",
                children: [
                  /* @__PURE__ */ r(gt, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
                  /* @__PURE__ */ r("span", { children: "Exit Presentation (Esc)" })
                ]
              }
            ),
            !V && /* @__PURE__ */ r(
              Er,
              {
                storyTitle: R(v == null ? void 0 : v.title, j),
                logos: (v == null ? void 0 : v.logos) || [],
                activeBeatIndex: re,
                totalBeats: Y.length,
                mode: le,
                isPlaying: _t,
                showToc: S,
                showAuthorDrawer: _,
                enableAuthoring: a,
                showChronoView: M,
                isFullscreen: H,
                linkCopied: L,
                languages: (v == null ? void 0 : v.languages) || ["en"],
                activeLang: j,
                showReadingSettings: He,
                onChangeLang: Ct,
                onToggleReadingSettings: () => Ve((b) => !b),
                onOpenCite: () => Oe(!0),
                onPrev: Ie,
                onNext: fe,
                onTogglePlay: () => Se((b) => !b),
                onToggleMode: () => le === "freeform" ? _e() : Te("freeform", "toolbar"),
                onToggleToc: () => D((b) => !b),
                onToggleAuthorDrawer: () => E((b) => !b),
                onToggleChronoView: () => $((b) => !b),
                onShareBeat: Dt,
                onTogglePresentation: () => A(!0),
                onToggleFullscreen: jt
              }
            ),
            He && /* @__PURE__ */ u(
              "div",
              {
                role: "dialog",
                "aria-label": "Reading and accessibility settings",
                className: "absolute top-14 right-4 z-50 w-64 rounded-lg border border-slate-300 bg-white shadow-xl p-3.5 space-y-3 text-xs",
                children: [
                  /* @__PURE__ */ u("div", { className: "flex items-center justify-between border-b border-slate-200 pb-2", children: [
                    /* @__PURE__ */ r("span", { className: "font-semibold text-slate-900", children: "Reading Settings" }),
                    /* @__PURE__ */ r(
                      "button",
                      {
                        type: "button",
                        onClick: () => Ve(!1),
                        "aria-label": "Close reading settings",
                        className: "p-0.5 rounded text-slate-500 hover:bg-slate-100",
                        children: /* @__PURE__ */ r(he, { className: "w-3.5 h-3.5" })
                      }
                    )
                  ] }),
                  /* @__PURE__ */ u("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ r("span", { className: "text-[11px] font-medium text-slate-600", children: "Text Size" }),
                    /* @__PURE__ */ r("div", { className: "grid grid-cols-3 gap-1", children: [100, 115, 130].map((b) => /* @__PURE__ */ u(
                      "button",
                      {
                        type: "button",
                        onClick: () => Mt(b),
                        className: `py-1 rounded border font-semibold ${Me === b ? "bg-teal-700 border-teal-700 text-white" : "bg-white border-slate-300 text-slate-700 hover:bg-slate-100"}`,
                        children: [
                          b,
                          "%"
                        ]
                      },
                      b
                    )) })
                  ] }),
                  /* @__PURE__ */ u("label", { className: "flex items-center justify-between cursor-pointer", children: [
                    /* @__PURE__ */ r("span", { className: "text-slate-700", children: "Relaxed line spacing" }),
                    /* @__PURE__ */ r(
                      "input",
                      {
                        type: "checkbox",
                        checked: Ke,
                        onChange: (b) => St(b.target.checked),
                        className: "accent-teal-700"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ u("label", { className: "flex items-center justify-between cursor-pointer", children: [
                    /* @__PURE__ */ r("span", { className: "text-slate-700", children: "High contrast" }),
                    /* @__PURE__ */ r(
                      "input",
                      {
                        type: "checkbox",
                        checked: Ue,
                        onChange: (b) => Tt(b.target.checked),
                        className: "accent-teal-700"
                      }
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ r(
              ia,
              {
                isOpen: Pt,
                story: v,
                activeBeat: T,
                activeLang: j,
                onClose: () => Oe(!1)
              }
            ),
            S && v && /* @__PURE__ */ u(
              "div",
              {
                id: "story-toc-dialog",
                role: "dialog",
                "aria-label": "Table of contents",
                className: "absolute top-14 left-4 z-50 w-80 max-w-[calc(100%-2rem)] max-h-[70%] overflow-y-auto overscroll-contain story-scroll rounded-lg border border-slate-300 bg-white shadow-2xl p-4 space-y-3",
                children: [
                  /* @__PURE__ */ u("div", { className: "flex items-center justify-between border-b border-slate-200 pb-2", children: [
                    /* @__PURE__ */ r("h2", { className: "text-xs font-mono font-bold uppercase tracking-wider text-teal-800", children: "Table of Contents" }),
                    /* @__PURE__ */ r(
                      "button",
                      {
                        type: "button",
                        onClick: () => D(!1),
                        "aria-label": "Close table of contents",
                        className: "p-1 rounded text-slate-600 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
                        children: /* @__PURE__ */ r(he, { className: "w-4 h-4", "aria-hidden": "true" })
                      }
                    )
                  ] }),
                  v.chapters.map((b) => /* @__PURE__ */ u("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ r("p", { className: "text-sm font-semibold text-slate-900", children: R(b.title, j) }),
                    /* @__PURE__ */ r("ul", { className: "space-y-1 pl-2 border-l-2 border-slate-200", children: b.beats.map((B) => {
                      const G = B.id === (T == null ? void 0 : T.id);
                      return /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            oe(B.id), D(!1);
                          },
                          className: `w-full text-left px-2 py-1.5 rounded text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${G ? "bg-teal-50 text-teal-900 font-semibold" : "text-slate-700 hover:bg-slate-100"}`,
                          children: R(B.title, j)
                        }
                      ) }, B.id);
                    }) })
                  ] }, b.id))
                ]
              }
            ),
            /* @__PURE__ */ u("main", { className: "flex-1 min-h-0 overflow-hidden relative flex flex-col lg:flex-row", children: [
              M && v ? /* @__PURE__ */ r("div", { className: "w-full h-full relative z-0 isolate", children: /* @__PURE__ */ r(
                vt,
                {
                  story: v,
                  beat: { id: "story-chrono", title: v.title, viewer: "chrono", src: "", data: null },
                  viewState: {},
                  theme: ze,
                  onInteraction: Xe,
                  onManifestHotspots: Ge
                }
              ) }) : /* @__PURE__ */ u(Ae, { children: [
                zt && /* @__PURE__ */ r("div", { className: "absolute inset-0 z-30 flex items-center justify-center bg-[#faf8f5]/85 dark:bg-[#111113]/85 backdrop-blur-sm text-sm font-medium", children: "Loading story manifest…" }),
                Ye && /* @__PURE__ */ r("div", { className: "absolute inset-0 z-30 flex items-center justify-center p-6 bg-[#faf8f5]/95 dark:bg-[#111113]/95", children: /* @__PURE__ */ u("div", { className: "max-w-md rounded border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 p-5 text-rose-800 dark:text-rose-200 text-sm", children: [
                  /* @__PURE__ */ r("p", { className: "font-semibold", children: "Unable to load story" }),
                  /* @__PURE__ */ r("p", { className: "mt-1 text-xs opacity-90", children: Ye })
                ] }) }),
                X === "split-left" && /* @__PURE__ */ r("div", { className: "w-full lg:w-[390px] xl:w-[430px] h-[42%] lg:h-full min-h-0 overflow-hidden border-t lg:border-t-0 lg:border-r border-slate-200 dark:border-slate-800 shrink-0 order-2 lg:order-1", children: /* @__PURE__ */ r(
                  ke,
                  {
                    story: v,
                    beats: Y,
                    activeBeatId: T == null ? void 0 : T.id,
                    activeBeatIndex: re,
                    railRef: g,
                    registerCardRef: ve,
                    onSelectBeat: oe,
                    layout: X,
                    activeLang: j,
                    onFocusHotspot: we,
                    activeHotspotId: xe,
                    onClearHotspot: ye,
                    manifestHotspotsByBeat: ge
                  }
                ) }),
                /* @__PURE__ */ u("div", { className: "flex-1 min-h-0 overflow-hidden relative order-1 lg:order-2 flex flex-col lg:block overscroll-contain", children: [
                  /* @__PURE__ */ r("div", { className: "relative z-0 flex-1 min-h-0 lg:w-full lg:h-full isolate", children: /* @__PURE__ */ r(
                    ta,
                    {
                      story: v,
                      beat: T,
                      viewState: $t,
                      theme: ze,
                      mode: le,
                      layout: X === "folio" && F ? "minimal" : X,
                      onInteraction: Xe,
                      onManifestHotspots: Ge
                    }
                  ) }),
                  X === "folio" && F && /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      onClick: () => K(!1),
                      "aria-label": "Show story narrative panel",
                      className: "absolute top-3 left-3 z-40 inline-flex items-center gap-2 px-3.5 py-2 rounded-full border-2 border-teal-700 bg-white hover:bg-teal-50 text-slate-950 text-xs font-semibold shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-teal-500",
                      children: [
                        /* @__PURE__ */ r(lr, { className: "w-4 h-4 text-teal-800" }),
                        /* @__PURE__ */ r("span", { children: "Show story" }),
                        /* @__PURE__ */ u("span", { className: "font-mono text-[10px] text-teal-800 font-bold", children: [
                          String(re + 1).padStart(2, "0"),
                          "/",
                          String(Y.length).padStart(2, "0")
                        ] })
                      ]
                    }
                  ),
                  X === "folio" && !F && /* @__PURE__ */ u("div", { className: "relative w-full h-[42%] shrink-0 lg:h-full lg:absolute lg:inset-y-0 lg:left-0 lg:w-[440px] xl:w-[480px] z-30 pointer-events-auto border-t lg:border-t-0 border-slate-300 bg-slate-50 lg:bg-transparent lg:bg-gradient-to-r lg:from-slate-900/20 lg:via-slate-900/10 lg:to-transparent overflow-hidden", children: [
                    /* @__PURE__ */ u(
                      "button",
                      {
                        type: "button",
                        onClick: () => K(!0),
                        "aria-label": "Collapse story narrative panel",
                        title: "Collapse story panel",
                        className: "absolute top-2.5 right-3 z-40 inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-slate-300 bg-white hover:border-teal-700 text-slate-900 text-[11px] font-semibold shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500",
                        children: [
                          /* @__PURE__ */ r(sr, { className: "w-3.5 h-3.5 text-teal-800" }),
                          /* @__PURE__ */ r("span", { children: "Hide" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ r(
                      ke,
                      {
                        story: v,
                        beats: Y,
                        activeBeatId: T == null ? void 0 : T.id,
                        activeBeatIndex: re,
                        railRef: g,
                        registerCardRef: ve,
                        onSelectBeat: oe,
                        layout: X,
                        activeLang: j,
                        onFocusHotspot: we,
                        activeHotspotId: xe,
                        onClearHotspot: ye,
                        manifestHotspotsByBeat: ge
                      }
                    )
                  ] }),
                  X === "overlay" && /* @__PURE__ */ r("div", { className: "w-full h-[42%] shrink-0 lg:h-[52%] lg:absolute lg:bottom-4 lg:left-4 lg:right-auto lg:w-[390px] lg:rounded-lg border-t lg:border-2 border-slate-300 bg-white shadow-2xl overflow-hidden z-30", children: /* @__PURE__ */ r(
                    ke,
                    {
                      story: v,
                      beats: Y,
                      activeBeatId: T == null ? void 0 : T.id,
                      activeBeatIndex: re,
                      railRef: g,
                      registerCardRef: ve,
                      onSelectBeat: oe,
                      layout: X,
                      activeLang: j,
                      onFocusHotspot: we,
                      activeHotspotId: xe,
                      onClearHotspot: ye,
                      manifestHotspotsByBeat: ge
                    }
                  ) })
                ] }),
                X === "split-right" && /* @__PURE__ */ r("div", { className: "w-full lg:w-[390px] xl:w-[430px] h-[42%] lg:h-full min-h-0 overflow-hidden border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 shrink-0 order-3", children: /* @__PURE__ */ r(
                  ke,
                  {
                    story: v,
                    beats: Y,
                    activeBeatId: T == null ? void 0 : T.id,
                    activeBeatIndex: re,
                    railRef: g,
                    registerCardRef: ve,
                    onSelectBeat: oe,
                    layout: X,
                    activeLang: j,
                    onFocusHotspot: we,
                    activeHotspotId: xe,
                    onClearHotspot: ye,
                    manifestHotspotsByBeat: ge
                  }
                ) })
              ] }),
              !M && Y.length > 1 && /* @__PURE__ */ r(
                "nav",
                {
                  "aria-label": "Beat progress",
                  className: "hidden xl:flex flex-col gap-2 absolute right-3 top-1/2 -translate-y-1/2 z-30 p-1.5 rounded-full bg-white border border-slate-300 shadow-lg",
                  children: Y.map((b, B) => {
                    const G = B === re;
                    return /* @__PURE__ */ r(
                      "button",
                      {
                        type: "button",
                        onClick: () => oe(b.id),
                        title: `${B + 1}. ${R(b.title, j)}`,
                        "aria-label": `Jump to beat ${B + 1}: ${R(b.title, j)}`,
                        "aria-current": G ? "step" : void 0,
                        className: `w-2.5 h-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${G ? "bg-teal-700 scale-125" : "bg-slate-300 hover:bg-teal-500"}`
                      },
                      b.id
                    );
                  })
                }
              )
            ] }),
            !V && /* @__PURE__ */ r(
              oa,
              {
                audioGuide: v == null ? void 0 : v.audioGuide,
                activeBeat: T,
                onAutoAdvance: fe
              }
            ),
            !V && /* @__PURE__ */ r(
              ra,
              {
                timeline: v == null ? void 0 : v.timeline,
                beats: Y,
                activeBeat: T,
                onSelectBeat: oe
              }
            ),
            /* @__PURE__ */ r(
              aa,
              {
                isOpen: _,
                story: v,
                activeBeat: T,
                liveViewState: be,
                onCaptureViewState: y,
                onClose: () => E(!1)
              }
            )
          ]
        }
      )
    }
  );
}
function wa({ resolvedTheme: e, onToggle: t }) {
  const i = e === "dark";
  return /* @__PURE__ */ r(
    "button",
    {
      type: "button",
      onClick: t,
      "aria-label": i ? "Switch to light theme" : "Switch to dark theme",
      title: i ? "Switch to light theme" : "Switch to dark theme",
      className: "p-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500",
      children: i ? /* @__PURE__ */ r(mr, { className: "w-4 h-4 text-amber-400" }) : /* @__PURE__ */ r(ir, { className: "w-4 h-4 text-slate-700" })
    }
  );
}
const dt = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:Inter,ui-sans-serif,system-ui,-apple-system,sans-serif;font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:JetBrains Mono,ui-monospace,SFMono-Regular,Menlo,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.pointer-events-auto{pointer-events:auto}.static{position:static}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{top:0;right:0;bottom:0;left:0}.inset-y-0{top:0;bottom:0}.bottom-0{bottom:0}.bottom-3{bottom:.75rem}.bottom-full{bottom:100%}.left-0{left:0}.left-3{left:.75rem}.left-4{left:1rem}.right-3{right:.75rem}.right-4{right:1rem}.top-0{top:0}.top-1\\/2{top:50%}.top-14{top:3.5rem}.top-2\\.5{top:.625rem}.top-3{top:.75rem}.isolate{isolation:isolate}.z-0{z-index:0}.z-10{z-index:10}.z-20{z-index:20}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.order-1{order:1}.order-2{order:2}.order-3{order:3}.col-span-7{grid-column:span 7 / span 7}.mx-auto{margin-left:auto;margin-right:auto}.my-1\\.5{margin-top:.375rem;margin-bottom:.375rem}.my-2{margin-top:.5rem;margin-bottom:.5rem}.my-3{margin-top:.75rem;margin-bottom:.75rem}.my-auto{margin-top:auto;margin-bottom:auto}.mb-0\\.5{margin-bottom:.125rem}.mb-1{margin-bottom:.25rem}.mb-1\\.5{margin-bottom:.375rem}.ml-0\\.5{margin-left:.125rem}.ml-1{margin-left:.25rem}.ml-2{margin-left:.5rem}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-2{margin-top:.5rem}.mt-2\\.5{margin-top:.625rem}.mt-3{margin-top:.75rem}.mt-auto{margin-top:auto}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.table{display:table}.grid{display:grid}.contents{display:contents}.hidden{display:none}.aspect-video{aspect-ratio:16 / 9}.h-1\\.5{height:.375rem}.h-10{height:2.5rem}.h-12{height:3rem}.h-14{height:3.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-32{height:8rem}.h-4{height:1rem}.h-40{height:10rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-\\[42\\%\\]{height:42%}.h-auto{height:auto}.h-full{height:100%}.h-screen{height:100vh}.max-h-36{max-height:9rem}.max-h-48{max-height:12rem}.max-h-64{max-height:16rem}.max-h-80{max-height:20rem}.max-h-96{max-height:24rem}.max-h-\\[70\\%\\]{max-height:70%}.max-h-full{max-height:100%}.min-h-0{min-height:0px}.min-h-screen{min-height:100vh}.w-0\\.5{width:.125rem}.w-1{width:.25rem}.w-10{width:2.5rem}.w-2\\.5{width:.625rem}.w-20{width:5rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-32{width:8rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-60{width:15rem}.w-64{width:16rem}.w-8{width:2rem}.w-80{width:20rem}.w-9{width:2.25rem}.w-auto{width:auto}.w-full{width:100%}.w-screen{width:100vw}.min-w-0{min-width:0px}.min-w-\\[100px\\]{min-width:100px}.max-w-2xl{max-width:42rem}.max-w-3xl{max-width:48rem}.max-w-5xl{max-width:64rem}.max-w-6xl{max-width:72rem}.max-w-\\[1600px\\]{max-width:1600px}.max-w-\\[180px\\]{max-width:180px}.max-w-\\[240px\\]{max-width:240px}.max-w-\\[88px\\]{max-width:88px}.max-w-\\[calc\\(100\\%-2rem\\)\\]{max-width:calc(100% - 2rem)}.max-w-full{max-width:100%}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-xl{max-width:36rem}.max-w-xs{max-width:20rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.border-collapse{border-collapse:collapse}.-translate-x-1\\/2{--tw-translate-x: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-105{--tw-scale-x: 1.05;--tw-scale-y: 1.05;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-125{--tw-scale-x: 1.25;--tw-scale-y: 1.25;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.cursor-col-resize{cursor:col-resize}.cursor-crosshair{cursor:crosshair}.cursor-default{cursor:default}.cursor-ew-resize{cursor:ew-resize}.cursor-grab{cursor:grab}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-all{-webkit-user-select:all;-moz-user-select:all;user-select:all}.resize{resize:both}.scroll-mt-20{scroll-margin-top:5rem}.list-disc{list-style-type:disc}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-12{grid-template-columns:repeat(12,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-0\\.5{gap:.125rem}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-10{gap:2.5rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-4{gap:1rem}.gap-5{gap:1.25rem}.gap-6{gap:1.5rem}.gap-8{gap:2rem}.space-y-1>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-10>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(2.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(2.5rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.divide-y>:not([hidden])~:not([hidden]){--tw-divide-y-reverse: 0;border-top-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)));border-bottom-width:calc(1px * var(--tw-divide-y-reverse))}.divide-slate-100>:not([hidden])~:not([hidden]){--tw-divide-opacity: 1;border-color:rgb(241 245 249 / var(--tw-divide-opacity, 1))}.divide-slate-200>:not([hidden])~:not([hidden]){--tw-divide-opacity: 1;border-color:rgb(226 232 240 / var(--tw-divide-opacity, 1))}.justify-self-end{justify-self:end}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overscroll-contain{overscroll-behavior:contain}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-line{white-space:pre-line}.whitespace-pre-wrap{white-space:pre-wrap}.break-words{overflow-wrap:break-word}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:.5rem}.rounded-md{border-radius:.375rem}.rounded-sm{border-radius:.125rem}.rounded-xl{border-radius:.75rem}.rounded-r-md{border-top-right-radius:.375rem;border-bottom-right-radius:.375rem}.border{border-width:1px}.border-0{border-width:0px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-l-2{border-left-width:2px}.border-l-4{border-left-width:4px}.border-t{border-top-width:1px}.border-amber-200{--tw-border-opacity: 1;border-color:rgb(253 230 138 / var(--tw-border-opacity, 1))}.border-amber-300{--tw-border-opacity: 1;border-color:rgb(252 211 77 / var(--tw-border-opacity, 1))}.border-amber-500{--tw-border-opacity: 1;border-color:rgb(245 158 11 / var(--tw-border-opacity, 1))}.border-amber-500\\/70{border-color:#f59e0bb3}.border-cyan-200{--tw-border-opacity: 1;border-color:rgb(165 243 252 / var(--tw-border-opacity, 1))}.border-cyan-300{--tw-border-opacity: 1;border-color:rgb(103 232 249 / var(--tw-border-opacity, 1))}.border-emerald-200{--tw-border-opacity: 1;border-color:rgb(167 243 208 / var(--tw-border-opacity, 1))}.border-emerald-300{--tw-border-opacity: 1;border-color:rgb(110 231 183 / var(--tw-border-opacity, 1))}.border-emerald-500\\/30{border-color:#10b9814d}.border-indigo-200{--tw-border-opacity: 1;border-color:rgb(199 210 254 / var(--tw-border-opacity, 1))}.border-indigo-300{--tw-border-opacity: 1;border-color:rgb(165 180 252 / var(--tw-border-opacity, 1))}.border-orange-200{--tw-border-opacity: 1;border-color:rgb(254 215 170 / var(--tw-border-opacity, 1))}.border-rose-200{--tw-border-opacity: 1;border-color:rgb(254 205 211 / var(--tw-border-opacity, 1))}.border-rose-300{--tw-border-opacity: 1;border-color:rgb(253 164 175 / var(--tw-border-opacity, 1))}.border-rose-500\\/30{border-color:#f43f5e4d}.border-sky-200{--tw-border-opacity: 1;border-color:rgb(186 230 253 / var(--tw-border-opacity, 1))}.border-sky-300{--tw-border-opacity: 1;border-color:rgb(125 211 252 / var(--tw-border-opacity, 1))}.border-slate-200{--tw-border-opacity: 1;border-color:rgb(226 232 240 / var(--tw-border-opacity, 1))}.border-slate-300{--tw-border-opacity: 1;border-color:rgb(203 213 225 / var(--tw-border-opacity, 1))}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-slate-900{--tw-border-opacity: 1;border-color:rgb(15 23 42 / var(--tw-border-opacity, 1))}.border-stone-200{--tw-border-opacity: 1;border-color:rgb(231 229 228 / var(--tw-border-opacity, 1))}.border-stone-300{--tw-border-opacity: 1;border-color:rgb(214 211 209 / var(--tw-border-opacity, 1))}.border-teal-200{--tw-border-opacity: 1;border-color:rgb(153 246 228 / var(--tw-border-opacity, 1))}.border-teal-200\\/80{border-color:#99f6e4cc}.border-teal-300{--tw-border-opacity: 1;border-color:rgb(94 234 212 / var(--tw-border-opacity, 1))}.border-teal-400{--tw-border-opacity: 1;border-color:rgb(45 212 191 / var(--tw-border-opacity, 1))}.border-teal-400\\/40{border-color:#2dd4bf66}.border-teal-600{--tw-border-opacity: 1;border-color:rgb(13 148 136 / var(--tw-border-opacity, 1))}.border-teal-700{--tw-border-opacity: 1;border-color:rgb(15 118 110 / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.border-violet-200{--tw-border-opacity: 1;border-color:rgb(221 214 254 / var(--tw-border-opacity, 1))}.border-violet-300{--tw-border-opacity: 1;border-color:rgb(196 181 253 / var(--tw-border-opacity, 1))}.border-l-slate-300{--tw-border-opacity: 1;border-left-color:rgb(203 213 225 / var(--tw-border-opacity, 1))}.border-l-teal-700{--tw-border-opacity: 1;border-left-color:rgb(15 118 110 / var(--tw-border-opacity, 1))}.bg-\\[\\#faf8f5\\]\\/85{background-color:#faf8f5d9}.bg-\\[\\#faf8f5\\]\\/95{background-color:#faf8f5f2}.bg-amber-100{--tw-bg-opacity: 1;background-color:rgb(254 243 199 / var(--tw-bg-opacity, 1))}.bg-amber-400{--tw-bg-opacity: 1;background-color:rgb(251 191 36 / var(--tw-bg-opacity, 1))}.bg-amber-50{--tw-bg-opacity: 1;background-color:rgb(255 251 235 / var(--tw-bg-opacity, 1))}.bg-amber-50\\/70{background-color:#fffbebb3}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/15{background-color:#f59e0b26}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-amber-700{--tw-bg-opacity: 1;background-color:rgb(180 83 9 / var(--tw-bg-opacity, 1))}.bg-black{--tw-bg-opacity: 1;background-color:rgb(0 0 0 / var(--tw-bg-opacity, 1))}.bg-cyan-50{--tw-bg-opacity: 1;background-color:rgb(236 254 255 / var(--tw-bg-opacity, 1))}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-50{--tw-bg-opacity: 1;background-color:rgb(236 253 245 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/15{background-color:#10b98126}.bg-emerald-600{--tw-bg-opacity: 1;background-color:rgb(5 150 105 / var(--tw-bg-opacity, 1))}.bg-emerald-700{--tw-bg-opacity: 1;background-color:rgb(4 120 87 / var(--tw-bg-opacity, 1))}.bg-indigo-50{--tw-bg-opacity: 1;background-color:rgb(238 242 255 / var(--tw-bg-opacity, 1))}.bg-indigo-50\\/70{background-color:#eef2ffb3}.bg-indigo-800{--tw-bg-opacity: 1;background-color:rgb(55 48 163 / var(--tw-bg-opacity, 1))}.bg-neutral-900{--tw-bg-opacity: 1;background-color:rgb(23 23 23 / var(--tw-bg-opacity, 1))}.bg-orange-50{--tw-bg-opacity: 1;background-color:rgb(255 247 237 / var(--tw-bg-opacity, 1))}.bg-rose-400{--tw-bg-opacity: 1;background-color:rgb(251 113 133 / var(--tw-bg-opacity, 1))}.bg-rose-50{--tw-bg-opacity: 1;background-color:rgb(255 241 242 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/15{background-color:#f43f5e26}.bg-rose-700{--tw-bg-opacity: 1;background-color:rgb(190 18 60 / var(--tw-bg-opacity, 1))}.bg-sky-50{--tw-bg-opacity: 1;background-color:rgb(240 249 255 / var(--tw-bg-opacity, 1))}.bg-slate-100{--tw-bg-opacity: 1;background-color:rgb(241 245 249 / var(--tw-bg-opacity, 1))}.bg-slate-200{--tw-bg-opacity: 1;background-color:rgb(226 232 240 / var(--tw-bg-opacity, 1))}.bg-slate-200\\/80{background-color:#e2e8f0cc}.bg-slate-300{--tw-bg-opacity: 1;background-color:rgb(203 213 225 / var(--tw-bg-opacity, 1))}.bg-slate-400\\/80{background-color:#94a3b8cc}.bg-slate-50{--tw-bg-opacity: 1;background-color:rgb(248 250 252 / var(--tw-bg-opacity, 1))}.bg-slate-50\\/70{background-color:#f8fafcb3}.bg-slate-50\\/95{background-color:#f8fafcf2}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-900\\/50{background-color:#0f172a80}.bg-slate-900\\/70{background-color:#0f172ab3}.bg-slate-900\\/80{background-color:#0f172acc}.bg-slate-900\\/90{background-color:#0f172ae6}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-slate-950\\/60{background-color:#02061799}.bg-stone-50{--tw-bg-opacity: 1;background-color:rgb(250 250 249 / var(--tw-bg-opacity, 1))}.bg-teal-50{--tw-bg-opacity: 1;background-color:rgb(240 253 250 / var(--tw-bg-opacity, 1))}.bg-teal-50\\/60{background-color:#f0fdfa99}.bg-teal-50\\/80{background-color:#f0fdfacc}.bg-teal-50\\/95{background-color:#f0fdfaf2}.bg-teal-500{--tw-bg-opacity: 1;background-color:rgb(20 184 166 / var(--tw-bg-opacity, 1))}.bg-teal-500\\/20{background-color:#14b8a633}.bg-teal-500\\/25{background-color:#14b8a640}.bg-teal-600{--tw-bg-opacity: 1;background-color:rgb(13 148 136 / var(--tw-bg-opacity, 1))}.bg-teal-700{--tw-bg-opacity: 1;background-color:rgb(15 118 110 / var(--tw-bg-opacity, 1))}.bg-transparent{background-color:transparent}.bg-violet-50{--tw-bg-opacity: 1;background-color:rgb(245 243 255 / var(--tw-bg-opacity, 1))}.bg-white{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.bg-white\\/90{background-color:#ffffffe6}.bg-white\\/95{background-color:#fffffff2}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.bg-gradient-to-t{background-image:linear-gradient(to top,var(--tw-gradient-stops))}.from-slate-50{--tw-gradient-from: #f8fafc var(--tw-gradient-from-position);--tw-gradient-to: rgb(248 250 252 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.from-slate-900{--tw-gradient-from: #0f172a var(--tw-gradient-from-position);--tw-gradient-to: rgb(15 23 42 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-slate-50\\/85{--tw-gradient-to: rgb(248 250 252 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), rgb(248 250 252 / .85) var(--tw-gradient-via-position), var(--tw-gradient-to)}.via-slate-900{--tw-gradient-to: rgb(15 23 42 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), #0f172a var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-slate-50\\/60{--tw-gradient-to: rgb(248 250 252 / .6) var(--tw-gradient-to-position)}.to-teal-950{--tw-gradient-to: #042f2e var(--tw-gradient-to-position)}.object-contain{-o-object-fit:contain;object-fit:contain}.object-cover{-o-object-fit:cover;object-fit:cover}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-5{padding-left:1.25rem;padding-right:1.25rem}.px-6{padding-left:1.5rem;padding-right:1.5rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-12{padding-top:3rem;padding-bottom:3rem}.py-14{padding-top:3.5rem;padding-bottom:3.5rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.py-4{padding-top:1rem;padding-bottom:1rem}.py-8{padding-top:2rem;padding-bottom:2rem}.pb-1{padding-bottom:.25rem}.pb-12{padding-bottom:3rem}.pb-14{padding-bottom:3.5rem}.pb-2{padding-bottom:.5rem}.pb-3{padding-bottom:.75rem}.pb-4{padding-bottom:1rem}.pl-2{padding-left:.5rem}.pl-3{padding-left:.75rem}.pl-4{padding-left:1rem}.pl-5{padding-left:1.25rem}.pr-3{padding-right:.75rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:JetBrains Mono,ui-monospace,SFMono-Regular,Menlo,monospace}.text-2xl{font-size:1.5rem;line-height:2rem}.text-3xl{font-size:1.875rem;line-height:2.25rem}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.italic{font-style:italic}.leading-\\[1\\.12\\]{line-height:1.12}.leading-loose{line-height:2}.leading-relaxed{line-height:1.625}.leading-snug{line-height:1.375}.leading-tight{line-height:1.25}.tracking-tight{letter-spacing:-.025em}.tracking-wide{letter-spacing:.025em}.tracking-wider{letter-spacing:.05em}.tracking-widest{letter-spacing:.1em}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-amber-500{--tw-text-opacity: 1;color:rgb(245 158 11 / var(--tw-text-opacity, 1))}.text-amber-700{--tw-text-opacity: 1;color:rgb(180 83 9 / var(--tw-text-opacity, 1))}.text-amber-800{--tw-text-opacity: 1;color:rgb(146 64 14 / var(--tw-text-opacity, 1))}.text-amber-900{--tw-text-opacity: 1;color:rgb(120 53 15 / var(--tw-text-opacity, 1))}.text-amber-950{--tw-text-opacity: 1;color:rgb(69 26 3 / var(--tw-text-opacity, 1))}.text-cyan-800{--tw-text-opacity: 1;color:rgb(21 94 117 / var(--tw-text-opacity, 1))}.text-cyan-900{--tw-text-opacity: 1;color:rgb(22 78 99 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-emerald-500{--tw-text-opacity: 1;color:rgb(16 185 129 / var(--tw-text-opacity, 1))}.text-emerald-700{--tw-text-opacity: 1;color:rgb(4 120 87 / var(--tw-text-opacity, 1))}.text-emerald-800{--tw-text-opacity: 1;color:rgb(6 95 70 / var(--tw-text-opacity, 1))}.text-emerald-900{--tw-text-opacity: 1;color:rgb(6 78 59 / var(--tw-text-opacity, 1))}.text-indigo-700{--tw-text-opacity: 1;color:rgb(67 56 202 / var(--tw-text-opacity, 1))}.text-indigo-800{--tw-text-opacity: 1;color:rgb(55 48 163 / var(--tw-text-opacity, 1))}.text-indigo-900{--tw-text-opacity: 1;color:rgb(49 46 129 / var(--tw-text-opacity, 1))}.text-orange-800{--tw-text-opacity: 1;color:rgb(154 52 18 / var(--tw-text-opacity, 1))}.text-rose-600{--tw-text-opacity: 1;color:rgb(225 29 72 / var(--tw-text-opacity, 1))}.text-rose-700{--tw-text-opacity: 1;color:rgb(190 18 60 / var(--tw-text-opacity, 1))}.text-rose-800{--tw-text-opacity: 1;color:rgb(159 18 57 / var(--tw-text-opacity, 1))}.text-rose-900{--tw-text-opacity: 1;color:rgb(136 19 55 / var(--tw-text-opacity, 1))}.text-sky-800{--tw-text-opacity: 1;color:rgb(7 89 133 / var(--tw-text-opacity, 1))}.text-sky-900{--tw-text-opacity: 1;color:rgb(12 74 110 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-200{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-slate-600{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.text-slate-700{--tw-text-opacity: 1;color:rgb(51 65 85 / var(--tw-text-opacity, 1))}.text-slate-800{--tw-text-opacity: 1;color:rgb(30 41 59 / var(--tw-text-opacity, 1))}.text-slate-900{--tw-text-opacity: 1;color:rgb(15 23 42 / var(--tw-text-opacity, 1))}.text-slate-950{--tw-text-opacity: 1;color:rgb(2 6 23 / var(--tw-text-opacity, 1))}.text-stone-500{--tw-text-opacity: 1;color:rgb(120 113 108 / var(--tw-text-opacity, 1))}.text-stone-600{--tw-text-opacity: 1;color:rgb(87 83 78 / var(--tw-text-opacity, 1))}.text-stone-700{--tw-text-opacity: 1;color:rgb(68 64 60 / var(--tw-text-opacity, 1))}.text-teal-100{--tw-text-opacity: 1;color:rgb(204 251 241 / var(--tw-text-opacity, 1))}.text-teal-200{--tw-text-opacity: 1;color:rgb(153 246 228 / var(--tw-text-opacity, 1))}.text-teal-300{--tw-text-opacity: 1;color:rgb(94 234 212 / var(--tw-text-opacity, 1))}.text-teal-400{--tw-text-opacity: 1;color:rgb(45 212 191 / var(--tw-text-opacity, 1))}.text-teal-700{--tw-text-opacity: 1;color:rgb(15 118 110 / var(--tw-text-opacity, 1))}.text-teal-800{--tw-text-opacity: 1;color:rgb(17 94 89 / var(--tw-text-opacity, 1))}.text-teal-900{--tw-text-opacity: 1;color:rgb(19 78 74 / var(--tw-text-opacity, 1))}.text-teal-950{--tw-text-opacity: 1;color:rgb(4 47 46 / var(--tw-text-opacity, 1))}.text-violet-800{--tw-text-opacity: 1;color:rgb(91 33 182 / var(--tw-text-opacity, 1))}.text-violet-900{--tw-text-opacity: 1;color:rgb(76 29 149 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.decoration-amber-500\\/50{text-decoration-color:#f59e0b80}.decoration-teal-600{text-decoration-color:#0d9488}.decoration-teal-600\\/50{text-decoration-color:#0d948880}.decoration-dotted{text-decoration-style:dotted}.underline-offset-2{text-underline-offset:2px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.accent-teal-700{accent-color:#0f766e}.opacity-0{opacity:0}.opacity-20{opacity:.2}.opacity-50{opacity:.5}.opacity-90{opacity:.9}.opacity-\\[0\\.35\\]{opacity:.35}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_0_8px_rgba\\(0\\,0\\,0\\,0\\.6\\)\\]{--tw-shadow: 0 0 8px rgba(0,0,0,.6);--tw-shadow-colored: 0 0 8px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.ring-1{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-teal-700\\/20{--tw-ring-color: rgb(15 118 110 / .2)}.ring-teal-700\\/25{--tw-ring-color: rgb(15 118 110 / .25)}.ring-white\\/40{--tw-ring-color: rgb(255 255 255 / .4)}.blur{--tw-blur: blur(8px);filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.contrast-125{--tw-contrast: contrast(1.25);filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur-md{--tw-backdrop-blur: blur(12px);-webkit-backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.backdrop-blur-sm{--tw-backdrop-blur: blur(4px);-webkit-backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.backdrop-filter{-webkit-backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-300{transition-duration:.3s}:host{display:block;width:100%;height:100%;font-family:Inter,ui-sans-serif,system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;color-scheme:light dark;overscroll-behavior:contain}.story-scroll{overscroll-behavior:contain}.story-scroll::-webkit-scrollbar{width:5px;height:5px}.story-scroll::-webkit-scrollbar-track{background:transparent}.story-scroll::-webkit-scrollbar-thumb{background:#a8a29e59;border-radius:9999px}.story-scroll::-webkit-scrollbar-thumb:hover{background:#d9770699}.story-scale-115 .text-xs{font-size:.8625rem!important;line-height:1.35!important}.story-scale-115 .text-sm{font-size:1.00625rem!important;line-height:1.55!important}.story-scale-115 .text-base{font-size:1.15rem!important;line-height:1.6!important}.story-scale-115 .text-lg{font-size:1.29375rem!important;line-height:1.45!important}.story-scale-115 .text-xl{font-size:1.4375rem!important}.story-scale-115 .text-2xl{font-size:1.725rem!important}.story-scale-130 .text-xs{font-size:.975rem!important;line-height:1.4!important}.story-scale-130 .text-sm{font-size:1.1375rem!important;line-height:1.6!important}.story-scale-130 .text-base{font-size:1.3rem!important;line-height:1.65!important}.story-scale-130 .text-lg{font-size:1.4625rem!important;line-height:1.5!important}.story-scale-130 .text-xl{font-size:1.625rem!important}.story-scale-130 .text-2xl{font-size:1.95rem!important}.story-accent-indigo .bg-teal-700,.story-accent-indigo .bg-teal-600{background-color:#3730a3!important}.story-accent-indigo .text-teal-700,.story-accent-indigo .text-teal-800,.story-accent-indigo .text-teal-900{color:#312e81!important}.story-accent-indigo .border-teal-700,.story-accent-indigo .border-teal-600,.story-accent-indigo .border-l-teal-700{border-color:#3730a3!important}.story-accent-indigo .bg-teal-50{background-color:#eef2ff!important}.story-accent-amber .bg-teal-700,.story-accent-amber .bg-teal-600{background-color:#b45309!important}.story-accent-amber .text-teal-700,.story-accent-amber .text-teal-800,.story-accent-amber .text-teal-900{color:#92400e!important}.story-accent-amber .border-teal-700,.story-accent-amber .border-teal-600,.story-accent-amber .border-l-teal-700{border-color:#b45309!important}.story-accent-amber .bg-teal-50{background-color:#fffbeb!important}.story-accent-emerald .bg-teal-700,.story-accent-emerald .bg-teal-600{background-color:#047857!important}.story-accent-emerald .text-teal-700,.story-accent-emerald .text-teal-800,.story-accent-emerald .text-teal-900{color:#065f46!important}.story-accent-emerald .border-teal-700,.story-accent-emerald .border-teal-600,.story-accent-emerald .border-l-teal-700{border-color:#047857!important}.story-accent-emerald .bg-teal-50{background-color:#ecfdf5!important}.story-accent-rose .bg-teal-700,.story-accent-rose .bg-teal-600{background-color:#be123c!important}.story-accent-rose .text-teal-700,.story-accent-rose .text-teal-800,.story-accent-rose .text-teal-900{color:#9f1239!important}.story-accent-rose .border-teal-700,.story-accent-rose .border-teal-600,.story-accent-rose .border-l-teal-700{border-color:#be123c!important}.story-accent-rose .bg-teal-50{background-color:#fff1f2!important}.story-font-inter{font-family:Inter,ui-sans-serif,system-ui,-apple-system,sans-serif}.story-font-editorial{font-family:Plus Jakarta Sans,Avenir Next,ui-sans-serif,system-ui,sans-serif}.story-font-humanist{font-family:"Source Sans 3",Gill Sans,Trebuchet MS,ui-sans-serif,sans-serif}.story-font-geometric{font-family:DM Sans,Avenir,Century Gothic,ui-sans-serif,sans-serif}.story-font-accessible{font-family:Atkinson Hyperlegible,Verdana,ui-sans-serif,system-ui,sans-serif;letter-spacing:.01em}.hover\\:border-slate-400:hover{--tw-border-opacity: 1;border-color:rgb(148 163 184 / var(--tw-border-opacity, 1))}.hover\\:border-teal-300:hover{--tw-border-opacity: 1;border-color:rgb(94 234 212 / var(--tw-border-opacity, 1))}.hover\\:border-teal-600:hover{--tw-border-opacity: 1;border-color:rgb(13 148 136 / var(--tw-border-opacity, 1))}.hover\\:border-teal-700:hover{--tw-border-opacity: 1;border-color:rgb(15 118 110 / var(--tw-border-opacity, 1))}.hover\\:border-l-slate-500:hover{--tw-border-opacity: 1;border-left-color:rgb(100 116 139 / var(--tw-border-opacity, 1))}.hover\\:bg-amber-100:hover{--tw-bg-opacity: 1;background-color:rgb(254 243 199 / var(--tw-bg-opacity, 1))}.hover\\:bg-amber-400:hover{--tw-bg-opacity: 1;background-color:rgb(251 191 36 / var(--tw-bg-opacity, 1))}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-amber-500\\/15:hover{background-color:#f59e0b26}.hover\\:bg-emerald-700:hover{--tw-bg-opacity: 1;background-color:rgb(4 120 87 / var(--tw-bg-opacity, 1))}.hover\\:bg-indigo-100\\/70:hover{background-color:#e0e7ffb3}.hover\\:bg-slate-100:hover{--tw-bg-opacity: 1;background-color:rgb(241 245 249 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-200:hover{--tw-bg-opacity: 1;background-color:rgb(226 232 240 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-50:hover{--tw-bg-opacity: 1;background-color:rgb(248 250 252 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800:hover{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.hover\\:bg-stone-200:hover{--tw-bg-opacity: 1;background-color:rgb(231 229 228 / var(--tw-bg-opacity, 1))}.hover\\:bg-teal-100:hover{--tw-bg-opacity: 1;background-color:rgb(204 251 241 / var(--tw-bg-opacity, 1))}.hover\\:bg-teal-400:hover{--tw-bg-opacity: 1;background-color:rgb(45 212 191 / var(--tw-bg-opacity, 1))}.hover\\:bg-teal-50:hover{--tw-bg-opacity: 1;background-color:rgb(240 253 250 / var(--tw-bg-opacity, 1))}.hover\\:bg-teal-50\\/40:hover{background-color:#f0fdfa66}.hover\\:bg-teal-500:hover{--tw-bg-opacity: 1;background-color:rgb(20 184 166 / var(--tw-bg-opacity, 1))}.hover\\:bg-teal-500\\/15:hover{background-color:#14b8a626}.hover\\:bg-teal-700:hover{--tw-bg-opacity: 1;background-color:rgb(15 118 110 / var(--tw-bg-opacity, 1))}.hover\\:bg-teal-800:hover{--tw-bg-opacity: 1;background-color:rgb(17 94 89 / var(--tw-bg-opacity, 1))}.hover\\:bg-white:hover{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.hover\\:text-amber-600:hover{--tw-text-opacity: 1;color:rgb(217 119 6 / var(--tw-text-opacity, 1))}.hover\\:text-rose-500:hover{--tw-text-opacity: 1;color:rgb(244 63 94 / var(--tw-text-opacity, 1))}.hover\\:text-rose-600:hover{--tw-text-opacity: 1;color:rgb(225 29 72 / var(--tw-text-opacity, 1))}.hover\\:text-rose-700:hover{--tw-text-opacity: 1;color:rgb(190 18 60 / var(--tw-text-opacity, 1))}.hover\\:text-slate-950:hover{--tw-text-opacity: 1;color:rgb(2 6 23 / var(--tw-text-opacity, 1))}.hover\\:text-teal-800:hover{--tw-text-opacity: 1;color:rgb(17 94 89 / var(--tw-text-opacity, 1))}.hover\\:text-teal-900:hover{--tw-text-opacity: 1;color:rgb(19 78 74 / var(--tw-text-opacity, 1))}.hover\\:text-teal-950:hover{--tw-text-opacity: 1;color:rgb(4 47 46 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-amber-400:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(251 191 36 / var(--tw-ring-opacity, 1))}.focus\\:ring-amber-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(245 158 11 / var(--tw-ring-opacity, 1))}.focus\\:ring-teal-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(20 184 166 / var(--tw-ring-opacity, 1))}.focus\\:ring-teal-600:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(13 148 136 / var(--tw-ring-opacity, 1))}.focus\\:ring-teal-700:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(15 118 110 / var(--tw-ring-opacity, 1))}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-inset:focus-visible{--tw-ring-inset: inset}.focus-visible\\:ring-teal-300:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: rgb(94 234 212 / var(--tw-ring-opacity, 1))}.focus-visible\\:ring-teal-400:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: rgb(45 212 191 / var(--tw-ring-opacity, 1))}.focus-visible\\:ring-teal-600:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: rgb(13 148 136 / var(--tw-ring-opacity, 1))}.focus-visible\\:ring-teal-700:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: rgb(15 118 110 / var(--tw-ring-opacity, 1))}.focus-visible\\:ring-offset-1:focus-visible{--tw-ring-offset-width: 1px}.active\\:cursor-grabbing:active{cursor:grabbing}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:bg-slate-200:disabled{--tw-bg-opacity: 1;background-color:rgb(226 232 240 / var(--tw-bg-opacity, 1))}.disabled\\:text-slate-400:disabled{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.disabled\\:opacity-30:disabled{opacity:.3}.disabled\\:opacity-40:disabled{opacity:.4}.disabled\\:opacity-50:disabled{opacity:.5}.group:hover .group-hover\\:bg-teal-700{--tw-bg-opacity: 1;background-color:rgb(15 118 110 / var(--tw-bg-opacity, 1))}.group:hover .group-hover\\:text-teal-800{--tw-text-opacity: 1;color:rgb(17 94 89 / var(--tw-text-opacity, 1))}.dark\\:divide-slate-800:is(.dark *)>:not([hidden])~:not([hidden]){--tw-divide-opacity: 1;border-color:rgb(30 41 59 / var(--tw-divide-opacity, 1))}.dark\\:border-neutral-700:is(.dark *){--tw-border-opacity: 1;border-color:rgb(64 64 64 / var(--tw-border-opacity, 1))}.dark\\:border-neutral-800:is(.dark *){--tw-border-opacity: 1;border-color:rgb(38 38 38 / var(--tw-border-opacity, 1))}.dark\\:border-rose-800:is(.dark *){--tw-border-opacity: 1;border-color:rgb(159 18 57 / var(--tw-border-opacity, 1))}.dark\\:border-slate-700:is(.dark *){--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.dark\\:border-slate-800:is(.dark *){--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.dark\\:bg-\\[\\#111113\\]\\/85:is(.dark *){background-color:#111113d9}.dark\\:bg-\\[\\#111113\\]\\/95:is(.dark *){background-color:#111113f2}.dark\\:bg-amber-900\\/40:is(.dark *){background-color:#78350f66}.dark\\:bg-neutral-950:is(.dark *){--tw-bg-opacity: 1;background-color:rgb(10 10 10 / var(--tw-bg-opacity, 1))}.dark\\:bg-rose-950\\/40:is(.dark *){background-color:#4c051966}.dark\\:bg-slate-800:is(.dark *){--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.dark\\:bg-slate-900:is(.dark *){--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.dark\\:bg-slate-950:is(.dark *){--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.dark\\:text-amber-300:is(.dark *){--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.dark\\:text-amber-400:is(.dark *){--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.dark\\:text-rose-200:is(.dark *){--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.dark\\:text-slate-100:is(.dark *){--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.dark\\:text-slate-200:is(.dark *){--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.dark\\:text-slate-300:is(.dark *){--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.dark\\:text-slate-400:is(.dark *){--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.dark\\:text-stone-200:is(.dark *){--tw-text-opacity: 1;color:rgb(231 229 228 / var(--tw-text-opacity, 1))}.dark\\:text-stone-400:is(.dark *){--tw-text-opacity: 1;color:rgb(168 162 158 / var(--tw-text-opacity, 1))}.dark\\:hover\\:bg-neutral-800:hover:is(.dark *){--tw-bg-opacity: 1;background-color:rgb(38 38 38 / var(--tw-bg-opacity, 1))}.dark\\:hover\\:bg-slate-800:hover:is(.dark *){--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}@media(min-width:640px){.sm\\:col-span-1{grid-column:span 1 / span 1}.sm\\:col-span-2{grid-column:span 2 / span 2}.sm\\:col-span-3{grid-column:span 3 / span 3}.sm\\:col-span-4{grid-column:span 4 / span 4}.sm\\:col-span-5{grid-column:span 5 / span 5}.sm\\:col-span-8{grid-column:span 8 / span 8}.sm\\:inline{display:inline}.sm\\:inline-flex{display:inline-flex}.sm\\:max-w-\\[240px\\]{max-width:240px}.sm\\:max-w-sm{max-width:24rem}.sm\\:grid-cols-12{grid-template-columns:repeat(12,minmax(0,1fr))}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:gap-1\\.5{gap:.375rem}.sm\\:gap-3{gap:.75rem}.sm\\:p-10{padding:2.5rem}.sm\\:p-2{padding:.5rem}.sm\\:p-4{padding:1rem}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:p-8{padding:2rem}.sm\\:px-2{padding-left:.5rem;padding-right:.5rem}.sm\\:px-4{padding-left:1rem;padding-right:1rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:py-20{padding-top:5rem;padding-bottom:5rem}.sm\\:text-2xl{font-size:1.5rem;line-height:2rem}.sm\\:text-3xl{font-size:1.875rem;line-height:2.25rem}.sm\\:text-5xl{font-size:3rem;line-height:1}.sm\\:text-base{font-size:1rem;line-height:1.5rem}.sm\\:text-lg{font-size:1.125rem;line-height:1.75rem}.sm\\:text-sm{font-size:.875rem;line-height:1.25rem}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(min-width:1024px){.lg\\:absolute{position:absolute}.lg\\:sticky{position:sticky}.lg\\:inset-y-0{top:0;bottom:0}.lg\\:bottom-4{bottom:1rem}.lg\\:left-0{left:0}.lg\\:left-4{left:1rem}.lg\\:right-auto{right:auto}.lg\\:top-20{top:5rem}.lg\\:order-1{order:1}.lg\\:order-2{order:2}.lg\\:col-span-12{grid-column:span 12 / span 12}.lg\\:col-span-3{grid-column:span 3 / span 3}.lg\\:col-span-4{grid-column:span 4 / span 4}.lg\\:col-span-5{grid-column:span 5 / span 5}.lg\\:col-span-7{grid-column:span 7 / span 7}.lg\\:col-span-8{grid-column:span 8 / span 8}.lg\\:col-span-9{grid-column:span 9 / span 9}.lg\\:block{display:block}.lg\\:inline{display:inline}.lg\\:flex{display:flex}.lg\\:inline-flex{display:inline-flex}.lg\\:h-\\[52\\%\\]{height:52%}.lg\\:h-full{height:100%}.lg\\:w-\\[390px\\]{width:390px}.lg\\:w-\\[440px\\]{width:440px}.lg\\:w-full{width:100%}.lg\\:grid-cols-12{grid-template-columns:repeat(12,minmax(0,1fr))}.lg\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.lg\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.lg\\:flex-row{flex-direction:row}.lg\\:items-center{align-items:center}.lg\\:space-y-\\[26vh\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(26vh * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(26vh * var(--tw-space-y-reverse))}.lg\\:space-y-\\[28vh\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(28vh * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(28vh * var(--tw-space-y-reverse))}.lg\\:rounded-lg{border-radius:.5rem}.lg\\:border-2{border-width:2px}.lg\\:border-l{border-left-width:1px}.lg\\:border-r{border-right-width:1px}.lg\\:border-t-0{border-top-width:0px}.lg\\:bg-transparent{background-color:transparent}.lg\\:bg-gradient-to-r{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.lg\\:from-slate-900\\/20{--tw-gradient-from: rgb(15 23 42 / .2) var(--tw-gradient-from-position);--tw-gradient-to: rgb(15 23 42 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.lg\\:via-slate-900\\/10{--tw-gradient-to: rgb(15 23 42 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), rgb(15 23 42 / .1) var(--tw-gradient-via-position), var(--tw-gradient-to)}.lg\\:to-transparent{--tw-gradient-to: transparent var(--tw-gradient-to-position)}.lg\\:py-10{padding-top:2.5rem;padding-bottom:2.5rem}.lg\\:py-8{padding-top:2rem;padding-bottom:2rem}.lg\\:pb-\\[36vh\\]{padding-bottom:36vh}.lg\\:pl-\\[440px\\]{padding-left:440px}}@media(min-width:1280px){.xl\\:flex{display:flex}.xl\\:w-\\[430px\\]{width:430px}.xl\\:w-\\[480px\\]{width:480px}.xl\\:pl-\\[480px\\]{padding-left:480px}}';
let Ne = null;
function sa(e) {
  if (typeof CSSStyleSheet < "u" && "adoptedStyleSheets" in e && typeof e.adoptedStyleSheets < "u")
    Ne || (Ne = new CSSStyleSheet(), Ne.replaceSync(dt)), e.adoptedStyleSheets = [Ne];
  else {
    const t = document.createElement("style");
    t.textContent = dt, e.appendChild(t);
  }
}
class Fe extends HTMLElement {
  static get observedAttributes() {
    return ["src", "theme", "layout", "mode", "initial-beat", "enable-authoring"];
  }
  constructor() {
    super(), this._shadow = this.attachShadow({ mode: "open" }), this._mountPoint = null, this._root = null, this._props = {
      src: "",
      storyData: null,
      theme: "auto",
      layout: "split-left",
      mode: "guided",
      initialBeat: "",
      enableAuthoring: !1
    };
  }
  connectedCallback() {
    this._mountPoint || (sa(this._shadow), this._mountPoint = document.createElement("div"), this._mountPoint.style.width = "100%", this._mountPoint.style.height = "100%", this._mountPoint.style.display = "block", this._shadow.appendChild(this._mountPoint)), this._syncFromAttributes(), this._root || (this._root = qt(this._mountPoint)), this._render();
  }
  disconnectedCallback() {
    queueMicrotask(() => {
      !this.isConnected && this._root && (this._root.unmount(), this._root = null);
    });
  }
  attributeChangedCallback(t, i, s) {
    i !== s && (this._syncAttrToProp(t, s), this._render());
  }
  _syncFromAttributes() {
    for (const t of Fe.observedAttributes)
      this.hasAttribute(t) && this._syncAttrToProp(t, this.getAttribute(t));
  }
  _syncAttrToProp(t, i) {
    switch (t) {
      case "src":
        this._props.src = i || "";
        break;
      case "theme":
        this._props.theme = i || "auto";
        break;
      case "layout":
        this._props.layout = i || "split-left";
        break;
      case "mode":
        this._props.mode = i || "guided";
        break;
      case "initial-beat":
        this._props.initialBeat = i || "";
        break;
      case "enable-authoring":
        this._props.enableAuthoring = i === "true" || i === "";
        break;
    }
  }
  get src() {
    return this._props.src;
  }
  set src(t) {
    this._props.src = t || "", t ? this.setAttribute("src", t) : this.removeAttribute("src"), this._render();
  }
  get storyData() {
    return this._props.storyData;
  }
  set storyData(t) {
    this._props.storyData = t || null, this._render();
  }
  get theme() {
    return this._props.theme;
  }
  set theme(t) {
    this._props.theme = t || "auto", this.setAttribute("theme", this._props.theme), this._render();
  }
  get layout() {
    return this._props.layout;
  }
  set layout(t) {
    this._props.layout = t || "split-left", this.setAttribute("layout", this._props.layout), this._render();
  }
  get mode() {
    return this._props.mode;
  }
  set mode(t) {
    this._props.mode = t || "guided", this.setAttribute("mode", this._props.mode), this._render();
  }
  get initialBeat() {
    return this._props.initialBeat;
  }
  set initialBeat(t) {
    this._props.initialBeat = t || "", t ? this.setAttribute("initial-beat", t) : this.removeAttribute("initial-beat"), this._render();
  }
  _emit(t, i) {
    this.dispatchEvent(
      new CustomEvent(t, {
        detail: i,
        bubbles: !0,
        composed: !0
      })
    );
  }
  _render() {
    this._root && this._root.render(
      Z.createElement(na, {
        src: this._props.src,
        storyData: this._props.storyData,
        theme: this._props.theme,
        layout: this._props.layout,
        mode: this._props.mode,
        initialBeat: this._props.initialBeat,
        enableAuthoring: this._props.enableAuthoring,
        onStoryLoaded: (t) => this._emit("story-loaded", t),
        onBeatChange: (t) => this._emit("beat-change", t),
        onModeChange: (t) => this._emit("mode-change", t),
        onViewStateCaptured: (t) => this._emit("viewstate-captured", t),
        onStoryError: (t) => this._emit("story-error", t)
      })
    );
  }
}
function la(e = "micropasts-story-viewer") {
  typeof customElements < "u" && !customElements.get(e) && customElements.define(e, Fe);
}
la();
export {
  oa as AudioGuideBar,
  aa as BeatAuthorDrawer,
  ia as CitationModal,
  Ar as DEMO_STORY,
  wt as LAYOUT_MODES,
  Fe as MicroPastsStoryViewerElement,
  fa as ModeBanner,
  ke as NarrativeRail,
  ha as STORY_MODES,
  ta as StageHost,
  na as StoryViewer,
  yt as THEME_MODES,
  wa as ThemeToggle,
  ra as TimelineStrip,
  Er as Toolbar,
  ua as VIEWER_TYPES,
  Br as chronoAdapter,
  Yr as compareAdapter,
  Fr as dicomAdapter,
  Ee as flattenBeats,
  Et as getAdapter,
  _r as glbAdapter,
  ga as hasAdapter,
  Pr as iiifAdapter,
  Dr as linkedArtAdapter,
  ba as listAdapters,
  Gr as narrativeAdapter,
  rt as normalizeStoryManifest,
  ae as normalizeViewState,
  Lr as provenanceAdapter,
  te as registerAdapter,
  ma as registerPackageLoader,
  la as registerStoryViewer,
  Vr as rtiAdapter,
  se as tryLoadPackage,
  Jr as useAudioCue,
  Nr as useScrollSync,
  kr as useStoryEngine,
  xr as validateStoryManifest
};
//# sourceMappingURL=story-viewer.js.map
