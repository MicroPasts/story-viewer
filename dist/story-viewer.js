import { jsxs as p, jsx as r, Fragment as ke } from "react/jsx-runtime";
import X, { forwardRef as ut, createElement as ze, useState as z, useMemo as ce, useEffect as q, useCallback as G, useRef as L } from "react";
import { createRoot as pt } from "react-dom/client";
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wt = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), ht = (...e) => e.filter((t, a, i) => !!t && t.trim() !== "" && i.indexOf(t) === a).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Jt = {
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
const Xt = ut(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: a = 2,
    absoluteStrokeWidth: i,
    className: s = "",
    children: c,
    iconNode: d,
    ...o
  }, n) => ze(
    "svg",
    {
      ref: n,
      ...Jt,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: i ? Number(a) * 24 / Number(t) : a,
      className: ht("lucide", s),
      ...o
    },
    [
      ...d.map(([l, m]) => ze(l, m)),
      ...Array.isArray(c) ? c : [c]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const R = (e, t) => {
  const a = ut(
    ({ className: i, ...s }, c) => ze(Xt, {
      ref: c,
      iconNode: t,
      className: ht(`lucide-${Wt(e)}`, i),
      ...s
    })
  );
  return a.displayName = `${e}`, a;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qt = R("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zt = R("BookOpen", [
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
const er = R("Camera", [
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
const Be = R("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $e = R("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tr = R("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rr = R("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Re = R("ChevronUp", [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ar = R("CircleAlert", [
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
const or = R("CircleHelp", [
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
const Ze = R("Clock", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mt = R("Compass", [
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
const gt = R("Copy", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const et = R("Crosshair", [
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
const ir = R("Download", [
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
const qe = R("ExternalLink", [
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
const nr = R("FastForward", [
  ["polygon", { points: "13 19 22 12 13 5 13 19", key: "587y9g" }],
  ["polygon", { points: "2 19 11 12 2 5 2 19", key: "3pweh0" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sr = R("Globe", [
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
const lr = R("Headphones", [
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
const cr = R("Image", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dr = R("Link2", [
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
const ur = R("List", [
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
const pr = R("Map", [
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
const hr = R("Maximize2", [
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
const bt = R("Minimize2", [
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
const mr = R("Moon", [
  ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z", key: "a7tn18" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gr = R("Package", [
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
const br = R("PanelLeftClose", [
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
const fr = R("PanelLeftOpen", [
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
const ft = R("Pause", [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wt = R("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wr = R("Presentation", [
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
const yr = R("Quote", [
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
const xr = R("RotateCcw", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vr = R("Share2", [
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
const kr = R("SlidersHorizontal", [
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
const Nr = R("Sun", [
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
const Ar = R("Type", [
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
const Er = R("Volume2", [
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
const Cr = R("VolumeX", [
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
const ge = R("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), za = [
  "iiif",
  "glb",
  "linked-art",
  "provenance",
  "chrono",
  "dicom",
  "rti",
  "narrative",
  "compare",
  "image",
  "splat"
], yt = ["folio", "split-left", "split-right", "overlay", "minimal"], xt = ["light", "dark", "auto"], Mr = ["teal", "indigo", "amber", "emerald", "rose"], Tr = ["inter", "editorial", "humanist", "geometric", "accessible"], $a = ["guided", "freeform"], Ra = [
  "--sv-accent",
  "--sv-accent-hover",
  "--sv-accent-soft",
  "--sv-accent-ink",
  "--sv-accent-contrast",
  "--sv-bg",
  "--sv-surface",
  "--sv-text",
  "--sv-text-muted",
  "--sv-border",
  "--sv-font-body",
  "--sv-font-heading",
  "--sv-font-mono",
  "--sv-radius"
];
function je(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return {};
  const t = {};
  for (const [a, i] of Object.entries(e)) {
    if (!/^--sv-[a-z0-9-]+$/i.test(a) || i == null) continue;
    const s = String(i).trim();
    !s || /[;{}<>]|url\s*\(/i.test(s) || (t[a] = s);
  }
  return t;
}
function C(e, t = "en") {
  return typeof e == "string" ? e : e && typeof e == "object" && !Array.isArray(e) ? String(e[t] ?? e.en ?? Object.values(e)[0] ?? "") : "";
}
function ja(e, t = "en", a = "en") {
  return typeof e == "string" ? t === a ? e : "" : e && typeof e == "object" && !Array.isArray(e) && typeof e[t] == "string" ? e[t] : "";
}
function Da(e, t = "en", a = "", i = ["en"]) {
  const s = Array.isArray(i) && i[0] || "en";
  if (!(Array.isArray(i) && i.length > 1 || t !== s) && (typeof e != "object" || e === null))
    return a;
  const d = e && typeof e == "object" && !Array.isArray(e) ? { ...e } : typeof e == "string" && e ? { [s]: e } : {};
  return d[t] = a, d;
}
function te(e = {}) {
  if (!e || typeof e != "object") return {};
  const t = { ...e };
  if (e.camera && typeof e.camera == "object" && (t.camera = {
    position: Array.isArray(e.camera.position) ? e.camera.position.map(Number) : void 0,
    target: Array.isArray(e.camera.target) ? e.camera.target.map(Number) : void 0,
    fov: e.camera.fov !== void 0 ? Number(e.camera.fov) : void 0
  }), Array.isArray(e.regionBox) && e.regionBox.length === 4 && (t.regionBox = e.regionBox.map((a) => Math.max(0, Math.min(1, Number(a) || 0)))), e.canvasIndex !== void 0 && (t.canvasIndex = Math.max(0, parseInt(e.canvasIndex, 10) || 0)), e.zoom !== void 0 && (t.zoom = Number(e.zoom)), Array.isArray(e.center) && e.center.length === 2 && (t.center = [Number(e.center[0]) || 0, Number(e.center[1]) || 0]), e.lightAzimuth !== void 0 && (t.lightAzimuth = Number(e.lightAzimuth)), e.lightElevation !== void 0 && (t.lightElevation = Number(e.lightElevation)), e.shaderMode !== void 0 && (t.shaderMode = String(e.shaderMode)), e.sliceIndex !== void 0 && (t.sliceIndex = Math.max(0, parseInt(e.sliceIndex, 10) || 0)), e.preset !== void 0 && (t.preset = String(e.preset)), e.mprLayout !== void 0 && (t.mprLayout = String(e.mprLayout)), e.layerOpacity !== void 0 && (t.layerOpacity = Math.max(0, Math.min(1, Number(e.layerOpacity)))), e.selectedEntityId !== void 0 && (t.selectedEntityId = String(e.selectedEntityId)), e.mmPerUnit !== void 0 && e.mmPerUnit !== null && e.mmPerUnit !== "") {
    const a = Number(e.mmPerUnit);
    Number.isFinite(a) && a > 0 && (t.mmPerUnit = a);
  }
  return e.measureUnit !== void 0 && ["mm", "cm", "in"].includes(String(e.measureUnit)) && (t.measureUnit = String(e.measureUnit)), e.paged !== void 0 && (t.paged = !!e.paged), e.badge !== void 0 && (t.badge = String(e.badge)), t;
}
function Sr(e) {
  const t = [], a = [];
  if (!e || typeof e != "object" || Array.isArray(e))
    return { valid: !1, errors: ["Story manifest must be a JSON object."], warnings: a };
  (!e.title || typeof e.title != "string" && (typeof e.title != "object" || Array.isArray(e.title))) && t.push('Manifest requires a string or localized object "title".');
  const i = Array.isArray(e.chapters) && e.chapters.length > 0, s = Array.isArray(e.beats) && e.beats.length > 0;
  !i && !s && t.push('Manifest must contain a non-empty "chapters" array (or "beats" array).'), e.theme && !xt.includes(e.theme) && a.push(`Unknown theme "${e.theme}"; defaulting to "auto".`), e.layout && !yt.includes(e.layout) && a.push(`Unknown layout "${e.layout}"; defaulting to "split-left".`);
  const c = i ? e.chapters : s ? [{ id: "ch-1", title: e.title || "Story", beats: e.beats }] : [], d = /* @__PURE__ */ new Set();
  return c.forEach((o, n) => {
    if (!o || typeof o != "object") {
      t.push(`Chapter at index ${n} must be an object.`);
      return;
    }
    if (!Array.isArray(o.beats) || o.beats.length === 0) {
      t.push(`Chapter "${o.title || o.id || n}" must contain at least one beat.`);
      return;
    }
    o.beats.forEach((l, m) => {
      if (!l || typeof l != "object") {
        t.push(`Beat at chapter ${n}, index ${m} must be an object.`);
        return;
      }
      const h = l.id || `beat-${n + 1}-${m + 1}`;
      d.has(h) && a.push(`Duplicate beat id "${h}".`), d.add(h), (!l.viewer || typeof l.viewer != "string") && t.push(`Beat "${h}" is missing a "viewer" adapter identifier.`), !l.title && !l.narrative && a.push(`Beat "${h}" has neither "title" nor "narrative".`);
    });
  }), {
    valid: t.length === 0,
    errors: t,
    warnings: a
  };
}
function tt(e) {
  const t = Sr(e);
  if (!t.valid)
    throw new Error(t.errors.join(" "));
  const i = (Array.isArray(e.chapters) && e.chapters.length > 0 ? e.chapters : [{ id: "ch-1", title: e.title || "Narrative", beats: e.beats || [] }]).map((s, c) => {
    const d = s.id || `ch-${c + 1}`, o = (s.beats || []).map((n, l) => {
      const m = n.id || `beat-${c + 1}-${l + 1}`;
      return {
        id: m,
        chapterId: d,
        chapterTitle: s.title || `Chapter ${c + 1}`,
        title: n.title || `Beat ${l + 1}`,
        narrative: n.narrative || "",
        viewer: String(n.viewer || "iiif").toLowerCase(),
        src: n.src || "",
        summarySrc: n.summarySrc || "",
        data: n.data ?? null,
        viewState: te(n.viewState || {}),
        citations: Array.isArray(n.citations) ? n.citations.filter((h) => h && (h.label || h.url)) : [],
        media: Array.isArray(n.media) ? n.media.filter((h) => h && h.src).map((h) => ({
          type: ["image", "video", "audio"].includes(h.type) ? h.type : "image",
          src: String(h.src),
          caption: h.caption || "",
          alt: h.alt || ""
        })) : [],
        audioCue: n.audioCue && typeof n.audioCue == "object" ? n.audioCue : null,
        compare: n.compare && typeof n.compare == "object" ? n.compare : null,
        hotspots: Array.isArray(n.hotspots) ? n.hotspots.filter((h) => h && h.label).map((h, b) => ({
          id: h.id || `${m}-hs-${b + 1}`,
          label: h.label,
          viewState: te(h.viewState || {})
        })) : [],
        prompt: n.prompt && typeof n.prompt == "object" && (n.prompt.question || n.prompt.focusViewState) ? {
          question: n.prompt.question || "",
          hint: n.prompt.hint || "",
          answer: n.prompt.answer || "",
          focusViewState: n.prompt.focusViewState ? te(n.prompt.focusViewState) : null
        } : null,
        coverImage: n.coverImage ? String(n.coverImage) : "",
        timelineEventId: n.timelineEventId || null,
        date: n.date ? String(n.date) : "",
        location: n.location && typeof n.location == "object" ? {
          lat: n.location.lat !== "" && n.location.lat !== void 0 ? Number(n.location.lat) : void 0,
          lng: n.location.lng !== "" && n.location.lng !== void 0 ? Number(n.location.lng) : void 0,
          place: n.location.place ? String(n.location.place) : ""
        } : null,
        caption: n.caption || "",
        sourceUrl: n.sourceUrl || n.src || "",
        durationMs: Number(n.durationMs) > 0 ? Number(n.durationMs) : 8e3
      };
    });
    return {
      id: d,
      title: s.title || `Chapter ${c + 1}`,
      description: s.description || "",
      beats: o
    };
  });
  return {
    id: e.id || "untitled-story",
    title: e.title || "Untitled Heritage Story",
    subtitle: e.subtitle || "",
    author: e.author || "",
    institution: e.institution || "",
    license: e.license || "CC-BY-4.0",
    theme: xt.includes(e.theme) ? e.theme : "auto",
    accent: Mr.includes(e.accent) ? e.accent : "teal",
    font: Tr.includes(e.font) ? e.font : "inter",
    themeVars: je(e.themeVars),
    logos: Array.isArray(e.logos) ? e.logos.filter((s) => s && s.url).map((s) => ({
      url: String(s.url),
      alt: s.alt ? String(s.alt) : "Institutional logo",
      href: s.href ? String(s.href) : ""
    })) : [],
    layout: e.layout === "shorthand" ? "folio" : yt.includes(e.layout) ? e.layout : "split-left",
    timeline: e.timeline && typeof e.timeline == "object" ? e.timeline : null,
    hero: e.hero && typeof e.hero == "object" ? e.hero : null,
    audioGuide: e.audioGuide && typeof e.audioGuide == "object" ? e.audioGuide : null,
    languages: Array.isArray(e.languages) && e.languages.length > 0 ? e.languages.map((s) => String(s).toLowerCase()) : ["en"],
    chapters: i,
    warnings: t.warnings
  };
}
function Ne(e) {
  if (!e || !Array.isArray(e.chapters)) return [];
  const t = [];
  return e.chapters.forEach((a, i) => {
    (a.beats || []).forEach((s, c) => {
      t.push({
        ...s,
        globalIndex: t.length,
        chapterIndex: i,
        beatInChapterIndex: c
      });
    });
  }), t;
}
function rt() {
  if (typeof window > "u") return null;
  const t = (window.location.hash || "").match(/beat=([^&]+)/);
  return t ? decodeURIComponent(t[1]) : null;
}
function Ir(e) {
  if (!(typeof window > "u" || !e))
    try {
      const t = `#beat=${encodeURIComponent(e)}`;
      window.location.hash !== t && window.history.replaceState(null, "", t);
    } catch {
    }
}
function Pr({
  src: e,
  storyData: t,
  initialBeat: a,
  initialMode: i = "guided",
  syncHash: s = !0,
  onStoryLoaded: c,
  onBeatChange: d,
  onModeChange: o,
  onStoryError: n
}) {
  const [l, m] = z(null), [h, b] = z(!1), [u, w] = z(null), [g, v] = z(0), [N, k] = z(i === "freeform" ? "freeform" : "guided"), [E, P] = z(!1), [y, $] = z({}), S = ce(() => Ne(l), [l]), F = S[g] || null;
  q(() => {
    let I = !1;
    async function _() {
      if (w(null), t) {
        try {
          const x = typeof t == "string" ? JSON.parse(t) : t, D = tt(x);
          if (I) return;
          m(D), c == null || c({ story: D, beatCount: Ne(D).length });
        } catch (x) {
          if (I) return;
          const D = (x == null ? void 0 : x.message) || "Failed to parse storyData.";
          w(D), n == null || n({ message: D });
        }
        return;
      }
      if (!e) {
        m(null);
        return;
      }
      b(!0);
      try {
        const x = await fetch(e);
        if (!x.ok)
          throw new Error(`HTTP ${x.status} while loading story manifest from ${e}`);
        const D = await x.json(), K = tt(D);
        if (I) return;
        m(K), c == null || c({ story: K, beatCount: Ne(K).length });
      } catch (x) {
        if (I) return;
        const D = (x == null ? void 0 : x.message) || "Failed to load story manifest.";
        w(D), n == null || n({ message: D });
      } finally {
        I || b(!1);
      }
    }
    return _(), () => {
      I = !0;
    };
  }, [e, t]), q(() => {
    var D;
    if (!S.length) return;
    const _ = (s ? rt() : null) ?? a;
    let x = 0;
    if (_ != null && _ !== "") {
      const K = S.findIndex((W) => W.id === String(_));
      if (K >= 0)
        x = K;
      else {
        const W = Number(_);
        Number.isInteger(W) && W >= 0 && W < S.length && (x = W);
      }
    }
    v(x), $(te(((D = S[x]) == null ? void 0 : D.viewState) || {}));
  }, [l, a, s]), q(() => {
    if (!s || !S.length) return;
    const I = () => {
      var D;
      const _ = rt();
      if (!_) return;
      const x = S.findIndex((K) => K.id === _);
      x >= 0 && x !== g && (v(x), $(te(((D = S[x]) == null ? void 0 : D.viewState) || {})));
    };
    return window.addEventListener("hashchange", I), () => window.removeEventListener("hashchange", I);
  }, [s, S, g]);
  const j = G(
    (I, { snapToGuided: _ = !1 } = {}) => {
      if (!S.length) return;
      let x = g;
      if (typeof I == "number")
        x = Math.max(0, Math.min(S.length - 1, I));
      else if (typeof I == "string") {
        const K = S.findIndex((W) => W.id === I);
        K >= 0 && (x = K);
      }
      const D = S[x];
      D && (v(x), $(te(D.viewState || {})), s && Ir(D.id), _ && N !== "guided" && (k("guided"), o == null || o({ mode: "guided", reason: "return-to-narrative" })), d == null || d({
        beat: D,
        index: x,
        total: S.length,
        chapterId: D.chapterId
      }));
    },
    [S, g, s, N, d, o]
  ), U = G(() => {
    g < S.length - 1 ? j(g + 1) : P(!1);
  }, [g, S.length, j]), V = G(() => {
    g > 0 && j(g - 1);
  }, [g, j]), O = G(
    (I, _ = "user") => {
      const x = I === "freeform" ? "freeform" : "guided";
      x !== N && (k(x), x === "freeform" && P(!1), o == null || o({ mode: x, reason: _ }));
    },
    [N, o]
  ), T = G(() => {
    F && ($(te(F.viewState || {})), k("guided"), o == null || o({ mode: "guided", reason: "return-to-narrative" }));
  }, [F, o]), M = G(
    (I) => {
      I && typeof I == "object" && $((_) => te({ ..._, ...I })), N === "guided" && (k("freeform"), P(!1), o == null || o({ mode: "freeform", reason: "stage-interaction" }));
    },
    [N, o]
  );
  return q(() => {
    if (!E || N !== "guided" || !F) return;
    const I = F.durationMs || 8e3, _ = setTimeout(() => {
      g < S.length - 1 ? j(g + 1) : P(!1);
    }, I);
    return () => clearTimeout(_);
  }, [E, N, F, g, S.length, j]), {
    story: l,
    beats: S,
    activeBeat: F,
    activeBeatIndex: g,
    loading: h,
    error: u,
    mode: N,
    isPlaying: E,
    liveViewState: y,
    setLiveViewState: $,
    setIsPlaying: P,
    setMode: O,
    goToBeat: j,
    nextBeat: U,
    prevBeat: V,
    returnToNarrative: T,
    handleStageInteraction: M
  };
}
function _r({
  containerRef: e,
  beatIds: t,
  activeBeatId: a,
  enabled: i = !0,
  layoutKey: s = "",
  onSelectBeat: c
}) {
  const d = L(/* @__PURE__ */ new Map()), o = L(!1), n = L(null), l = L(null), m = L(a), h = L(c);
  m.current = a, h.current = c;
  const b = G(
    (w) => (g) => {
      g ? d.current.set(w, g) : d.current.delete(w);
    },
    []
  ), u = G((w) => {
    const g = d.current.get(w);
    g && (o.current = !0, clearTimeout(n.current), g.scrollIntoView({ behavior: "smooth", block: "center" }), n.current = setTimeout(() => {
      o.current = !1;
    }, 650));
  }, []);
  return q(() => {
    if (!i || !t.length) return;
    const w = (e == null ? void 0 : e.current) || null;
    if (!w) return;
    const g = () => {
      var $, S, F;
      if (o.current) return;
      const N = w.getBoundingClientRect();
      if (!N.height) return;
      if (w.scrollTop <= 4) {
        const j = t[0];
        j && j !== m.current && (($ = h.current) == null || $.call(h, j));
        return;
      }
      if (w.scrollTop + w.clientHeight >= w.scrollHeight - 4) {
        const j = t[t.length - 1];
        j && j !== m.current && ((S = h.current) == null || S.call(h, j));
        return;
      }
      const k = N.top + N.height * 0.22, E = N.top + N.height * 0.52;
      let P = null, y = 1 / 0;
      for (const j of t) {
        const U = d.current.get(j);
        if (!U) continue;
        const V = U.getBoundingClientRect();
        if (V.bottom < N.top || V.top > N.bottom) continue;
        if (V.top <= k && V.bottom >= k) {
          P = j;
          break;
        }
        if (V.top > E) continue;
        const O = V.top + V.height / 2, T = Math.abs(O - k);
        T < y && (y = T, P = j);
      }
      P && P !== m.current && ((F = h.current) == null || F.call(h, P));
    }, v = () => {
      l.current || (l.current = requestAnimationFrame(() => {
        l.current = null, g();
      }));
    };
    return w.addEventListener("scroll", v, { passive: !0 }), () => {
      w.removeEventListener("scroll", v), l.current && (cancelAnimationFrame(l.current), l.current = null), clearTimeout(n.current);
    };
  }, [i, e, t.join("|"), s]), { registerCardRef: b, scrollToBeat: u };
}
function Fe(e = 1800) {
  const [t, a] = z(!1), i = L(null);
  q(() => () => {
    i.current && clearTimeout(i.current);
  }, []);
  const s = G(
    async (c) => {
      if (c == null) return !1;
      try {
        return await navigator.clipboard.writeText(String(c)), a(!0), i.current && clearTimeout(i.current), i.current = setTimeout(() => {
          a(!1), i.current = null;
        }, e), !0;
      } catch {
        return !1;
      }
    },
    [e]
  );
  return { copied: t, copy: s };
}
const zr = {
  id: "story-bm-egyptian-archaeology",
  languages: [
    "en",
    "fr"
  ],
  title: {
    en: "Kingship, Ritual & Stone: Ancient Egypt in the British Museum",
    fr: "Royauté, rituel et pierre : l’Égypte ancienne au British Museum"
  },
  subtitle: {
    en: "A 2,250-year journey through Room 4 of the British Museum - from the Old Kingdom tomb of Ptahshepses and Nubian royal guardians to Saite funerary magic and the Rosetta Stone",
    fr: "Un voyage de 2 250 ans à travers la salle 4 du British Museum, de l’Ancien Empire à la pierre de Rosette"
  },
  author: "Daniel Pett",
  institution: "MicroPasts",
  license: "CC-BY-NC-SA",
  theme: "light",
  layout: "folio",
  hero: {
    badge: "British Museum · Egypt & Sudan",
    ctaLabel: "Begin Exhibition",
    image: "https://museologi.st/static/0360990bd214cf42ab30bb8c9aea9238/13088/british-museum.webp"
  },
  audioGuide: {
    title: "Curatorial Audio Tour — Egyptian Sculpture Gallery (Room 4)",
    src: ""
  },
  timeline: {
    title: "Egyptian Sculpture Gallery Chronology (2440 BCE – 2022)",
    events: [
      {
        id: "evt-2440bce-ptahshepses",
        date: "c. 2440 BCE",
        year: -2440,
        lat: 29.8713,
        lng: 31.2164,
        title: "False Door of Ptahshepses Carved (EA682)",
        actor: "5th Dynasty Royal Workshops",
        place: "Saqqara, Egypt"
      },
      {
        id: "evt-1370bce-prudhoe",
        date: "c. 1370 BCE",
        year: -1370,
        lat: 20.4396,
        lng: 30.3333,
        title: "Prudhoe Lions Erected at Soleb (EA1 & EA2)",
        actor: "Amenhotep III Workshops",
        place: "Soleb, Nubia (Sudan)"
      },
      {
        id: "evt-1210bce-roy",
        date: "c. 1210 BCE",
        year: -1210,
        lat: 25.7188,
        lng: 32.6573,
        title: "Statue of Roy, High Priest of Amun (EA81)",
        actor: "19th Dynasty Theban Sculptors",
        place: "Karnak, Thebes, Egypt"
      },
      {
        id: "evt-0680bce-taharqa",
        date: "c. 680 BCE",
        year: -680,
        lat: 19.1244,
        lng: 30.4956,
        title: "Ram of Amun Protecting King Taharqa (EA1779)",
        actor: "25th Dynasty Kushite Workshops",
        place: "Kawa, Nubia (Sudan)"
      },
      {
        id: "evt-0645bce-nesptah",
        date: "c. 645 BCE",
        year: -645,
        lat: 25.7347,
        lng: 32.6128,
        title: "Offering Table of Nesptah Carved",
        actor: "Saite Period Theban Artisans",
        place: "Asasif, Thebes, Egypt"
      },
      {
        id: "evt-0600bce-hapmen",
        date: "c. 600 BCE",
        year: -600,
        lat: 30.0444,
        lng: 31.2357,
        title: "Sarcophagus of Hapmen Inscribed (EA23)",
        actor: "26th Dynasty Funerary Workshop",
        place: "Lower Egypt"
      },
      {
        id: "evt-0196bce-memphis",
        date: "196 BCE",
        year: -196,
        lat: 29.8447,
        lng: 31.2508,
        title: "Memphis Decree Inscribed (Rosetta Stone, EA24)",
        actor: "Priests of Memphis for Ptolemy V",
        place: "Memphis, Egypt"
      },
      {
        id: "evt-1450-mamluk",
        date: "c. 1450 CE",
        year: 1450,
        lat: 31.4408,
        lng: 30.3822,
        title: "EA24 Built into Fort Julien Foundations",
        actor: "Mamluk Builders",
        place: "Rashid (Rosetta), Egypt"
      },
      {
        id: "evt-1799-rosetta",
        date: "1799-07-15",
        year: 1799,
        lat: 31.4408,
        lng: 30.3822,
        title: "Rediscovery of the Rosetta Stone at Fort Julien",
        actor: "Pierre-François Bouchard",
        place: "Rashid (Rosetta), Egypt"
      },
      {
        id: "evt-1801-alexandria",
        date: "1801-09",
        year: 1801,
        lat: 31.2001,
        lng: 29.9187,
        title: "Treaty of Alexandria Transfer (EA23 & EA24)",
        actor: "British & French Expeditions",
        place: "Alexandria, Egypt"
      },
      {
        id: "evt-1802-bm",
        date: "1802-03",
        year: 1802,
        lat: 51.5194,
        lng: -0.127,
        title: "Presented to the British Museum by George III",
        actor: "The British Museum",
        place: "London, UK"
      },
      {
        id: "evt-1822-champollion",
        date: "1822-09-27",
        year: 1822,
        lat: 48.8566,
        lng: 2.3522,
        title: "Lettre à M. Dacier: Decipherment of Hieroglyphs",
        actor: "Jean-François Champollion",
        place: "Paris, France"
      },
      {
        id: "evt-1835-prudhoe",
        date: "1835",
        year: 1835,
        lat: 18.5364,
        lng: 31.8286,
        title: "Prudhoe Lions Donated to British Museum",
        actor: "Lord Prudhoe (Algernon Percy)",
        place: "Jebel Barkal → London"
      },
      {
        id: "evt-1933-kawa",
        date: "1933",
        year: 1933,
        lat: 19.1244,
        lng: 30.4956,
        title: "Kawa Excavations & Accession of EA1779",
        actor: "Prof. Francis Llewellyn Griffith",
        place: "Kawa → London"
      },
      {
        id: "evt-1999-cleaning",
        date: "1999",
        year: 1999,
        lat: 51.5194,
        lng: -0.127,
        title: "Conservation Cleaning of EA24 Surface",
        actor: "BM Department of Conservation",
        place: "London, UK"
      },
      {
        id: "evt-2022-rosetta200",
        date: "2022",
        year: 2022,
        lat: 51.5194,
        lng: -0.127,
        title: "Hieroglyphs: Unlocking Ancient Egypt",
        actor: "The British Museum",
        place: "London, UK"
      }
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
          location: {
            place: "London, UK",
            lat: 51.5194,
            lng: -0.127
          },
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
          location: {
            place: "Saqqara, Egypt",
            lat: 29.8713,
            lng: 31.2164
          },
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
        },
        {
          id: "beat-1798321439288",
          title: "Scanning the Rosetta Stone",
          viewer: "image",
          narrative: "Add curatorial context for this full-bleed image section…",
          src: "https://museologi.st/static/47d1afaca696d49505cbe16f7e56f417/d27f5/19894774_10155296696156071_1048584219763234466_n-1-1170x450.webp",
          caption: "Scanning the Rosetta Stone in an hour for a social media post. ",
          viewState: {
            imageFit: "cover",
            captionPosition: "bottom-right",
            captionTheme: "dark",
            overlayTitle: "3D Scanning in action",
            overlayCredit: "Jennifer Wexler"
          },
          media: [],
          citations: []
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
          location: {
            place: "Soleb, Nubia (Sudan)",
            lat: 20.4396,
            lng: 30.3333
          },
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
          location: {
            place: "Karnak, Thebes, Egypt",
            lat: 25.7188,
            lng: 32.6573
          },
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
          location: {
            place: "Kawa, Nubia (Sudan)",
            lat: 19.1244,
            lng: 30.4956
          },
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
          location: {
            place: "Asasif, Thebes, Egypt",
            lat: 25.7347,
            lng: 32.6128
          },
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
          location: {
            place: "Cairo, Egypt",
            lat: 30.0444,
            lng: 31.2357
          },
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

Spin the model around to examine its **roughly dressed reverse** (intended to stand against a temple wall), its **thick broken sides**, and the **painted nineteenth-century accession inscriptions** along the edges recording its capture in 1801 and presentation by King George III in 1802. Next, we step directly into the high-resolution epigraphy on its front face.

This 3d model was made in July 2017 in an hour, photographed in the case before opening time.`,
            fr: "En observant la **pierre de Rosette (EA24)** en 3D, on découvre sa masse de 760 kg de granodiorite, son revers brut et les fractures qui la réduisirent à un fragment de stèle."
          },
          viewer: "glb",
          src: "https://museologi.st/glb/british-museum/egypt/the_rosetta_stone.glb",
          date: "196 BCE",
          location: {
            place: "Rosetta,  Lake",
            lat: 31.4014,
            lng: 30.4184
          },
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
          location: {
            place: "Rashid (Rosetta), Egypt",
            lat: 31.4408,
            lng: 30.3822
          },
          viewState: {
            regionBox: [
              0.1,
              0.06,
              0.8,
              0.5
            ],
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
              regionBox: [
                0.18,
                0.08,
                0.64,
                0.24
              ]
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
          location: {
            place: "Paris, France",
            lat: 48.8566,
            lng: 2.3522
          },
          viewState: {
            regionBox: [
              0.14,
              0.6,
              0.72,
              0.34
            ],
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
              regionBox: [
                0.16,
                0.76,
                0.68,
                0.16
              ]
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
          location: {
            place: "London, UK",
            lat: 51.5194,
            lng: -0.127
          },
          data: {
            "@context": "https://linked.art/ns/v1/linked-art.json",
            id: "https://www.britishmuseum.org/collection/galleries/egyptian-sculpture",
            type: "HumanMadeObject",
            _label: "British Museum Egyptian Sculpture Gallery (EA2, EA23, EA24, EA81, EA682, EA1779)",
            produced_by: {
              type: "Production",
              _label: "Old Kingdom to Ptolemaic Stone Monuments",
              timespan: {
                type: "TimeSpan",
                _label: "2440–196 BCE",
                begin_of_the_begin: "-2440-01-01",
                end_of_the_end: "-0196-12-31"
              },
              took_place_at: [
                {
                  type: "Place",
                  _label: "Nile Valley (Egypt & Nubia)"
                }
              ]
            },
            changed_ownership_through: [
              {
                type: "Acquisition",
                _label: "Treaty of Alexandria & Royal Presentation (EA23, EA24)",
                timespan: {
                  type: "TimeSpan",
                  _label: "1802",
                  begin_of_the_begin: "1802-01-01",
                  end_of_the_end: "1802-12-31"
                },
                transferred_title_to: [
                  {
                    type: "Group",
                    _label: "The British Museum"
                  }
                ]
              },
              {
                type: "Acquisition",
                _label: "Prudhoe Lions Gift (EA1 & EA2)",
                timespan: {
                  type: "TimeSpan",
                  _label: "1835",
                  begin_of_the_begin: "1835-01-01",
                  end_of_the_end: "1835-12-31"
                },
                transferred_title_to: [
                  {
                    type: "Group",
                    _label: "The British Museum"
                  }
                ]
              },
              {
                type: "Acquisition",
                _label: "Kawa Excavations Accession (EA1779)",
                timespan: {
                  type: "TimeSpan",
                  _label: "1933",
                  begin_of_the_begin: "1933-06-10",
                  end_of_the_end: "1933-06-10"
                },
                transferred_title_to: [
                  {
                    type: "Group",
                    _label: "The British Museum"
                  }
                ]
              }
            ]
          },
          viewState: {
            selectedEntityId: "evt-1802-bm"
          },
          citations: [
            {
              label: "British Museum — Room 4",
              url: "https://www.britishmuseum.org/collection/galleries/egyptian-sculpture"
            },
            {
              label: "British Museum Digital Humanities (GitHub)",
              url: "https://github.com/BritishMuseumDH"
            }
          ],
          timelineEventId: "evt-2022-rosetta200",
          caption: "Custody and collection history across Egypt, Nubia, and London."
        }
      ]
    }
  ],
  logos: [
    {
      url: "https://micropasts.org/static/a6f6fbeb8c296b607de13a09a47603a7/cbcd2/MP_SOCIALMEDIA.webp",
      alt: "MicroPasts",
      href: "https://micropasts.org"
    }
  ]
};
function at(e) {
  if (!Number.isFinite(e) || e < 0) return "0:00";
  const t = Math.floor(e / 60), a = Math.floor(e % 60);
  return `${t}:${a < 10 ? "0" : ""}${a}`;
}
function vt(e) {
  const t = Math.max(0, Number(e) || 0) + 1;
  return String(t).padStart(2, "0");
}
function kt(e, t) {
  const a = t ?? (typeof window < "u" ? `${window.location.origin}${window.location.pathname}` : "https://micropasts.org");
  return e ? `${a}#beat=${encodeURIComponent(e)}` : a;
}
function $r(e, t = null, a = "en", { year: i = (/* @__PURE__ */ new Date()).getFullYear(), baseUrl: s } = {}) {
  const c = C(e == null ? void 0 : e.title, a) || "Untitled Exhibition", d = t ? C(t.title, a) : "", o = (e == null ? void 0 : e.author) || (e == null ? void 0 : e.institution) || "MicroPasts Contributors", n = (e == null ? void 0 : e.institution) || "Digital Heritage Archive", l = kt(t == null ? void 0 : t.id, s), m = `${((e == null ? void 0 : e.id) || "exhibition").replace(/[^a-zA-Z0-9_-]/g, "_")}_${i}`;
  return {
    permalink: l,
    apa: `${o}. (${i}). ${d ? `${d}. In ` : ""}${c}. ${n}. ${l}`,
    chicago: `${o}. "${d || c}." In ${c}. ${n}, ${i}. ${l}.`,
    bibtex: `@misc{${m},
  author = {${o}},
  title = {${d ? `${d} — ${c}` : c}},
  howpublished = {${n}},
  year = {${i}},
  url = {${l}}
}`
  };
}
function Rr(e, t, a) {
  return !e || !Array.isArray(e.chapters) ? null : {
    ...e,
    chapters: e.chapters.map((i) => ({
      ...i,
      beats: (i.beats || []).map((s) => s.id === t ? { ...s, viewState: a } : s)
    }))
  };
}
function jr(e, t = "story.json") {
  if (!e || typeof document > "u" || typeof URL > "u") return !1;
  const a = new Blob([JSON.stringify(e, null, 2)], { type: "application/json" }), i = URL.createObjectURL(a), s = document.createElement("a");
  return s.href = i, s.download = t, s.click(), URL.revokeObjectURL(i), !0;
}
function Dr(e, t = 145) {
  const a = String(e || "").replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, "$1").replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/^#{1,6}\s+/gm, "").replace(/^>\s*/gm, "").replace(/^[-*+]\s+/gm, "").replace(/[*_`~]/g, "").replace(/\s+/g, " ").trim();
  return a.length <= t ? a : `${a.slice(0, t).trim()}…`;
}
function _e(e, t) {
  return !Array.isArray(e) || !t ? null : e.find((a) => {
    var i;
    return a.timelineEventId === t || ((i = a.viewState) == null ? void 0 : i.selectedEntityId) === t;
  }) || null;
}
function Lr(e, t) {
  var c;
  const a = e == null ? void 0 : e.events;
  if (!Array.isArray(a) || a.length === 0)
    return { activeEventId: null, activeEvent: null };
  const i = (t == null ? void 0 : t.timelineEventId) || ((c = t == null ? void 0 : t.viewState) == null ? void 0 : c.selectedEntityId) || null, s = a.find((d) => d.id === i) || a[0];
  return { activeEventId: i, activeEvent: s };
}
function Br({
  storyTitle: e,
  logos: t = [],
  activeBeatIndex: a,
  totalBeats: i,
  mode: s,
  isPlaying: c,
  showToc: d,
  showAuthorDrawer: o,
  enableAuthoring: n = !1,
  showChronoView: l,
  isFullscreen: m,
  linkCopied: h = !1,
  languages: b = ["en"],
  activeLang: u = "en",
  showReadingSettings: w = !1,
  onChangeLang: g,
  onToggleReadingSettings: v,
  onOpenCite: N,
  onPrev: k,
  onNext: E,
  onTogglePlay: P,
  onToggleMode: y,
  onToggleToc: $,
  onToggleAuthorDrawer: S,
  onToggleChronoView: F,
  onShareBeat: j,
  onTogglePresentation: U,
  onToggleFullscreen: V
}) {
  const O = (T) => String(T).padStart(2, "0");
  return /* @__PURE__ */ p(
    "header",
    {
      part: "toolbar",
      role: "banner",
      className: "flex flex-wrap items-center justify-between gap-2 sm:gap-3 px-2.5 sm:px-4 py-2 border-b border-slate-200 bg-white z-20 shrink-0",
      children: [
        /* @__PURE__ */ p("div", { className: "flex items-center gap-2.5 min-w-0", children: [
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: $,
              "aria-expanded": d,
              "aria-controls": "story-toc-dialog",
              "aria-label": "Toggle table of contents (M)",
              title: "Table of contents (M)",
              className: `p-2 rounded-md border text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1 ${d ? "border-teal-700 bg-teal-50 text-teal-900" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"}`,
              children: /* @__PURE__ */ r(ur, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          ),
          t.length > 0 && /* @__PURE__ */ r("div", { className: "hidden md:flex items-center gap-1.5 shrink-0", children: t.slice(0, 3).map((T, M) => {
            const I = /* @__PURE__ */ r(
              "img",
              {
                src: T.url,
                alt: T.alt || "Institutional logo",
                className: "h-6 max-w-[88px] object-contain"
              }
            );
            return T.href ? /* @__PURE__ */ r("a", { href: T.href, target: "_blank", rel: "noopener noreferrer", className: "shrink-0", children: I }, M) : /* @__PURE__ */ r("span", { className: "shrink-0", children: I }, M);
          }) }),
          /* @__PURE__ */ p("div", { className: "min-w-0", children: [
            /* @__PURE__ */ r("h1", { className: "text-sm sm:text-base font-semibold tracking-tight text-slate-900 truncate", children: e || "Heritage Story" }),
            /* @__PURE__ */ p("p", { className: "text-[11px] font-mono text-slate-600", children: [
              "Beat ",
              i > 0 ? O(a + 1) : "00",
              " / ",
              O(i)
            ] })
          ] })
        ] }),
        /* @__PURE__ */ p("div", { className: "flex items-center gap-1", role: "group", "aria-label": "Story navigation", children: [
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: k,
              disabled: a <= 0,
              "aria-label": "Previous beat (K or Arrow Up)",
              title: "Previous beat (K)",
              className: "p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1",
              children: /* @__PURE__ */ r(tr, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          ),
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              onClick: P,
              "aria-pressed": c,
              "aria-label": c ? "Pause guided tour (Space)" : "Play guided tour (Space)",
              title: c ? "Pause tour (Space)" : "Autoplay tour (Space)",
              className: `flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1 ${c ? "border-teal-700 bg-teal-700 text-white" : "border-slate-300 bg-white text-slate-800 hover:bg-slate-100"}`,
              children: [
                c ? /* @__PURE__ */ r(ft, { className: "w-3.5 h-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ r(wt, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
                /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: c ? "Pause" : "Tour" })
              ]
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: E,
              disabled: a >= i - 1,
              "aria-label": "Next beat (J or Arrow Down)",
              title: "Next beat (J)",
              className: "p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1",
              children: /* @__PURE__ */ r(rr, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          )
        ] }),
        /* @__PURE__ */ p("div", { className: "flex flex-wrap items-center gap-1 sm:gap-1.5", children: [
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              onClick: F,
              "aria-pressed": l,
              "aria-label": "Toggle whole-story ChronoManifest map view",
              title: "View entire story in ChronoManifest",
              className: `flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1 ${l ? "border-teal-700 bg-teal-700 text-white" : "border-slate-300 bg-white text-slate-800 hover:bg-slate-100"}`,
              children: [
                /* @__PURE__ */ r(pr, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
                /* @__PURE__ */ r("span", { className: "hidden md:inline", children: l ? "Story View" : "ChronoMap" })
              ]
            }
          ),
          /* @__PURE__ */ p(
            "div",
            {
              role: "group",
              "aria-label": "Story mode (E)",
              className: "inline-flex rounded-md border border-slate-300 bg-slate-100 p-0.5 text-xs",
              children: [
                /* @__PURE__ */ p(
                  "button",
                  {
                    type: "button",
                    onClick: () => s !== "guided" && y(),
                    "aria-pressed": s === "guided",
                    title: "Guided narrative mode (E)",
                    className: `flex items-center gap-1 px-2 py-1 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${s === "guided" ? "bg-teal-700 text-white font-semibold shadow-sm" : "text-slate-700 hover:text-slate-950"}`,
                    children: [
                      /* @__PURE__ */ r(Zt, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
                      /* @__PURE__ */ r("span", { className: "hidden md:inline", children: "Guided" })
                    ]
                  }
                ),
                /* @__PURE__ */ p(
                  "button",
                  {
                    type: "button",
                    onClick: () => s !== "freeform" && y(),
                    "aria-pressed": s === "freeform",
                    title: "Freeform explore mode (E)",
                    className: `flex items-center gap-1 px-2 py-1 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${s === "freeform" ? "bg-teal-700 text-white font-semibold shadow-sm" : "text-slate-700 hover:text-slate-950"}`,
                    children: [
                      /* @__PURE__ */ r(mt, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
                      /* @__PURE__ */ r("span", { className: "hidden md:inline", children: "Freeform" })
                    ]
                  }
                )
              ]
            }
          ),
          n && /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: S,
              "aria-expanded": o,
              "aria-label": "Toggle curator view-state authoring drawer",
              title: "Curator ViewState Capture",
              className: `p-2 rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1 ${o ? "border-teal-700 bg-teal-50 text-teal-900" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"}`,
              children: /* @__PURE__ */ r(kr, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          ),
          b.length > 1 && /* @__PURE__ */ p("div", { className: "inline-flex items-center gap-1 px-1.5 sm:px-2 py-1 rounded-md border border-slate-300 bg-white text-xs text-slate-700", children: [
            /* @__PURE__ */ r(sr, { className: "w-3.5 h-3.5 text-teal-700", "aria-hidden": "true" }),
            /* @__PURE__ */ r(
              "select",
              {
                "aria-label": "Exhibition language",
                value: u,
                onChange: (T) => g == null ? void 0 : g(T.target.value),
                className: "bg-transparent text-xs font-semibold uppercase focus:outline-none cursor-pointer",
                children: b.map((T) => /* @__PURE__ */ r("option", { value: T, children: T.toUpperCase() }, T))
              }
            )
          ] }),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: v,
              "aria-expanded": w,
              "aria-label": "Reading and accessibility settings",
              title: "Reading settings (text size, spacing, contrast)",
              className: `inline-flex p-1.5 sm:p-2 rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1 ${w ? "border-teal-700 bg-teal-50 text-teal-900" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"}`,
              children: /* @__PURE__ */ r(Ar, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: N,
              "aria-label": "Cite this exhibition",
              title: "Cite this exhibition (APA, Chicago, BibTeX)",
              className: "inline-flex p-1.5 sm:p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1",
              children: /* @__PURE__ */ r(yr, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: j,
              "aria-label": "Copy shareable link to current beat",
              title: h ? "Link copied!" : "Copy link to this beat",
              className: "inline-flex p-1.5 sm:p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1",
              children: h ? /* @__PURE__ */ r(Be, { className: "w-4 h-4 text-teal-700", "aria-hidden": "true" }) : /* @__PURE__ */ r(vr, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: U,
              "aria-label": "Enter presentation mode (P)",
              title: "Presentation / Kiosk mode (P)",
              className: "hidden sm:inline-flex p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1",
              children: /* @__PURE__ */ r(wr, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: V,
              "aria-label": m ? "Exit fullscreen" : "Enter fullscreen",
              title: m ? "Exit fullscreen" : "Fullscreen",
              className: "hidden sm:inline-flex p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1",
              children: m ? /* @__PURE__ */ r(bt, { className: "w-4 h-4", "aria-hidden": "true" }) : /* @__PURE__ */ r(hr, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          )
        ] })
      ]
    }
  );
}
function re({ packageName: e, label: t, beat: a, viewState: i }) {
  return /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center p-6 bg-slate-50", children: /* @__PURE__ */ p("div", { className: "max-w-lg w-full rounded-lg border border-slate-200 bg-white p-6 space-y-4 shadow-sm", children: [
    /* @__PURE__ */ p("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ r("div", { className: "w-10 h-10 rounded-lg bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center shrink-0", children: /* @__PURE__ */ r(gr, { className: "w-5 h-5", "aria-hidden": "true" }) }),
      /* @__PURE__ */ p("div", { className: "min-w-0", children: [
        /* @__PURE__ */ r("p", { className: "text-[11px] font-mono uppercase tracking-wider text-teal-800 font-semibold", children: "Optional Peer Package Not Installed" }),
        /* @__PURE__ */ p("h3", { className: "text-base font-semibold text-slate-900 truncate", children: [
          t,
          " · ",
          /* @__PURE__ */ r("code", { className: "font-mono text-xs text-slate-700", children: e })
        ] })
      ] })
    ] }),
    a.caption && /* @__PURE__ */ r("p", { className: "text-sm text-slate-700 leading-relaxed", children: a.caption }),
    /* @__PURE__ */ p("div", { className: "rounded-md bg-slate-900 text-teal-300 p-3 text-xs font-mono overflow-x-auto", children: [
      "npm install ",
      e
    ] }),
    i && Object.keys(i).length > 0 && /* @__PURE__ */ p("details", { className: "text-xs", children: [
      /* @__PURE__ */ r("summary", { className: "cursor-pointer font-mono text-slate-700 hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded", children: "Saved Beat ViewState" }),
      /* @__PURE__ */ r("pre", { className: "mt-2 p-2.5 rounded bg-slate-100 text-slate-800 font-mono text-[11px] overflow-x-auto", children: JSON.stringify(i, null, 2) })
    ] }),
    a.sourceUrl && /* @__PURE__ */ p(
      "a",
      {
        href: a.sourceUrl,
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
function qr(e) {
  return String(e || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
function de(e) {
  if (!e) return "";
  if (typeof e == "string") return e;
  if (Array.isArray(e)) {
    for (const t of e) {
      const a = de(t);
      if (a) return a;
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
function me(e, t, a) {
  if (!e || !t || !a) return null;
  const i = String(e).match(
    /xywh=percent:([\d.]+),([\d.]+),([\d.]+),([\d.]+)/i
  );
  if (i) {
    const [, c, d, o, n] = i.map(Number);
    return [
      Math.max(0, Math.min(1, c / 100)),
      Math.max(0, Math.min(1, d / 100)),
      Math.max(0.02, Math.min(1, o / 100)),
      Math.max(0.02, Math.min(1, n / 100))
    ];
  }
  const s = String(e).match(/xywh=([\d.]+),([\d.]+),([\d.]+),([\d.]+)/i);
  if (s) {
    const [, c, d, o, n] = s.map(Number);
    return [
      Math.max(0, Math.min(1, c / t)),
      Math.max(0, Math.min(1, d / a)),
      Math.max(0.02, Math.min(1, o / t)),
      Math.max(0.02, Math.min(1, n / a))
    ];
  }
  return null;
}
function De(e, t, a) {
  var i;
  if (!e) return null;
  if (typeof e == "string")
    return me(e, t, a);
  if (Array.isArray(e)) {
    for (const s of e) {
      const c = De(s, t, a);
      if (c) return c;
    }
    return null;
  }
  if (typeof e == "object") {
    if (typeof e.id == "string") {
      const c = me(e.id, t, a);
      if (c) return c;
    }
    if (typeof e.source == "string") {
      const c = me(e.source, t, a);
      if (c) return c;
    }
    const s = Array.isArray(e.selector) ? e.selector : e.selector ? [e.selector] : [];
    for (const c of s)
      if (typeof c == "string") {
        const d = me(c, t, a);
        if (d) return d;
      } else if (c && typeof c == "object") {
        const d = c.value || ((i = c.default) == null ? void 0 : i.value) || "", o = me(d, t, a);
        if (o) return o;
      }
  }
  return null;
}
function Nt(e, t, a) {
  if (!Array.isArray(e) || e.length !== 4 || !t || !a) return null;
  const [i, s, c, d] = e.map(Number);
  return [i, s, c, d].every(Number.isFinite) ? [
    Math.max(0, Math.min(1, i / t)),
    Math.max(0, Math.min(1, s / a)),
    Math.max(0.02, Math.min(1, c / t)),
    Math.max(0.02, Math.min(1, d / a))
  ] : null;
}
function Fr(e, t, a) {
  if (!Array.isArray(e) || e.length < 2 || !t || !a) return null;
  const i = e.map((l) => Number(Array.isArray(l) ? l[0] : l == null ? void 0 : l.x)).filter(Number.isFinite), s = e.map((l) => Number(Array.isArray(l) ? l[1] : l == null ? void 0 : l.y)).filter(Number.isFinite);
  if (!i.length || !s.length) return null;
  const c = Math.min(...i), d = Math.min(...s), o = Math.max(...i), n = Math.max(...s);
  return Nt([c, d, Math.max(1, o - c), Math.max(1, n - d)], t, a);
}
function ot(e) {
  var d, o;
  if (!e || typeof e != "object") return [];
  const t = [], a = /* @__PURE__ */ new Set(), i = (n, l, m, h) => {
    if (!h) return;
    const b = n || `${m}:${h.map((w) => w.toFixed(4)).join(",")}`;
    if (a.has(b)) return;
    a.add(b);
    const u = qr(l) || `Annotation ${t.length + 1}`;
    t.push({
      id: n || `iiif-hs-${m}-${t.length}`,
      label: u.length > 60 ? `${u.slice(0, 59)}…` : u,
      fullText: u,
      viewState: {
        canvasIndex: m,
        regionBox: h
      }
    });
  };
  if (Array.isArray(e.canvases) && (e.canvases.forEach((n, l) => {
    var u, w;
    const m = Number(n.canvasWidth) || Number((u = n.image) == null ? void 0 : u.width) || 0, h = Number(n.canvasHeight) || Number((w = n.image) == null ? void 0 : w.height) || 0;
    if (!m || !h) return;
    (Array.isArray(n.annotations) ? n.annotations : []).forEach((g, v) => {
      const N = Nt(g.xywh, m, h) || Fr(g.polygon, m, h) || De(g.target, m, h);
      if (!N) return;
      const k = g.text || de(g.rawText) || `Annotation ${v + 1}`;
      i(g.id || `iiif-hs-${l}-${v}`, k, l, N);
    });
  }), t.length > 0))
    return t.slice(0, 24);
  const s = e.raw || e;
  return (s.items || ((o = (d = s.sequences) == null ? void 0 : d[0]) == null ? void 0 : o.canvases) || []).forEach((n, l) => {
    var g, v, N, k, E, P;
    const m = (k = (N = (v = (g = n.items) == null ? void 0 : g[0]) == null ? void 0 : v.items) == null ? void 0 : N[0]) == null ? void 0 : k.body, h = (P = (E = n.images) == null ? void 0 : E[0]) == null ? void 0 : P.resource, b = Number(n.width) || Number(m == null ? void 0 : m.width) || Number(h == null ? void 0 : h.width) || 0, u = Number(n.height) || Number(m == null ? void 0 : m.height) || Number(h == null ? void 0 : h.height) || 0;
    if (!b || !u) return;
    [
      ...Array.isArray(n.annotations) ? n.annotations : [],
      ...Array.isArray(n.otherContent) ? n.otherContent : []
    ].forEach((y) => {
      ((y == null ? void 0 : y.items) || (y == null ? void 0 : y.resources) || []).forEach((S, F) => {
        const j = S.target ?? S.on, U = De(j, b, u);
        if (!U) return;
        const V = de(S.body) || de(S.resource) || de(S.label) || `Annotation ${t.length + 1}`;
        i(S.id || S["@id"] || `iiif-hs-${l}-${F}`, V, l, U);
      });
    });
  }), t.slice(0, 24);
}
function it(e, t) {
  var s, c;
  if (Array.isArray(e == null ? void 0 : e.canvases) && e.canvases.length > 0)
    return e.canvases.map((d, o) => {
      var n, l;
      return {
        id: d.id || `canvas-${o}`,
        width: Number(d.canvasWidth) || Number((n = d.image) == null ? void 0 : n.width) || 2e3,
        height: Number(d.canvasHeight) || Number((l = d.image) == null ? void 0 : l.height) || 2e3
      };
    });
  const a = t || (e == null ? void 0 : e.raw) || e;
  return !a || typeof a != "object" ? [] : (a.items || ((c = (s = a.sequences) == null ? void 0 : s[0]) == null ? void 0 : c.canvases) || []).map((d, o) => {
    var m, h, b, u, w, g;
    const n = (u = (b = (h = (m = d.items) == null ? void 0 : m[0]) == null ? void 0 : h.items) == null ? void 0 : b[0]) == null ? void 0 : u.body, l = (g = (w = d.images) == null ? void 0 : w[0]) == null ? void 0 : g.resource;
    return {
      id: d.id || d["@id"] || `canvas-${o}`,
      width: Number(d.width) || Number(n == null ? void 0 : n.width) || Number(l == null ? void 0 : l.width) || 2e3,
      height: Number(d.height) || Number(n == null ? void 0 : n.height) || Number(l == null ? void 0 : l.height) || 2e3
    };
  });
}
function Vr(e, t) {
  if (!Array.isArray(e) || e.length !== 4) return;
  const [a, i, s, c] = e.map(Number);
  if (![a, i, s, c].every(Number.isFinite)) return;
  const d = (t == null ? void 0 : t.width) || 2e3, o = (t == null ? void 0 : t.height) || 2e3;
  return [
    Math.round(Math.max(0, Math.min(1, a)) * d),
    Math.round(Math.max(0, Math.min(1, i)) * o),
    Math.round(Math.max(0.02, Math.min(1, s)) * d),
    Math.round(Math.max(0.02, Math.min(1, c)) * o)
  ];
}
function nt(e, t, a) {
  var o, n, l, m, h, b, u, w, g, v;
  if (!e || !t) return;
  const i = typeof t.canvasIndex == "number" ? t.canvasIndex : 0, s = a[i], c = Vr(t.regionBox, s), d = !!t._highlightRegion;
  if (c) {
    const N = ((o = e.state) == null ? void 0 : o.canvasIndex) === i, k = e.osdController, E = !!((m = (l = (n = k == null ? void 0 : k.osd) == null ? void 0 : n.world) == null ? void 0 : l.getItemAt) != null && m.call(l, 0));
    if (N && E && typeof k.focusAnnotation == "function") {
      (h = k.setStructureRegion) == null || h.call(k, d ? c : null, d && s || null), k.focusAnnotation({
        xywh: c,
        canvasSize: s || null
      });
      return;
    }
    (b = e.goToCanvas) == null || b.call(
      e,
      i,
      d ? { focusRegion: c, exactRegion: c } : { focusRegion: c }
    );
  } else
    (w = (u = e.osdController) == null ? void 0 : u.setStructureRegion) == null || w.call(u, null), typeof t.canvasIndex == "number" && ((g = e.state) == null ? void 0 : g.canvasIndex) !== i && ((v = e.goToCanvas) == null || v.call(e, i));
}
function Hr({ beat: e, viewState: t, theme: a, onInteraction: i, onManifestHotspots: s }) {
  var g;
  const c = L(null), d = L(null), o = L([]), n = L(null), l = L(!1), m = L(t);
  m.current = t;
  const h = L({ onInteraction: i, onManifestHotspots: s });
  h.current = { onInteraction: i, onManifestHotspots: s };
  const b = Array.isArray(t == null ? void 0 : t.regionBox) && t.regionBox.length === 4 ? t.regionBox.join(",") : "", [u, w] = z({ checked: !1, available: !1, mod: null });
  if (q(() => {
    let v = !1;
    return ae("@micropasts/iiif-viewer", null).then((N) => {
      v || w({ checked: !0, ...N });
    }), () => {
      v = !0;
    };
  }, []), q(() => {
    var F, j, U, V, O;
    if (!u.available || !((F = u.mod) != null && F.IIIFViewer) || !c.current) return;
    const v = c.current;
    v.innerHTML = "";
    let N = !1, k = null, E = null;
    const P = typeof AbortController < "u" ? new AbortController() : null;
    l.current = !1, n.current = null, o.current = [];
    const y = (T, M) => {
      var D, K;
      if (N) return;
      const I = T ? ot(T) : [], _ = M ? ot(M) : [], x = I.length >= _.length ? I : _;
      x.length > 0 && ((K = (D = h.current).onManifestHotspots) == null || K.call(D, e.id, x));
    }, $ = new u.mod.IIIFViewer(v, {
      manifestUrl: e.src || "",
      theme: "light",
      height: "100%",
      showUrlInput: !1,
      showSidebar: !1,
      allowManifestDrop: !1,
      externalViewers: !1,
      onManifestLoad: (T, M) => {
        var I, _, x;
        N || (P == null || P.abort(), (x = (_ = (I = d.current) == null ? void 0 : I.osdController) == null ? void 0 : _.setAnnotationsVisible) == null || x.call(_, !1), n.current = T || null, o.current = it(T, M), l.current = !0, y(T, M), k = setTimeout(() => {
          var D, K;
          N || !d.current || ((K = (D = d.current.osdController) == null ? void 0 : D.setAnnotationsVisible) == null || K.call(D, !1), nt(d.current, m.current, o.current));
        }, 0));
      },
      onCanvasChange: () => {
        var T, M, I;
        N || !n.current || ((I = (M = (T = d.current) == null ? void 0 : T.osdController) == null ? void 0 : M.setAnnotationsVisible) == null || I.call(M, !1), clearTimeout(E), E = setTimeout(() => {
          var _, x, D;
          !N && n.current && ((D = (x = (_ = d.current) == null ? void 0 : _.osdController) == null ? void 0 : x.setAnnotationsVisible) == null || D.call(x, !1), y(n.current, null));
        }, 400));
      }
    });
    if ($.wrapper) {
      $.wrapper.style.height = "100%", $.wrapper.style.width = "100%";
      const T = (U = (j = $.wrapper).querySelector) == null ? void 0 : U.call(j, '[data-el="viewer-root"]');
      T && (T.style.height = "100%", T.style.minHeight = "0", T.classList.remove("rounded-xl", "border", "shadow-lg")), requestAnimationFrame(() => {
        var M;
        N || (M = $.handleViewportResize) == null || M.call($);
      });
    }
    (O = (V = $.osdController) == null ? void 0 : V.setAnnotationsVisible) == null || O.call(V, !1), d.current = $, e.src && fetch(e.src, P ? { signal: P.signal } : void 0).then((T) => T.ok ? T.json() : null).then((T) => {
      N || !T || (o.current.length === 0 && (o.current = it(null, T)), n.current || y(null, T));
    }).catch(() => {
    });
    const S = () => {
      var T, M, I, _;
      (_ = (I = h.current).onInteraction) == null || _.call(I, {
        canvasIndex: ((T = m.current) == null ? void 0 : T.canvasIndex) ?? 0,
        regionBox: (M = m.current) == null ? void 0 : M.regionBox
      });
    };
    return v.addEventListener("pointerdown", S), () => {
      var T;
      N = !0, P == null || P.abort(), clearTimeout(k), clearTimeout(E), v.removeEventListener("pointerdown", S), l.current = !1, n.current = null, d.current = null, (T = $ == null ? void 0 : $.destroy) == null || T.call($);
    };
  }, [u, e.id, e.src, a]), q(() => {
    var N, k, E, P;
    const v = d.current;
    if (!(!v || !l.current)) {
      if ((k = (N = v.osdController) == null ? void 0 : N.setAnnotationsVisible) == null || k.call(N, !1), !(t != null && t._highlightRegion) && !(t != null && t._focusNonce)) {
        (P = (E = v.osdController) == null ? void 0 : E.setStructureRegion) == null || P.call(E, null);
        return;
      }
      nt(v, t, o.current);
    }
  }, [
    t == null ? void 0 : t.canvasIndex,
    b,
    t == null ? void 0 : t._highlightRegion,
    t == null ? void 0 : t._focusNonce
  ]), !u.checked)
    return /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500", children: "Loading @micropasts/iiif-viewer…" });
  if (u.available && ((g = u.mod) != null && g.IIIFViewer)) {
    const v = t != null && t._highlightRegion && (t != null && t._activeAnnotationText) ? t._activeAnnotationText : "";
    return /* @__PURE__ */ p("div", { className: "relative w-full h-full", children: [
      /* @__PURE__ */ r("div", { ref: c, className: "w-full h-full" }),
      v && /* @__PURE__ */ p(
        "div",
        {
          role: "status",
          "aria-live": "polite",
          className: "absolute bottom-3 right-3 z-20 max-w-xs sm:max-w-sm rounded-lg border-2 border-teal-700 bg-white shadow-2xl px-3.5 py-2.5 text-xs text-slate-900 pointer-events-auto",
          children: [
            /* @__PURE__ */ r("span", { className: "block font-mono uppercase tracking-wider text-[10px] font-bold text-teal-800 mb-0.5", children: "Annotation" }),
            /* @__PURE__ */ r("p", { className: "leading-relaxed", children: v })
          ]
        }
      )
    ] });
  }
  return /* @__PURE__ */ r(
    re,
    {
      packageName: "@micropasts/iiif-viewer",
      label: "IIIF Viewer",
      beat: e,
      viewState: t
    }
  );
}
const Ur = {
  type: "iiif",
  label: "IIIF",
  packageName: "@micropasts/iiif-viewer",
  optional: !0,
  render(e) {
    return X.createElement(Hr, e);
  }
}, Kr = [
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
];
function Or(e) {
  if (!e || typeof e != "string" || !/sketchfab\.com/i.test(e)) return null;
  const t = e.match(/sketchfab\.com\/models\/([a-f0-9]{32})/i);
  if (t) return t[1];
  const a = e.match(/sketchfab\.com\/3d-models\/(?:[^/?#]*-)?([a-f0-9]{32})(?:[/?#]|$)/i);
  return a ? a[1] : null;
}
function Gr({ beat: e, viewState: t, theme: a, onInteraction: i }) {
  const s = L(null), c = L(null), d = L({ viewState: t, onInteraction: i });
  d.current = { viewState: t, onInteraction: i };
  const [o, n] = z({ checked: !1, available: !1, tag: null }), l = typeof e.src == "string" ? e.src.trim() : "", m = Or(l), h = C(e.title) || "3D Model";
  if (q(() => {
    if (m || !l) return;
    let b = !1;
    return ae("@micropasts/glb-model-viewer/web-component", "glb-model-viewer").then((u) => {
      b || n({ checked: !0, ...u });
    }), () => {
      b = !0;
    };
  }, [m, l]), q(() => {
    if (m || !l || !o.available || !o.tag || !s.current)
      return;
    const b = document.createElement(o.tag);
    b.setAttribute("model-url", l), b.setAttribute("initial-theme", a === "light" ? "light" : "dark"), b.setAttribute("title", h), Kr.forEach((g) => b.setAttribute(g, "false")), b.style.width = "100%", b.style.height = "100%", b.style.display = "block";
    const u = () => {
      const { viewState: g, onInteraction: v } = d.current;
      v == null || v({
        camera: (g == null ? void 0 : g.camera) || { position: [2, 1.5, 2.5], target: [0, 0, 0], fov: 38 }
      });
    };
    b.addEventListener("pointerdown", u);
    const w = s.current;
    return c.current = b, w.appendChild(b), () => {
      b.removeEventListener("pointerdown", u), c.current === b && (c.current = null), b.parentNode === w && w.removeChild(b);
    };
  }, [m, o, l]), q(() => {
    const b = c.current;
    if (!b) return;
    const u = a === "light" ? "light" : "dark";
    b.setAttribute("initial-theme", u), b.setAttribute("theme", u), b.setAttribute("title", h);
  }, [a, h]), m) {
    const u = `https://sketchfab.com/models/${m}/embed?autostart=1&ui_theme=${a === "dark" ? "dark" : "light"}&ui_infos=0&ui_watermark_link=0&dnt=1`;
    return /* @__PURE__ */ r("div", { className: "w-full h-full bg-slate-100 relative", children: /* @__PURE__ */ r(
      "iframe",
      {
        title: h,
        src: u,
        className: "w-full h-full border-0 block",
        allow: "autoplay; fullscreen; xr-spatial-tracking",
        allowFullScreen: !0,
        loading: "lazy"
      },
      m
    ) });
  }
  return l ? o.checked ? o.available && o.tag ? /* @__PURE__ */ r("div", { ref: s, className: "w-full h-full" }) : /* @__PURE__ */ r(
    re,
    {
      packageName: "@micropasts/glb-model-viewer",
      label: "3D GLB Model Viewer",
      beat: e,
      viewState: t
    }
  ) : /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500", children: "Loading @micropasts/glb-model-viewer…" }) : /* @__PURE__ */ r("div", { className: "w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-900 text-slate-300", children: /* @__PURE__ */ p("div", { className: "max-w-sm rounded-xl border border-slate-700 bg-slate-950/90 p-6 space-y-2 shadow-lg", children: [
    /* @__PURE__ */ r("h3", { className: "text-sm font-semibold text-white", children: "3D Model Section" }),
    /* @__PURE__ */ p("p", { className: "text-xs text-slate-400 leading-relaxed", children: [
      "Provide a ",
      /* @__PURE__ */ r("code", { className: "font-mono", children: ".glb" }),
      " / ",
      /* @__PURE__ */ r("code", { className: "font-mono", children: ".gltf" }),
      " URL or a Sketchfab model link to load this 3D object."
    ] })
  ] }) });
}
const Yr = {
  type: "glb",
  label: "3D Model",
  packageName: "@micropasts/glb-model-viewer",
  optional: !0,
  render(e) {
    return X.createElement(Gr, e);
  }
};
function Wr({ beat: e, viewState: t, theme: a, onInteraction: i }) {
  const s = L(null), c = L(null), d = L({ viewState: t, beatId: e.id, onInteraction: i, theme: a });
  d.current = { viewState: t, beatId: e.id, onInteraction: i, theme: a };
  const [o, n] = z({ checked: !1, available: !1, tag: null, mod: null });
  return q(() => {
    let l = !1;
    return ae("@micropasts/linked-art-viewer", "linked-art-viewer").then((m) => {
      l || n({ checked: !0, ...m });
    }), () => {
      l = !0;
    };
  }, []), q(() => {
    var b;
    if (!o.available || !s.current) return;
    const l = s.current;
    l.innerHTML = "";
    const m = () => {
      const { viewState: u, beatId: w, onInteraction: g } = d.current;
      g == null || g({ selectedEntityId: (u == null ? void 0 : u.selectedEntityId) || w });
    }, h = d.current.theme === "light" ? "light" : "dark";
    if (o.tag && typeof customElements < "u" && customElements.get(o.tag)) {
      const u = document.createElement(o.tag);
      return e.src && u.setAttribute("url", e.src), e.data && u.setAttribute("data", JSON.stringify(e.data)), u.setAttribute("theme", h), u.setAttribute("layout", "inline"), u.setAttribute("height", "100%"), u.setAttribute("show-url-input", "false"), u.style.width = "100%", u.style.height = "100%", u.style.display = "block", u.addEventListener("pointerdown", m), c.current = u, l.appendChild(u), () => {
        u.removeEventListener("pointerdown", m), c.current === u && (c.current = null), u.parentNode === l && l.removeChild(u);
      };
    }
    if ((b = o.mod) != null && b.LinkedArtViewer) {
      const u = new o.mod.LinkedArtViewer(l, {
        url: e.src || void 0,
        data: e.data || void 0,
        theme: h,
        layout: "inline",
        height: "100%",
        showUrlInput: !1
      });
      return l.addEventListener("pointerdown", m), () => {
        var w;
        l.removeEventListener("pointerdown", m), (w = u == null ? void 0 : u.destroy) == null || w.call(u), l.innerHTML = "";
      };
    }
  }, [o, e.src, e.data]), q(() => {
    const l = c.current;
    l && l.setAttribute("theme", a === "light" ? "light" : "dark");
  }, [a]), o.checked ? o.available ? /* @__PURE__ */ r("div", { ref: s, className: "w-full h-full" }) : /* @__PURE__ */ r(
    re,
    {
      packageName: "@micropasts/linked-art-viewer",
      label: "Linked Art Viewer",
      beat: e,
      viewState: t
    }
  ) : /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500", children: "Loading @micropasts/linked-art-viewer…" });
}
const Jr = {
  type: "linked-art",
  label: "Linked Art",
  packageName: "@micropasts/linked-art-viewer",
  optional: !0,
  render(e) {
    return X.createElement(Wr, e);
  }
};
function Xr({ beat: e, viewState: t, theme: a, onInteraction: i }) {
  const s = L(null), c = L(null), d = L({
    viewState: t,
    timelineEventId: e.timelineEventId,
    onInteraction: i,
    theme: a
  });
  d.current = {
    viewState: t,
    timelineEventId: e.timelineEventId,
    onInteraction: i,
    theme: a
  };
  const [o, n] = z({ checked: !1, available: !1, tag: null, mod: null });
  return q(() => {
    let l = !1;
    return ae("@micropasts/provenance-timeline/web-component", "provenance-timeline").then(
      (m) => {
        l || n({ checked: !0, ...m });
      }
    ), () => {
      l = !0;
    };
  }, []), q(() => {
    var b;
    if (!o.available || !s.current) return;
    const l = s.current;
    l.innerHTML = "";
    const m = () => {
      const { viewState: u, timelineEventId: w, onInteraction: g } = d.current;
      g == null || g({ selectedEntityId: (u == null ? void 0 : u.selectedEntityId) || w });
    }, h = d.current.theme === "light" ? "light" : "dark";
    if (o.tag && typeof customElements < "u" && customElements.get(o.tag)) {
      const u = document.createElement(o.tag);
      return e.src && u.setAttribute("url", e.src), e.data && u.setAttribute("data", JSON.stringify(e.data)), u.setAttribute("theme", h), u.setAttribute("show-url-input", "false"), u.setAttribute("show-theme-toggle", "false"), u.style.width = "100%", u.style.minHeight = "100%", u.style.height = "auto", u.style.display = "block", u.addEventListener("pointerdown", m), c.current = u, l.appendChild(u), () => {
        u.removeEventListener("pointerdown", m), c.current === u && (c.current = null), u.parentNode === l && l.removeChild(u);
      };
    }
    if ((b = o.mod) != null && b.ProvenanceTimeline) {
      const u = new o.mod.ProvenanceTimeline(l, {
        url: e.src || "",
        data: e.data || null,
        theme: h,
        showUrlInput: !1,
        showThemeToggle: !1
      });
      return l.addEventListener("pointerdown", m), () => {
        var w;
        l.removeEventListener("pointerdown", m), (w = u == null ? void 0 : u.destroy) == null || w.call(u), l.innerHTML = "";
      };
    }
  }, [o, e.src, e.data]), q(() => {
    const l = c.current;
    l && l.setAttribute("theme", a === "light" ? "light" : "dark");
  }, [a]), o.checked ? o.available ? /* @__PURE__ */ r(
    "div",
    {
      ref: s,
      className: "w-full h-full overflow-y-auto overscroll-contain story-scroll"
    }
  ) : /* @__PURE__ */ r(
    re,
    {
      packageName: "@micropasts/provenance-timeline",
      label: "Provenance Timeline",
      beat: e,
      viewState: t
    }
  ) : /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500", children: "Loading @micropasts/provenance-timeline…" });
}
const Qr = {
  type: "provenance",
  label: "Provenance",
  packageName: "@micropasts/provenance-timeline",
  optional: !0,
  render(e) {
    return X.createElement(Xr, e);
  }
};
function st(e) {
  if (typeof e == "number" && Number.isFinite(e)) {
    const s = /* @__PURE__ */ new Date(0);
    return s.setUTCFullYear(e, 0, 1), s.getTime();
  }
  const t = String(e || ""), a = t.match(/(\d+)\s*BCE/i);
  if (a) {
    const s = /* @__PURE__ */ new Date(0);
    return s.setUTCFullYear(-parseInt(a[1], 10), 0, 1), s.getTime();
  }
  const i = t.match(/(\d{3,4})/);
  if (i) {
    const s = /* @__PURE__ */ new Date(0);
    return s.setUTCFullYear(parseInt(i[1], 10), 0, 1), s.getTime();
  }
  return Date.UTC(2025, 0, 1);
}
function Zr(e) {
  var d;
  if (!e) return null;
  const t = Ne(e), a = ((d = e.timeline) == null ? void 0 : d.events) || [], i = new Map(a.map((o) => [o.id, o])), s = /* @__PURE__ */ new Set(), c = [];
  return t.forEach((o) => {
    var u, w, g;
    const n = o.timelineEventId ? i.get(o.timelineEventId) : null, l = o.date || (n == null ? void 0 : n.date) || "", m = Number.isFinite((u = o.location) == null ? void 0 : u.lat) ? o.location.lat : n == null ? void 0 : n.lat, h = Number.isFinite((w = o.location) == null ? void 0 : w.lng) ? o.location.lng : n == null ? void 0 : n.lng;
    let b = "map";
    o.viewer === "iiif" && o.src ? b = "iiif" : o.viewer === "glb" && o.src ? b = "3d" : o.viewer === "linked-art" && (o.src || o.data) && (b = "linked-art"), !(!l && b === "map") && (n != null && n.id && s.add(n.id), c.push({
      id: o.id,
      title: C(o.title),
      displayDate: l || "Undated",
      start: st(o.date || ((n == null ? void 0 : n.year) ?? (n == null ? void 0 : n.date))),
      summary: C(o.caption) || C(o.narrative).slice(0, 220) || "",
      location: Number.isFinite(m) && Number.isFinite(h) ? { lat: m, lng: h, zoom: 5 } : void 0,
      media: {
        type: b,
        sourceUrl: o.src || ((g = o.data) == null ? void 0 : g.id) || ""
      },
      raw: o.data || void 0
    }));
  }), a.forEach((o) => {
    !(o != null && o.date) || s.has(o.id) || c.push({
      id: o.id,
      title: C(o.title) || o.id,
      displayDate: o.date,
      start: st(o.year ?? o.date),
      summary: [o.actor, o.place].filter(Boolean).join(" · "),
      location: Number.isFinite(o.lat) && Number.isFinite(o.lng) ? { lat: o.lat, lng: o.lng, zoom: 5 } : void 0,
      media: {
        type: "map",
        sourceUrl: ""
      },
      raw: o
    });
  }), c.length === 0 ? null : (c.sort((o, n) => o.start - n.start), {
    id: `${e.id || "story"}-chrono`,
    title: C(e.title) || "Story ChronoManifest",
    subtitle: C(e.subtitle) || "Synchronized spatio-temporal resources",
    format: "mixed",
    items: c
  });
}
const Le = "story-viewer-chrono-layout";
function lt(e, t, a) {
  if (!e) return;
  e.style.setProperty("--chrono-map-width", `${t}%`), e.style.setProperty("--chrono-detail-width", `${100 - t}%`), e.dataset.timelineCollapsed = a ? "true" : "false";
  const i = e.shadowRoot || e;
  if (!i || typeof i.querySelector != "function") return;
  let s = i.querySelector(`#${Le}`);
  s || (s = document.createElement("style"), s.id = Le, i.appendChild(s)), s.textContent = `
    @media (min-width: 1024px) {
      .lg\\:grid-cols-12 { grid-template-columns: ${t}% ${100 - t}%; }
      .lg\\:grid-cols-12 > .lg\\:col-span-5,
      .lg\\:grid-cols-12 > .lg\\:col-span-6,
      .lg\\:grid-cols-12 > .lg\\:col-span-7 { grid-column: auto; }
    }
    @media (max-width: 767px) {
      .maplibregl-map { min-height: 260px; }
    }
    ${a ? '[data-chrono-timeline], .chrono-timeline, [data-el="timeline"] { display: none; }' : ""}
  `, window.dispatchEvent(new Event("resize"));
}
function ea(e) {
  var i;
  const t = (e == null ? void 0 : e.shadowRoot) || e, a = (i = t == null ? void 0 : t.querySelector) == null ? void 0 : i.call(t, `#${Le}`);
  a != null && a.parentNode && a.parentNode.removeChild(a);
}
function At({ story: e, beat: t, viewState: a, theme: i, onInteraction: s }) {
  const c = L(null), d = L(null), o = L(null), n = L(null), l = L({ viewState: a, beatId: t.id, onInteraction: s });
  l.current = { viewState: a, beatId: t.id, onInteraction: s };
  const [m, h] = z({ checked: !1, available: !1, tag: null }), [b, u] = z(50), [w, g] = z(!1), [v, N] = z(!1), k = L({ mapWidthPct: b, timelineCollapsed: v });
  k.current = { mapWidthPct: b, timelineCollapsed: v };
  const E = ce(() => Zr(e), [e]);
  q(() => {
    o.current && lt(o.current, b, v);
  }, [b, v]), q(() => () => {
    var y;
    (y = n.current) == null || y.call(n), n.current = null;
  }, []);
  const P = (y) => {
    var j;
    y.preventDefault(), (j = n.current) == null || j.call(n), g(!0);
    const $ = (U) => {
      var M;
      const V = (M = c.current) == null ? void 0 : M.getBoundingClientRect();
      if (!V || V.width <= 0) return;
      const T = ((U.touches ? U.touches[0].clientX : U.clientX) - V.left) / V.width * 100;
      u(Math.round(Math.max(35, Math.min(85, T))));
    }, S = () => {
      window.removeEventListener("pointermove", $), window.removeEventListener("pointerup", F), window.removeEventListener("pointercancel", F), n.current = null;
    }, F = () => {
      S(), g(!1), window.dispatchEvent(new Event("resize"));
    };
    n.current = S, window.addEventListener("pointermove", $), window.addEventListener("pointerup", F), window.addEventListener("pointercancel", F);
  };
  return q(() => {
    let y = !1;
    return ae("@micropasts/chrono-manifest/web-component", "chrono-manifest").then(($) => {
      y || h({ checked: !0, ...$ });
    }), () => {
      y = !0;
    };
  }, []), q(() => {
    var j;
    if (!m.available || !m.tag || !d.current) return;
    const y = document.createElement(m.tag);
    t.src ? y.setAttribute("initial-url", t.src) : (t.data || E) && (y.initialData = t.data || E), y.setAttribute("theme", i === "light" ? "light" : "dark"), (j = l.current.viewState) != null && j.selectedEntityId && y.setAttribute("initial-item-id", l.current.viewState.selectedEntityId), y.setAttribute("show-ingest", "false"), y.setAttribute("show-theme-toggle", "false"), y.style.width = "100%", y.style.height = "100%", y.style.minHeight = "360px", y.style.display = "block";
    const $ = () => {
      const { viewState: U, beatId: V, onInteraction: O } = l.current;
      O == null || O({ selectedEntityId: (U == null ? void 0 : U.selectedEntityId) || V });
    };
    y.addEventListener("pointerdown", $);
    const S = d.current;
    o.current = y, S.appendChild(y);
    const F = requestAnimationFrame(() => {
      o.current === y && lt(y, k.current.mapWidthPct, k.current.timelineCollapsed);
    });
    return () => {
      cancelAnimationFrame(F), ea(y), o.current === y && (o.current = null), y.removeEventListener("pointerdown", $), y.parentNode === S && S.removeChild(y);
    };
  }, [m, t.src, t.data, E]), q(() => {
    const y = o.current;
    y && (y.setAttribute("theme", i === "light" ? "light" : "dark"), a != null && a.selectedEntityId ? y.setAttribute("initial-item-id", a.selectedEntityId) : y.removeAttribute("initial-item-id"));
  }, [i, a == null ? void 0 : a.selectedEntityId]), m.checked ? m.available && m.tag ? /* @__PURE__ */ p("div", { className: "w-full h-full flex flex-col bg-slate-50", children: [
    /* @__PURE__ */ p("div", { className: "flex items-center justify-between gap-2 px-3 py-1.5 bg-white border-b border-slate-200 text-xs shrink-0", children: [
      /* @__PURE__ */ p("span", { className: "text-[11px] font-mono text-slate-600", children: [
        "ChronoMap · ",
        /* @__PURE__ */ p("span", { className: "hidden lg:inline", children: [
          "Drag center divider to resize (",
          b,
          "%)"
        ] })
      ] }),
      /* @__PURE__ */ r(
        "button",
        {
          type: "button",
          onClick: () => N((y) => !y),
          "aria-pressed": v,
          className: "px-2.5 py-1 rounded-md border border-slate-300 bg-slate-50 hover:bg-slate-100 text-[11px] font-semibold text-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
          children: v ? "Show Map Timeline" : "Hide Map Timeline"
        }
      )
    ] }),
    /* @__PURE__ */ p("div", { ref: c, className: "relative flex-1 min-h-0 w-full isolate", children: [
      /* @__PURE__ */ r("div", { ref: d, className: "relative z-0 w-full h-full" }),
      /* @__PURE__ */ r(
        "div",
        {
          role: "separator",
          "aria-orientation": "vertical",
          "aria-label": "Resize ChronoMap window",
          "aria-valuemin": 35,
          "aria-valuemax": 85,
          "aria-valuenow": b,
          tabIndex: 0,
          onPointerDown: P,
          onKeyDown: (y) => {
            y.key === "ArrowLeft" ? (y.preventDefault(), u(($) => Math.max(35, $ - 5))) : y.key === "ArrowRight" && (y.preventDefault(), u(($) => Math.min(85, $ + 5)));
          },
          style: { left: `${b}%` },
          title: "Drag to resize map window (or use Left/Right arrows)",
          className: `hidden lg:flex items-center justify-center absolute top-0 bottom-0 -translate-x-1/2 w-3 z-30 cursor-col-resize group focus-visible:outline-none ${w ? "bg-teal-500/20" : "hover:bg-teal-500/15"}`,
          children: /* @__PURE__ */ r(
            "div",
            {
              className: `w-1 h-12 rounded-full transition-colors ${w ? "bg-teal-700" : "bg-slate-400/80 group-hover:bg-teal-700"}`
            }
          )
        }
      )
    ] })
  ] }) : /* @__PURE__ */ r(
    re,
    {
      packageName: "@micropasts/chrono-manifest",
      label: "ChronoManifest",
      beat: t,
      viewState: a
    }
  ) : /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500", children: "Loading @micropasts/chrono-manifest…" });
}
const ta = {
  type: "chrono",
  label: "Chrono Map",
  packageName: "@micropasts/chrono-manifest",
  optional: !0,
  render(e) {
    return X.createElement(At, e);
  }
};
function ra({ beat: e, viewState: t, theme: a, onInteraction: i }) {
  const s = L(null), c = L(null), d = L({ viewState: t, onInteraction: i });
  d.current = { viewState: t, onInteraction: i };
  const [o, n] = z({ checked: !1, available: !1, tag: null });
  return q(() => {
    let l = !1;
    return ae("@micropasts/dicom-viewer", "micropasts-dicom-viewer").then((m) => {
      l || n({ checked: !0, ...m });
    }), () => {
      l = !0;
    };
  }, []), q(() => {
    var b, u;
    if (!o.available || !o.tag || !s.current) return;
    const l = document.createElement(o.tag);
    l.setAttribute("src", e.src || "synthetic://amphora"), l.setAttribute("theme", a === "light" ? "light" : "dark"), (b = d.current.viewState) != null && b.preset && l.setAttribute("preset", d.current.viewState.preset), (u = d.current.viewState) != null && u.mprLayout && l.setAttribute("layout", d.current.viewState.mprLayout), l.style.width = "100%", l.style.height = "100%", l.style.display = "block";
    const m = (w) => {
      var N;
      const { viewState: g, onInteraction: v } = d.current;
      v == null || v({ sliceIndex: ((N = w.detail) == null ? void 0 : N.axial) ?? (g == null ? void 0 : g.sliceIndex) });
    };
    l.addEventListener("slice-change", m);
    const h = s.current;
    return c.current = l, h.appendChild(l), () => {
      l.removeEventListener("slice-change", m), c.current === l && (c.current = null), l.parentNode === h && h.removeChild(l);
    };
  }, [o, e.src]), q(() => {
    const l = c.current;
    l && (l.setAttribute("theme", a === "light" ? "light" : "dark"), t != null && t.preset ? l.setAttribute("preset", t.preset) : l.removeAttribute("preset"), t != null && t.mprLayout ? l.setAttribute("layout", t.mprLayout) : l.removeAttribute("layout"));
  }, [a, t == null ? void 0 : t.preset, t == null ? void 0 : t.mprLayout]), o.checked ? o.available && o.tag ? /* @__PURE__ */ r("div", { ref: s, className: "w-full h-full" }) : /* @__PURE__ */ r(
    re,
    {
      packageName: "@micropasts/dicom-viewer",
      label: "DICOM CT Viewer",
      beat: e,
      viewState: t
    }
  ) : /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500", children: "Loading @micropasts/dicom-viewer…" });
}
const aa = {
  type: "dicom",
  label: "DICOM CT",
  packageName: "@micropasts/dicom-viewer",
  optional: !0,
  render(e) {
    return X.createElement(ra, e);
  }
};
function oa({ beat: e, viewState: t, theme: a, onInteraction: i }) {
  const s = L(null), [c, d] = z({ checked: !1, available: !1, tag: null });
  return q(() => {
    let o = !1;
    return ae("@micropasts/rti-viewer", "micropasts-rti-viewer").then((n) => {
      o || d({ checked: !0, ...n });
    }), () => {
      o = !0;
    };
  }, []), q(() => {
    if (!c.available || !c.tag || !s.current) return;
    const o = document.createElement(c.tag);
    o.setAttribute("src", e.src || ""), o.setAttribute("theme", a === "light" ? "light" : "dark"), t.shaderMode && o.setAttribute("mode", t.shaderMode), t.lightAzimuth !== void 0 && o.setAttribute("light-azimuth", String(t.lightAzimuth)), t.lightElevation !== void 0 && o.setAttribute("light-elevation", String(t.lightElevation)), o.style.width = "100%", o.style.height = "100%", o.style.display = "block";
    const n = () => {
      i == null || i({
        lightAzimuth: t.lightAzimuth ?? 38,
        lightElevation: t.lightElevation ?? 24,
        shaderMode: t.shaderMode || "default"
      });
    };
    o.addEventListener("pointerdown", n);
    const l = s.current;
    return l.appendChild(o), () => {
      o.removeEventListener("pointerdown", n), queueMicrotask(() => {
        o.parentNode === l && l.removeChild(o);
      });
    };
  }, [c, e.src, a, t.shaderMode, t.lightAzimuth, t.lightElevation]), c.checked ? c.available && c.tag ? /* @__PURE__ */ r("div", { ref: s, className: "w-full h-full" }) : /* @__PURE__ */ r(
    re,
    {
      packageName: "@micropasts/rti-viewer",
      label: "RTI Relighting Viewer",
      beat: e,
      viewState: t
    }
  ) : /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500", children: "Loading @micropasts/rti-viewer…" });
}
const ia = {
  type: "rti",
  label: "RTI",
  packageName: "@micropasts/rti-viewer",
  optional: !0,
  render(e) {
    return X.createElement(oa, e);
  }
};
function na({ term: e, definition: t }) {
  const [a, i] = z(!1);
  return /* @__PURE__ */ p("span", { className: "relative inline-block", children: [
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: (s) => {
          s.stopPropagation(), i((c) => !c);
        },
        "aria-expanded": a,
        className: "font-medium text-teal-800 underline decoration-dotted decoration-teal-600 underline-offset-2 hover:text-teal-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded",
        children: e
      }
    ),
    a && /* @__PURE__ */ p(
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
function le(e) {
  const t = /(\[\[[^|\]]+\|[^\]]+\]\]|!\[[^\]]*\]\([^)]+\)|\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  return String(e).split(t).map((i, s) => {
    if (!i) return null;
    if (i.startsWith("[[") && i.endsWith("]]")) {
      const c = i.match(/^\[\[([^|\]]+)\|([^\]]+)\]\]$/);
      if (c)
        return /* @__PURE__ */ r(na, { term: c[1].trim(), definition: c[2].trim() }, s);
    }
    if (i.startsWith("![")) {
      const c = i.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (c)
        return /* @__PURE__ */ p("figure", { className: "my-3", children: [
          /* @__PURE__ */ r(
            "img",
            {
              src: c[2],
              alt: c[1] || "Story illustration",
              loading: "lazy",
              className: "w-full max-h-64 object-cover rounded-md border border-slate-200 dark:border-slate-700 shadow-sm"
            }
          ),
          c[1] && /* @__PURE__ */ r("figcaption", { className: "mt-1 text-[11px] text-slate-500 dark:text-slate-400 italic", children: c[1] })
        ] }, s);
    }
    if (i.startsWith("[")) {
      const c = i.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (c)
        return /* @__PURE__ */ r(
          "a",
          {
            href: c[2],
            target: "_blank",
            rel: "noopener noreferrer",
            onClick: (d) => d.stopPropagation(),
            className: "text-amber-700 dark:text-amber-400 underline decoration-amber-500/50 hover:text-amber-600",
            children: c[1]
          },
          s
        );
    }
    return i.startsWith("**") && i.endsWith("**") ? /* @__PURE__ */ r("strong", { className: "font-semibold text-slate-900 dark:text-slate-100", children: i.slice(2, -2) }, s) : i.startsWith("*") && i.endsWith("*") ? /* @__PURE__ */ r("em", { className: "italic", children: i.slice(1, -1) }, s) : i.startsWith("`") && i.endsWith("`") ? /* @__PURE__ */ r(
      "code",
      {
        className: "px-1 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-[11px] font-mono text-amber-800 dark:text-amber-300",
        children: i.slice(1, -1)
      },
      s
    ) : i;
  });
}
function Et(e) {
  if (!e) return null;
  const t = String(e).split(/\r?\n/), a = [];
  let i = [];
  const s = (c) => {
    i.length > 0 && (a.push(
      /* @__PURE__ */ r("ul", { className: "list-disc pl-5 space-y-1 my-2", children: i.map((d, o) => /* @__PURE__ */ r("li", { children: le(d) }, o)) }, `${c}-ul`)
    ), i = []);
  };
  return t.forEach((c, d) => {
    const o = c.trim();
    if (!o) {
      s(d);
      return;
    }
    if (o.startsWith("- ") || o.startsWith("* ")) {
      i.push(o.slice(2));
      return;
    }
    s(d), o.startsWith("### ") ? a.push(
      /* @__PURE__ */ r("h4", { className: "text-sm font-semibold text-slate-900 dark:text-slate-100 mt-3 mb-1", children: le(o.slice(4)) }, d)
    ) : o.startsWith("## ") ? a.push(
      /* @__PURE__ */ r("h3", { className: "text-base font-semibold text-slate-900 dark:text-slate-100 mt-3 mb-1", children: le(o.slice(3)) }, d)
    ) : o.startsWith("# ") ? a.push(
      /* @__PURE__ */ r("h2", { className: "text-lg font-semibold text-slate-900 dark:text-slate-100 mt-3 mb-1", children: le(o.slice(2)) }, d)
    ) : o.startsWith("> ") ? a.push(
      /* @__PURE__ */ r(
        "blockquote",
        {
          className: "my-2 pl-3 border-l-2 border-amber-500/70 italic text-slate-600 dark:text-slate-300",
          children: le(o.slice(2))
        },
        d
      )
    ) : a.push(
      /* @__PURE__ */ r("p", { className: "my-1.5", children: le(o) }, d)
    );
  }), s("end"), a;
}
function sa(e) {
  if (!e || typeof e != "string") return null;
  const t = e.trim(), a = t.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/i
  );
  if (a)
    return `https://www.youtube-nocookie.com/embed/${a[1]}`;
  const i = t.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  return i ? `https://player.vimeo.com/video/${i[1]}` : null;
}
function Ct({ item: e, fallbackAlt: t = "Story media", compact: a = !1 }) {
  if (!(e != null && e.src)) return null;
  if (e.type === "video") {
    const i = sa(e.src);
    return i ? /* @__PURE__ */ r("div", { className: "relative w-full aspect-video rounded overflow-hidden bg-slate-900", children: /* @__PURE__ */ r(
      "iframe",
      {
        src: i,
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
        className: `w-full rounded bg-black ${a ? "max-h-48" : "max-h-80"}`,
        src: e.src
      }
    );
  }
  return e.type === "audio" ? /* @__PURE__ */ r("audio", { controls: !0, className: `w-full ${a ? "h-8" : ""}`, src: e.src }) : /* @__PURE__ */ r(
    "img",
    {
      src: e.src,
      alt: e.alt || e.caption || t,
      loading: "lazy",
      className: `w-full rounded ${a ? "max-h-48 object-cover" : "max-h-96 object-contain"}`
    }
  );
}
function la({ beat: e, activeLang: t = "en" }) {
  const a = Array.isArray(e.media) ? e.media : [], i = C(e.chapterTitle, t) || "Editorial Narrative Panel", s = C(e.title, t), c = C(e.narrative, t);
  return /* @__PURE__ */ p("div", { className: "w-full h-full overflow-y-auto overscroll-contain story-scroll bg-slate-50 relative flex justify-center", children: [
    e.coverImage && /* @__PURE__ */ p("div", { className: "absolute inset-0 pointer-events-none", children: [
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
    /* @__PURE__ */ p("article", { className: "relative z-10 max-w-2xl w-full p-6 sm:p-10 space-y-6 my-auto", children: [
      /* @__PURE__ */ p("header", { className: "space-y-2 border-b border-slate-200 pb-4", children: [
        /* @__PURE__ */ r("span", { className: "text-[11px] font-mono uppercase tracking-wider text-teal-800 font-semibold", children: i }),
        /* @__PURE__ */ r("h2", { className: "text-2xl sm:text-3xl font-bold text-slate-900", children: s })
      ] }),
      c && /* @__PURE__ */ r("div", { className: "text-base leading-relaxed text-slate-700", children: Et(c) }),
      a.length > 0 && /* @__PURE__ */ r("div", { className: "space-y-4", children: a.map((d, o) => /* @__PURE__ */ p(
        "figure",
        {
          className: "rounded-lg border border-slate-200 bg-white p-3 shadow-sm",
          children: [
            /* @__PURE__ */ r(Ct, { item: d, fallbackAlt: e.title }),
            d.caption && /* @__PURE__ */ r("figcaption", { className: "mt-2 text-xs text-slate-600", children: d.caption })
          ]
        },
        o
      )) })
    ] })
  ] });
}
const ca = {
  type: "narrative",
  label: "Narrative",
  packageName: "",
  optional: !1,
  render(e) {
    return X.createElement(la, e);
  }
};
function da({ beat: e, onInteraction: t }) {
  var l, m, h, b;
  const [a, i] = z(50), s = ((l = e.compare) == null ? void 0 : l.leftSrc) || e.src || "", c = ((m = e.compare) == null ? void 0 : m.rightSrc) || "", d = ((h = e.compare) == null ? void 0 : h.leftLabel) || "Before", o = ((b = e.compare) == null ? void 0 : b.rightLabel) || "After", n = (u) => {
    const w = Math.max(0, Math.min(100, Number(u)));
    i(w), t == null || t({ compareSplit: w });
  };
  return /* @__PURE__ */ p("div", { className: "w-full h-full flex flex-col justify-between p-4 bg-slate-100 select-none overflow-hidden", children: [
    /* @__PURE__ */ p("div", { className: "flex-1 min-h-0 rounded-lg border border-slate-300 bg-slate-900 relative overflow-hidden flex items-center justify-center", children: [
      c ? /* @__PURE__ */ r(
        "img",
        {
          src: c,
          alt: o,
          className: "absolute inset-0 w-full h-full object-contain pointer-events-none"
        }
      ) : /* @__PURE__ */ r("div", { className: "text-xs font-mono text-slate-400", children: "No right comparison image set" }),
      s && /* @__PURE__ */ r(
        "div",
        {
          className: "absolute inset-0 overflow-hidden pointer-events-none",
          style: { clipPath: `inset(0 ${100 - a}% 0 0)` },
          children: /* @__PURE__ */ r(
            "img",
            {
              src: s,
              alt: d,
              className: "w-full h-full object-contain"
            }
          )
        }
      ),
      /* @__PURE__ */ r(
        "div",
        {
          className: "absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.6)] pointer-events-none",
          style: { left: `${a}%` }
        }
      ),
      /* @__PURE__ */ r("span", { className: "absolute top-3 left-3 px-2 py-0.5 rounded bg-slate-900/80 text-white text-[11px] font-mono", children: d }),
      /* @__PURE__ */ r("span", { className: "absolute top-3 right-3 px-2 py-0.5 rounded bg-slate-900/80 text-white text-[11px] font-mono", children: o }),
      /* @__PURE__ */ r(
        "input",
        {
          type: "range",
          min: 0,
          max: 100,
          value: a,
          "aria-label": `Compare ${d} and ${o}`,
          onChange: (u) => n(u.target.value),
          className: "absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        }
      )
    ] }),
    /* @__PURE__ */ p("div", { className: "mt-2.5 flex items-center justify-between gap-3 text-xs text-slate-700", children: [
      /* @__PURE__ */ p("span", { className: "font-medium", children: [
        d,
        " vs. ",
        o
      ] }),
      /* @__PURE__ */ p("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ r(
          "input",
          {
            type: "range",
            min: 0,
            max: 100,
            value: a,
            "aria-label": "Comparison curtain position",
            onChange: (u) => n(u.target.value),
            className: "w-32 accent-teal-700"
          }
        ),
        /* @__PURE__ */ p("span", { className: "font-mono text-[11px] w-9 text-right", children: [
          a,
          "%"
        ] })
      ] })
    ] })
  ] });
}
const ua = {
  type: "compare",
  label: "Compare",
  packageName: "",
  optional: !1,
  render(e) {
    return X.createElement(da, e);
  }
}, ct = {
  "bottom-right": "bottom-4 right-4 sm:bottom-6 sm:right-6 text-left",
  "bottom-left": "bottom-4 left-4 sm:bottom-6 sm:left-6 text-left",
  "bottom-center": "bottom-4 left-1/2 -translate-x-1/2 sm:bottom-6 text-center",
  "top-left": "top-4 left-4 sm:top-6 sm:left-6 text-left",
  center: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
};
function pa({ beat: e, viewState: t = {}, activeLang: a = "en" }) {
  var b, u;
  const i = e.src || e.coverImage || ((u = (b = e.media) == null ? void 0 : b[0]) == null ? void 0 : u.src) || "", s = C(t.alt, a) || C(e.caption, a) || C(e.title, a) || "Exhibition image", c = C(t.overlayTitle, a) || "", d = C(e.caption, a) || C(t.overlayCaption, a) || "", o = C(t.overlayCredit, a) || "", n = t.imageFit === "cover" ? "object-cover" : "object-contain", l = ct[t.captionPosition] ? t.captionPosition : "bottom-right", m = t.captionTheme === "light", h = !!(c || d || o);
  return i ? /* @__PURE__ */ p("figure", { className: "relative w-full h-full overflow-hidden bg-slate-950", children: [
    /* @__PURE__ */ r(
      "img",
      {
        src: i,
        alt: s,
        className: `w-full h-full ${n} block select-none`
      }
    ),
    h && !m && /* @__PURE__ */ r(
      "div",
      {
        "aria-hidden": "true",
        className: "pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent"
      }
    ),
    h && /* @__PURE__ */ p(
      "figcaption",
      {
        className: `absolute z-10 max-w-md w-[calc(100%-2rem)] sm:w-auto rounded-xl px-4 py-3.5 shadow-2xl transition-all ${ct[l]} ${m ? "bg-white border-2 border-slate-300 text-slate-900" : "bg-slate-950/88 border border-white/20 text-white backdrop-blur-md"}`,
        children: [
          c && /* @__PURE__ */ r(
            "h3",
            {
              className: `text-sm sm:text-base font-bold tracking-tight leading-snug mb-1 ${m ? "text-slate-950" : "text-white"}`,
              children: c
            }
          ),
          d && /* @__PURE__ */ r(
            "p",
            {
              className: `text-xs sm:text-sm leading-relaxed ${m ? "text-slate-800" : "text-slate-100"}`,
              children: d
            }
          ),
          o && /* @__PURE__ */ r(
            "p",
            {
              className: `mt-1.5 text-[11px] font-mono ${m ? "text-slate-600" : "text-teal-300"}`,
              children: o
            }
          )
        ]
      }
    )
  ] }) : /* @__PURE__ */ r("div", { className: "w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-900 text-slate-300", children: /* @__PURE__ */ p("div", { className: "max-w-sm rounded-xl border border-slate-700 bg-slate-950/90 p-6 space-y-2.5 shadow-lg", children: [
    /* @__PURE__ */ r("div", { className: "w-10 h-10 rounded-lg bg-teal-500/15 border border-teal-400/30 text-teal-300 flex items-center justify-center mx-auto", children: /* @__PURE__ */ r(cr, { className: "w-5 h-5", "aria-hidden": "true" }) }),
    /* @__PURE__ */ r("h3", { className: "text-sm font-semibold text-white", children: "Image Section" }),
    /* @__PURE__ */ p("p", { className: "text-xs text-slate-400 leading-relaxed", children: [
      "Add an image URL (",
      /* @__PURE__ */ r("code", { className: "font-mono", children: ".jpg" }),
      ", ",
      /* @__PURE__ */ r("code", { className: "font-mono", children: ".png" }),
      ", ",
      /* @__PURE__ */ r("code", { className: "font-mono", children: ".webp" }),
      ") and an overlaid caption in Story Builder."
    ] })
  ] }) });
}
const ha = {
  type: "image",
  label: "Image",
  packageName: "",
  optional: !1,
  render(e) {
    return X.createElement(pa, e);
  }
};
function ma({ beat: e, viewState: t = {}, theme: a, activeLang: i = "en", onInteraction: s }) {
  var u, w;
  const c = L(null), d = L(null), [o, n] = z({ checked: !1, available: !1, mod: null });
  q(() => {
    let g = !1;
    return ae("@micropasts/splat-viewer", null).then((v) => {
      g || n({ checked: !0, ...v });
    }).catch(() => {
      g || n({ checked: !0, available: !1, mod: null });
    }), () => {
      g = !0;
    };
  }, []);
  const l = ((u = o.mod) == null ? void 0 : u.SplatViewer) || ((w = o.mod) == null ? void 0 : w.default) || null, m = C(e.title, i) || "Gaussian Splat", h = C(t.subtitle, i) || C(e.caption, i) || "", b = t.mmPerUnit !== void 0 && t.mmPerUnit !== null && t.mmPerUnit !== "" ? Number(t.mmPerUnit) : null;
  return q(() => {
    var P;
    if (!o.available || !l || !c.current) return;
    const g = c.current, v = g.shadowRoot || g.attachShadow({ mode: "open" });
    let N = v.querySelector("style[data-splat-styles]");
    N || (N = document.createElement("style"), N.setAttribute("data-splat-styles", "true"), v.appendChild(N)), N.textContent = `:host { display: block; width: 100%; height: 100%; }
${((P = o.mod) == null ? void 0 : P.__styles) || ""}`;
    let k = v.querySelector("div[data-splat-mount]");
    k || (k = document.createElement("div"), k.setAttribute("data-splat-mount", "true"), k.style.width = "100%", k.style.height = "100%", k.style.display = "block", k.style.position = "relative", v.appendChild(k)), d.current || (d.current = pt(k)), d.current.render(
      X.createElement(l, {
        key: `${e.id}:${e.src || ""}`,
        splatUrl: e.src || void 0,
        title: m,
        subtitle: h,
        badge: t.badge || "SPLAT",
        paged: typeof t.paged == "boolean" ? t.paged : void 0,
        mmPerUnit: Number.isFinite(b) ? b : null,
        measureUnit: t.measureUnit || "mm",
        showScaleBar: !!b,
        enableDeepLink: !1,
        enableLocalFiles: !1,
        showThemeToggle: !1,
        enableFullscreen: !1,
        initialTheme: a === "light" ? "light" : "dark",
        onError: (y) => {
          console.warn("[story-viewer] SplatViewer load error:", y);
        }
      })
    );
    const E = () => {
      s == null || s({
        camera: t.camera || void 0,
        mmPerUnit: b ?? void 0
      });
    };
    return g.addEventListener("pointerdown", E), () => {
      g.removeEventListener("pointerdown", E);
    };
  }, [
    o,
    l,
    e.id,
    e.src,
    m,
    h,
    t.badge,
    t.paged,
    b,
    t.measureUnit,
    a
  ]), q(() => () => {
    const g = d.current;
    d.current = null, g && queueMicrotask(() => g.unmount());
  }, []), o.checked ? o.available && l ? /* @__PURE__ */ r("div", { ref: c, className: "w-full h-full block relative" }) : /* @__PURE__ */ r(
    re,
    {
      packageName: "@micropasts/splat-viewer",
      label: "Gaussian Splat 3D Viewer",
      beat: e,
      viewState: t
    }
  ) : /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500", children: "Loading @micropasts/splat-viewer…" });
}
const ga = {
  type: "splat",
  label: "Splat 3D",
  packageName: "@micropasts/splat-viewer",
  optional: !0,
  render(e) {
    return X.createElement(ma, e);
  }
}, Ae = /* @__PURE__ */ new Map(), Mt = /* @__PURE__ */ new Map();
function La(e, t) {
  e && typeof t == "function" && Mt.set(e, t);
}
function Z(e, t) {
  if (!e || typeof e != "string")
    throw new Error("registerAdapter: type must be a non-empty string.");
  if (!t || typeof t.render != "function")
    throw new Error(`registerAdapter("${e}"): adapter must define a render() function.`);
  Ae.set(e.toLowerCase(), {
    type: e.toLowerCase(),
    label: t.label || e.toUpperCase(),
    packageName: t.packageName || "",
    optional: !!t.optional,
    ...t
  });
}
function Tt(e) {
  return e && Ae.get(String(e).toLowerCase()) || null;
}
function Ba(e) {
  return e ? Ae.has(String(e).toLowerCase()) : !1;
}
function qa() {
  return Array.from(Ae.values());
}
async function ae(e, t) {
  if (typeof customElements < "u" && t && customElements.get(t))
    return { available: !0, via: "custom-element", tag: t, mod: null };
  const a = Mt.get(e);
  if (a)
    try {
      const i = await a();
      return { available: !0, via: "loader", tag: t || null, mod: i };
    } catch {
    }
  try {
    const i = await import(
      /* @vite-ignore */
      e
    );
    return { available: !0, via: "esm", tag: t || null, mod: i };
  } catch {
    return { available: !1, via: null, tag: t || null, mod: null };
  }
}
Z("iiif", Ur);
Z("glb", Yr);
Z("linked-art", Jr);
Z("provenance", Qr);
Z("chrono", ta);
Z("dicom", aa);
Z("rti", ia);
Z("narrative", ca);
Z("compare", ua);
Z("image", ha);
Z("splat", ga);
function ba(e) {
  const t = L(null), [a, i] = z(!1), s = G(() => {
    t.current && (t.current.pause(), t.current.currentTime = 0), i(!1);
  }, []);
  q(() => {
    s();
  }, [e == null ? void 0 : e.src, e == null ? void 0 : e.label, s]);
  const c = G(() => {
    if (e) {
      if (a) {
        s();
        return;
      }
      if (e.src) {
        try {
          (!t.current || t.current.src !== e.src) && (t.current = new Audio(e.src), t.current.onended = () => i(!1), t.current.onerror = () => i(!1)), t.current.play().then(
            () => i(!0),
            () => i(!1)
          );
        } catch {
          i(!1);
        }
        return;
      }
      try {
        const d = window.AudioContext || window.webkitAudioContext;
        if (!d) return;
        const o = new d(), n = o.createOscillator(), l = o.createGain();
        n.type = "sine", n.frequency.setValueAtTime(528, o.currentTime), l.gain.setValueAtTime(1e-3, o.currentTime), l.gain.exponentialRampToValueAtTime(0.08, o.currentTime + 0.05), l.gain.exponentialRampToValueAtTime(1e-3, o.currentTime + 0.65), n.connect(l), l.connect(o.destination), n.start(), n.stop(o.currentTime + 0.7), i(!0), setTimeout(() => {
          i(!1), o.close().catch(() => {
          });
        }, 720);
      } catch {
        i(!1);
      }
    }
  }, [e, a, s]);
  return q(() => () => s(), [s]), { isPlayingAudio: a, toggleAudio: c, stopAudio: s };
}
const fa = {
  iiif: "text-teal-900 bg-teal-50 border border-teal-300",
  glb: "text-emerald-900 bg-emerald-50 border border-emerald-300",
  "linked-art": "text-violet-900 bg-violet-50 border border-violet-300",
  provenance: "text-sky-900 bg-sky-50 border border-sky-300",
  chrono: "text-cyan-900 bg-cyan-50 border border-cyan-300",
  dicom: "text-indigo-900 bg-indigo-50 border border-indigo-300",
  rti: "text-amber-900 bg-amber-50 border border-amber-300",
  narrative: "text-rose-900 bg-rose-50 border border-rose-300",
  image: "text-sky-900 bg-sky-50 border border-sky-300",
  splat: "text-fuchsia-900 bg-fuchsia-50 border border-fuchsia-300"
};
function wa({
  beat: e,
  isActive: t,
  registerRef: a,
  onSelect: i,
  isFolio: s,
  activeLang: c = "en",
  onFocusHotspot: d,
  activeHotspotId: o = null,
  onClearHotspot: n,
  manifestHotspots: l = []
}) {
  var F, j, U, V, O, T;
  const [m, h] = z(!1), [b, u] = z(!1), { isPlayingAudio: w, toggleAudio: g } = ba(e.audioCue), v = Tt(e.viewer), N = fa[e.viewer] || "text-slate-900 bg-slate-100 border border-slate-300", k = C(e.title, c), E = C(e.narrative, c), P = e.viewer === "narrative", y = P ? Dr(E, 145) : "", $ = !P && E.length > 300, S = $ && !m ? `${E.slice(0, 300).trim()}…` : E;
  return /* @__PURE__ */ p(
    "article",
    {
      ref: a,
      part: t ? "card active" : "card",
      "data-beat-id": e.id,
      onClick: i,
      tabIndex: 0,
      onKeyDown: (M) => {
        (M.key === "Enter" || M.key === " ") && (M.preventDefault(), i());
      },
      "aria-current": t ? "step" : void 0,
      className: s ? `pointer-events-auto max-w-lg rounded-lg border p-4 sm:p-5 transition-all cursor-pointer shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${t ? "border-teal-700 bg-white ring-2 ring-teal-700/25 shadow-xl" : "border-slate-300 bg-white/95 hover:bg-white hover:border-slate-400"}` : `pl-4 pr-3 py-3.5 border-l-4 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${t ? "border-l-teal-700 bg-white shadow-sm rounded-r-md" : "border-l-slate-300 hover:border-l-slate-500 bg-white/95 hover:bg-white"}`,
      children: [
        /* @__PURE__ */ p("div", { className: "flex items-center justify-between gap-2 mb-1.5", children: [
          /* @__PURE__ */ r(
            "span",
            {
              className: `inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-semibold uppercase tracking-wider ${N}`,
              children: (v == null ? void 0 : v.label) || e.viewer
            }
          ),
          /* @__PURE__ */ r("span", { className: "text-[11px] font-mono text-slate-700 font-medium", children: vt(e.globalIndex) })
        ] }),
        /* @__PURE__ */ r("h3", { className: "text-base sm:text-lg font-semibold text-slate-950 leading-snug", children: k }),
        E && /* @__PURE__ */ r("div", { className: "mt-2 text-sm leading-relaxed text-slate-800", children: P ? /* @__PURE__ */ r("p", { className: "text-slate-700", children: y }) : /* @__PURE__ */ p(ke, { children: [
          /* @__PURE__ */ r("div", { children: Et(S) }),
          $ && /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: (M) => {
                M.stopPropagation(), h((I) => !I);
              },
              className: "mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-teal-800 hover:text-teal-950 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded",
              children: m ? /* @__PURE__ */ p(ke, { children: [
                "Show less ",
                /* @__PURE__ */ r(Re, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
              ] }) : /* @__PURE__ */ p(ke, { children: [
                "Read full note ",
                /* @__PURE__ */ r($e, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
              ] })
            }
          )
        ] }) }),
        !P && ((F = e.media) == null ? void 0 : F.length) > 0 && /* @__PURE__ */ r("div", { className: "mt-3 space-y-2.5", onClick: (M) => M.stopPropagation(), children: e.media.map((M, I) => /* @__PURE__ */ p(
          "figure",
          {
            className: "rounded-md border border-slate-200 bg-slate-50 p-2",
            children: [
              /* @__PURE__ */ r(Ct, { item: M, fallbackAlt: k, compact: !0 }),
              M.caption && /* @__PURE__ */ r("figcaption", { className: "mt-1.5 text-xs text-slate-600", children: C(M.caption, c) })
            ]
          },
          I
        )) }),
        !!((j = e.audioCue) != null && j.src && String(e.audioCue.src).trim()) && /* @__PURE__ */ p("div", { className: "mt-3 space-y-2", onClick: (M) => M.stopPropagation(), children: [
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              onClick: () => g(),
              "aria-pressed": w,
              className: `inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${w ? "border-teal-700 bg-teal-700 text-white" : "border-slate-300 bg-white text-slate-800 hover:bg-slate-100"}`,
              children: [
                w ? /* @__PURE__ */ r(Cr, { className: "w-3.5 h-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ r(Er, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
                /* @__PURE__ */ r("span", { children: C(e.audioCue.label, c) || "Audio cue" })
              ]
            }
          ),
          e.audioCue.transcript && /* @__PURE__ */ p("details", { className: "text-xs rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5", children: [
            /* @__PURE__ */ r("summary", { className: "cursor-pointer font-medium text-teal-800 hover:text-teal-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded", children: "Audio transcript" }),
            /* @__PURE__ */ r("p", { className: "mt-1.5 text-slate-700 leading-relaxed whitespace-pre-line", children: C(e.audioCue.transcript, c) })
          ] })
        ] }),
        (((U = e.hotspots) == null ? void 0 : U.length) > 0 || l.length > 0) && (() => {
          const M = [...e.hotspots || [], ...l], I = t ? M.find((_, x) => (_.id || `${e.id}-hs-${x}`) === o) : null;
          return /* @__PURE__ */ p("div", { className: "mt-3 space-y-2", onClick: (_) => _.stopPropagation(), children: [
            /* @__PURE__ */ p("span", { className: "font-mono uppercase tracking-wider text-[10px] font-semibold text-teal-800 block", children: [
              l.length > 0 ? "Annotations" : "Hotspots",
              " (",
              M.length,
              ")"
            ] }),
            /* @__PURE__ */ r("div", { className: "flex flex-wrap gap-1.5", children: M.map((_, x) => {
              const D = _.id || `${e.id}-hs-${x}`, K = C(_.label, c), W = _.fullText || K, oe = t && o === D;
              return /* @__PURE__ */ p(
                "button",
                {
                  type: "button",
                  "aria-pressed": oe,
                  title: W,
                  onClick: () => {
                    t || i(), d == null || d(_.viewState, e.id, {
                      highlight: !0,
                      id: D,
                      label: K,
                      fullText: W
                    });
                  },
                  className: `inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-medium text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${oe ? "bg-teal-700 border-teal-700 text-white" : "bg-teal-50 hover:bg-teal-100 border-teal-300 text-teal-900"}`,
                  children: [
                    /* @__PURE__ */ r(
                      et,
                      {
                        className: `w-3 h-3 shrink-0 ${oe ? "text-teal-100" : "text-teal-700"}`,
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ p("span", { className: "truncate max-w-[240px]", children: [
                      x + 1,
                      ". ",
                      K
                    ] })
                  ]
                },
                D
              );
            }) }),
            I && /* @__PURE__ */ p("div", { className: "rounded-md border border-teal-300 bg-teal-50/80 p-2.5 text-xs text-slate-800 flex items-start justify-between gap-2", children: [
              /* @__PURE__ */ r("p", { className: "leading-relaxed", children: I.fullText || C(I.label, c) }),
              /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  onClick: () => n == null ? void 0 : n(),
                  "aria-label": "Hide annotation highlight",
                  title: "Hide annotation",
                  className: "p-0.5 rounded text-teal-800 hover:bg-teal-100 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
                  children: /* @__PURE__ */ r(ge, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
                }
              )
            ] })
          ] });
        })(),
        (((V = e.prompt) == null ? void 0 : V.question) || ((O = e.prompt) == null ? void 0 : O.focusViewState)) && /* @__PURE__ */ p(
          "div",
          {
            className: "mt-3 rounded-lg border border-amber-300 bg-amber-50/70 p-3 space-y-2",
            onClick: (M) => M.stopPropagation(),
            children: [
              /* @__PURE__ */ p("div", { className: "flex items-start gap-2", children: [
                /* @__PURE__ */ r(or, { className: "w-4 h-4 text-amber-700 shrink-0 mt-0.5", "aria-hidden": "true" }),
                /* @__PURE__ */ p("div", { className: "text-xs text-slate-800", children: [
                  /* @__PURE__ */ r("span", { className: "font-semibold text-amber-900 uppercase tracking-wider text-[10px] font-mono block mb-0.5", children: "Look Closer" }),
                  e.prompt.question && /* @__PURE__ */ r("p", { className: "font-medium", children: C(e.prompt.question, c) })
                ] })
              ] }),
              /* @__PURE__ */ p("div", { className: "flex flex-wrap items-center gap-2", children: [
                e.prompt.answer && /* @__PURE__ */ r(
                  "button",
                  {
                    type: "button",
                    onClick: () => u((M) => !M),
                    className: "px-2.5 py-1 rounded bg-white hover:bg-amber-100 border border-amber-300 text-amber-950 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
                    children: b ? "Hide Curator Note" : "Reveal Answer"
                  }
                ),
                e.prompt.focusViewState && /* @__PURE__ */ p(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      t || i(), d == null || d(e.prompt.focusViewState, e.id, { highlight: !0 });
                    },
                    className: "inline-flex items-center gap-1 px-2.5 py-1 rounded bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
                    children: [
                      /* @__PURE__ */ r(et, { className: "w-3 h-3", "aria-hidden": "true" }),
                      /* @__PURE__ */ r("span", { children: "Show on Stage" })
                    ]
                  }
                )
              ] }),
              b && e.prompt.answer && /* @__PURE__ */ r("p", { className: "text-xs text-slate-700 leading-relaxed pt-1 border-t border-amber-200", children: C(e.prompt.answer, c) })
            ]
          }
        ),
        ((T = e.citations) == null ? void 0 : T.length) > 0 && /* @__PURE__ */ r("ul", { className: "mt-3 pt-2 border-t border-slate-200 flex flex-wrap gap-2.5", children: e.citations.map((M, I) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ p(
          "a",
          {
            href: M.url || "#",
            target: "_blank",
            rel: "noopener noreferrer",
            onClick: (_) => _.stopPropagation(),
            className: "inline-flex items-center gap-1 text-xs font-medium text-teal-800 hover:text-teal-950 underline decoration-teal-600/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded",
            children: [
              /* @__PURE__ */ r("span", { children: M.label || M.url }),
              /* @__PURE__ */ r(qe, { className: "w-3 h-3", "aria-hidden": "true" })
            ]
          }
        ) }, I)) })
      ]
    }
  );
}
function xe({
  story: e,
  beats: t,
  activeBeatId: a,
  activeBeatIndex: i,
  railRef: s,
  registerCardRef: c,
  onSelectBeat: d,
  layout: o,
  activeLang: n = "en",
  onFocusHotspot: l,
  activeHotspotId: m = null,
  onClearHotspot: h,
  manifestHotspotsByBeat: b = {}
}) {
  var v, N;
  const u = t.length > 0 ? Math.round((i + 1) / t.length * 100) : 0, w = o === "folio", g = (k) => k.beats.map((E) => {
    const P = t.find((y) => y.id === E.id) || E;
    return /* @__PURE__ */ r(
      wa,
      {
        beat: P,
        isActive: E.id === a,
        registerRef: c(E.id),
        onSelect: () => d(E.id),
        activeLang: n,
        onFocusHotspot: l,
        activeHotspotId: m,
        onClearHotspot: h,
        manifestHotspots: b[E.id] || [],
        isFolio: w
      },
      E.id
    );
  });
  return w ? /* @__PURE__ */ r(
    "nav",
    {
      ref: s,
      part: "rail",
      "aria-label": "Long-form Folio narrative",
      className: "h-full overflow-y-auto overscroll-contain story-scroll px-3 sm:px-6 py-4 lg:py-8 pointer-events-auto",
      children: /* @__PURE__ */ p("div", { className: "space-y-4 lg:space-y-[26vh] pb-12 lg:pb-[36vh]", children: [
        /* @__PURE__ */ p("header", { className: "pointer-events-auto rounded-lg border border-slate-300 bg-white p-4 sm:p-6 shadow-xl space-y-2.5", children: [
          /* @__PURE__ */ r("p", { className: "text-[11px] font-mono uppercase tracking-wider text-teal-800 font-semibold", children: (e == null ? void 0 : e.institution) || "Digital Exhibition" }),
          /* @__PURE__ */ r("h2", { className: "text-xl sm:text-2xl font-bold tracking-tight text-slate-950 leading-tight", children: C(e == null ? void 0 : e.title, n) }),
          (e == null ? void 0 : e.subtitle) && /* @__PURE__ */ r("p", { className: "text-xs sm:text-sm leading-relaxed text-slate-800", children: C(e.subtitle, n) }),
          /* @__PURE__ */ p("div", { className: "pt-2 flex items-center justify-between text-xs font-mono text-slate-700 border-t border-slate-200", children: [
            /* @__PURE__ */ r("span", { children: (e == null ? void 0 : e.author) || "Curatorial Team" }),
            /* @__PURE__ */ r("span", { children: "Scroll narrative ↓" })
          ] })
        ] }),
        (v = e == null ? void 0 : e.chapters) == null ? void 0 : v.map((k) => /* @__PURE__ */ p("section", { className: "space-y-3 lg:space-y-[28vh]", children: [
          /* @__PURE__ */ r("div", { className: "pointer-events-auto inline-block px-3.5 py-1.5 rounded-md border border-slate-300 bg-white shadow-md", children: /* @__PURE__ */ r("h2", { className: "text-xs font-mono font-bold uppercase tracking-wider text-teal-900", children: C(k.title, n) }) }),
          g(k)
        ] }, k.id))
      ] })
    }
  ) : /* @__PURE__ */ p(
    "nav",
    {
      ref: s,
      part: "rail",
      "aria-label": "Story narrative rail",
      className: `h-full overflow-y-auto overscroll-contain story-scroll p-4 sm:p-5 space-y-5 ${o === "overlay" ? "bg-white" : "bg-slate-50"}`,
      children: [
        /* @__PURE__ */ p("div", { className: "space-y-2.5 pb-3 border-b border-slate-200", children: [
          (e == null ? void 0 : e.subtitle) && /* @__PURE__ */ r("p", { className: "text-xs leading-relaxed text-slate-700", children: C(e.subtitle, n) }),
          /* @__PURE__ */ r(
            "div",
            {
              className: "w-full h-1.5 rounded-full bg-slate-200 overflow-hidden",
              role: "progressbar",
              "aria-valuenow": u,
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-label": "Reading progress",
              children: /* @__PURE__ */ r(
                "div",
                {
                  className: "h-full bg-teal-700 transition-all duration-300",
                  style: { width: `${u}%` }
                }
              )
            }
          )
        ] }),
        (N = e == null ? void 0 : e.chapters) == null ? void 0 : N.map((k) => /* @__PURE__ */ p("section", { className: "space-y-3", children: [
          /* @__PURE__ */ r("div", { className: "sticky top-0 z-10 py-1.5 bg-slate-50/95 backdrop-blur-sm border-b border-slate-200", children: /* @__PURE__ */ r("h2", { className: "text-[11px] font-mono font-bold uppercase tracking-wider text-teal-800", children: C(k.title, n) }) }),
          /* @__PURE__ */ r("div", { className: "space-y-2.5", children: g(k) })
        ] }, k.id))
      ]
    }
  );
}
const ya = /* @__PURE__ */ new Set(["iiif", "glb", "chrono", "image", "splat"]);
function xa({ beat: e }) {
  return /* @__PURE__ */ r("div", { className: "w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-100 dark:bg-slate-900", children: /* @__PURE__ */ p("div", { className: "max-w-md rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 p-6 space-y-3 shadow-sm", children: [
    /* @__PURE__ */ r("div", { className: "w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 flex items-center justify-center mx-auto", children: /* @__PURE__ */ r(ar, { className: "w-5 h-5" }) }),
    /* @__PURE__ */ p("h3", { className: "text-sm font-semibold text-slate-900 dark:text-slate-100", children: [
      "Viewer adapter “",
      e.viewer,
      "” not registered"
    ] }),
    e.caption && /* @__PURE__ */ r("p", { className: "text-xs text-slate-600 dark:text-slate-400", children: e.caption }),
    e.sourceUrl && /* @__PURE__ */ p(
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
function va({
  story: e,
  beat: t,
  viewState: a,
  theme: i,
  mode: s,
  layout: c,
  activeLang: d = "en",
  onInteraction: o,
  onManifestHotspots: n
}) {
  if (!t)
    return /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-slate-500 text-sm", children: "No story beat selected." });
  const l = Tt(t.viewer), m = c === "folio" && !ya.has(t.viewer);
  return /* @__PURE__ */ r(
    "div",
    {
      part: "stage",
      className: `w-full h-full transition-opacity duration-300 bg-slate-100 dark:bg-slate-900 ${m ? "lg:pl-[440px] xl:pl-[480px]" : ""}`,
      "aria-label": `Stage viewer: ${(l == null ? void 0 : l.label) || t.viewer}`,
      children: l ? l.render({
        story: e,
        beat: t,
        viewState: a,
        theme: i,
        mode: s,
        activeLang: d,
        onInteraction: o,
        onManifestHotspots: n
      }) : /* @__PURE__ */ r(xa, { beat: t })
    },
    t.viewer
  );
}
function Fa({ mode: e, onReturnToNarrative: t }) {
  return e !== "freeform" ? null : /* @__PURE__ */ p(
    "div",
    {
      role: "status",
      "aria-live": "polite",
      className: "w-full px-4 py-1.5 border-b border-teal-200 bg-teal-50/95 text-slate-800 flex items-center justify-between gap-3 shrink-0 z-20",
      children: [
        /* @__PURE__ */ p("span", { className: "flex items-center gap-1.5 text-xs font-medium text-teal-800", children: [
          /* @__PURE__ */ r(mt, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }),
          /* @__PURE__ */ r("span", { children: "Freeform Explore — stage unlocked from narrative" })
        ] }),
        /* @__PURE__ */ p(
          "button",
          {
            type: "button",
            onClick: t,
            className: "flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition-colors shrink-0 focus:outline-none focus:ring-2 focus:ring-teal-500",
            children: [
              /* @__PURE__ */ r(xr, { className: "w-3 h-3" }),
              "Return to narrative"
            ]
          }
        )
      ]
    }
  );
}
function ka({ timeline: e, beats: t, activeBeat: a, activeLang: i = "en", onSelectBeat: s }) {
  const [c, d] = z(!1), [o, n] = z(!1), l = e == null ? void 0 : e.events;
  if (!Array.isArray(l) || l.length === 0) return null;
  const { activeEventId: m, activeEvent: h } = Lr(e, a), b = (u) => {
    const w = _e(t, u);
    w && (s == null || s(w.id), d(!1));
  };
  return /* @__PURE__ */ p(
    "section",
    {
      part: "timeline",
      "aria-label": "Provenance timeline synchronization",
      className: "border-t border-slate-200 bg-white shrink-0",
      children: [
        /* @__PURE__ */ p("div", { className: "md:hidden", children: [
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              onClick: () => d((u) => !u),
              "aria-expanded": c,
              className: "w-full px-3 py-2 flex items-center justify-between gap-2 text-xs text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-700",
              children: [
                /* @__PURE__ */ p("span", { className: "flex items-center gap-1.5 min-w-0", children: [
                  /* @__PURE__ */ r(Ze, { className: "w-3.5 h-3.5 text-teal-700 shrink-0", "aria-hidden": "true" }),
                  /* @__PURE__ */ r("span", { className: "font-mono text-[11px] font-semibold text-teal-800 shrink-0", children: h == null ? void 0 : h.date }),
                  /* @__PURE__ */ r("span", { className: "truncate font-medium", children: C(h == null ? void 0 : h.title, i) })
                ] }),
                /* @__PURE__ */ p("span", { className: "flex items-center gap-1 text-[11px] font-mono text-slate-600 shrink-0", children: [
                  /* @__PURE__ */ r("span", { children: l.length }),
                  c ? /* @__PURE__ */ r($e, { className: "w-3.5 h-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ r(Re, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
                ] })
              ]
            }
          ),
          c && /* @__PURE__ */ r("div", { className: "max-h-48 overflow-y-auto overscroll-contain story-scroll border-t border-slate-200 px-3 py-2 space-y-1.5 bg-slate-50", children: l.map((u) => {
            const w = u.id === m, g = !!_e(t, u.id);
            return /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                disabled: !g,
                onClick: () => b(u.id),
                className: `w-full px-2.5 py-1.5 rounded-md border text-left flex items-center justify-between gap-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${w ? "border-teal-700 bg-teal-50 text-teal-950 font-semibold" : g ? "border-slate-300 bg-white text-slate-800 hover:border-teal-600" : "border-transparent text-slate-500 cursor-default"}`,
                children: [
                  /* @__PURE__ */ r("span", { className: "truncate font-medium", children: C(u.title, i) }),
                  /* @__PURE__ */ r("span", { className: "text-[11px] font-mono font-semibold text-teal-800 shrink-0", children: u.date })
                ]
              },
              u.id
            );
          }) })
        ] }),
        /* @__PURE__ */ p("div", { className: "hidden md:flex px-4 py-1.5 items-center justify-between gap-3", children: [
          /* @__PURE__ */ p("div", { className: "flex items-center gap-3 min-w-0 flex-1 overflow-x-auto story-scroll", children: [
            /* @__PURE__ */ p("div", { className: "flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-700 shrink-0", children: [
              /* @__PURE__ */ r(Ze, { className: "w-3.5 h-3.5 text-teal-700", "aria-hidden": "true" }),
              /* @__PURE__ */ p("span", { children: [
                C(e.title, i) || "Provenance",
                " (",
                l.length,
                ")"
              ] })
            ] }),
            !o && /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5", children: l.map((u) => {
              const w = u.id === m, g = !!_e(t, u.id);
              return /* @__PURE__ */ p(
                "button",
                {
                  type: "button",
                  disabled: !g,
                  onClick: () => b(u.id),
                  title: g ? `${u.date} — ${C(u.title, i)} (${u.place || u.actor || ""}) — Click to jump` : `${u.date} — ${C(u.title, i)} (${u.place || u.actor || ""})`,
                  className: `shrink-0 px-2.5 py-1 rounded-md border text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${w ? "border-teal-700 bg-teal-50 text-teal-950 font-semibold" : g ? "border-slate-300 bg-white text-slate-800 hover:border-teal-600" : "border-slate-200 bg-slate-50 text-slate-500 cursor-default"}`,
                  children: [
                    /* @__PURE__ */ r("span", { className: "text-[11px] font-mono font-semibold mr-1.5 text-teal-800", children: u.date }),
                    /* @__PURE__ */ r("span", { className: "text-xs font-medium", children: C(u.title, i) })
                  ]
                },
                u.id
              );
            }) })
          ] }),
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              onClick: () => n((u) => !u),
              "aria-expanded": !o,
              "aria-label": o ? "Expand timeline" : "Collapse timeline",
              className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-300 bg-slate-50 hover:bg-slate-100 text-[11px] font-semibold text-slate-700 shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
              children: [
                /* @__PURE__ */ r("span", { children: o ? "Show timeline" : "Collapse" }),
                o ? /* @__PURE__ */ r(Re, { className: "w-3.5 h-3.5 text-teal-700", "aria-hidden": "true" }) : /* @__PURE__ */ r($e, { className: "w-3.5 h-3.5 text-teal-700", "aria-hidden": "true" })
              ]
            }
          )
        ] })
      ]
    }
  );
}
function Na({
  isOpen: e,
  story: t,
  activeBeat: a,
  liveViewState: i,
  onCaptureViewState: s,
  onClose: c
}) {
  const { copied: d, copy: o } = Fe(1800);
  if (!e || !a) return null;
  const n = Rr(t, a.id, i), l = JSON.stringify(i || {}, null, 2);
  return /* @__PURE__ */ p(
    "aside",
    {
      "aria-label": "Curator view-state authoring drawer",
      className: "border-t border-stone-200 dark:border-neutral-800 bg-stone-50 dark:bg-neutral-950 p-4 space-y-3 shrink-0",
      children: [
        /* @__PURE__ */ p("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ p("div", { children: [
            /* @__PURE__ */ r("h2", { className: "text-[11px] font-mono font-semibold uppercase tracking-widest text-amber-700 dark:text-amber-400", children: "Curator View-State Capture" }),
            /* @__PURE__ */ p("p", { className: "text-xs text-stone-600 dark:text-stone-400", children: [
              "Beat: ",
              /* @__PURE__ */ r("code", { className: "font-mono", children: a.id }),
              " (",
              a.viewer,
              ")"
            ] })
          ] }),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: c,
              "aria-label": "Close authoring drawer",
              className: "p-1.5 rounded-md text-stone-500 hover:bg-stone-200 dark:hover:bg-neutral-800",
              children: /* @__PURE__ */ r(ge, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ r("pre", { className: "p-3 rounded-lg bg-neutral-900 text-amber-300 text-[11px] font-mono overflow-x-auto max-h-36 story-scroll", children: l }),
        /* @__PURE__ */ p("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              onClick: () => s == null ? void 0 : s({ beatId: a.id, viewState: i }),
              className: "flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-amber-600 hover:bg-amber-500 text-white text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400",
              children: [
                /* @__PURE__ */ r(er, { className: "w-3.5 h-3.5" }),
                "Capture Current View"
              ]
            }
          ),
          /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              onClick: () => o(l),
              className: "flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-300 dark:border-neutral-700 text-stone-700 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-neutral-800 text-xs font-medium transition-colors",
              children: [
                d ? /* @__PURE__ */ r(Be, { className: "w-3.5 h-3.5 text-emerald-500" }) : /* @__PURE__ */ r(gt, { className: "w-3.5 h-3.5" }),
                d ? "Copied" : "Copy ViewState"
              ]
            }
          ),
          n && /* @__PURE__ */ p(
            "button",
            {
              type: "button",
              onClick: () => jr(n, `${n.id || "story"}.json`),
              className: "flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-300 dark:border-neutral-700 text-stone-700 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-neutral-800 text-xs font-medium transition-colors",
              children: [
                /* @__PURE__ */ r(ir, { className: "w-3.5 h-3.5" }),
                "Export story.json"
              ]
            }
          )
        ] })
      ]
    }
  );
}
function Aa({ audioGuide: e, activeBeat: t, activeLang: a = "en", onAutoAdvance: i }) {
  var N, k;
  const s = L(null), [c, d] = z(!1), [o, n] = z(0), [l, m] = z(0), [h, b] = z(!1), u = String(((N = t == null ? void 0 : t.audioCue) == null ? void 0 : N.src) || (e == null ? void 0 : e.src) || "").trim(), w = C((k = t == null ? void 0 : t.audioCue) == null ? void 0 : k.label, a) || C(e == null ? void 0 : e.label, a) || C(e == null ? void 0 : e.title, a) || "Exhibition Audio Guide";
  if (q(() => {
    d(!1), n(0), m(0), s.current && (s.current.pause(), s.current.load());
  }, [u]), !u) return null;
  const g = async () => {
    const E = s.current;
    if (!(!E || !u))
      if (c)
        E.pause(), d(!1);
      else
        try {
          await E.play(), d(!0);
        } catch {
          d(!1);
        }
  }, v = (E) => {
    const P = Number(E.target.value);
    s.current && Number.isFinite(P) && (s.current.currentTime = P, n(P));
  };
  return /* @__PURE__ */ p(
    "div",
    {
      part: "audio-guide",
      role: "region",
      "aria-label": "Exhibition audio guide",
      className: "flex flex-wrap items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 bg-white border-t border-slate-200 text-slate-800 shrink-0",
      children: [
        /* @__PURE__ */ r(
          "audio",
          {
            ref: s,
            src: u || void 0,
            onTimeUpdate: (E) => n(E.currentTarget.currentTime),
            onLoadedMetadata: (E) => m(E.currentTarget.duration || 0),
            onEnded: () => {
              d(!1), h && i && i();
            }
          }
        ),
        /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: g,
            disabled: !u,
            "aria-label": c ? "Pause audio guide" : "Play audio guide",
            className: "w-8 h-8 rounded-full bg-teal-700 hover:bg-teal-800 disabled:bg-slate-200 disabled:text-slate-400 text-white flex items-center justify-center shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
            children: c ? /* @__PURE__ */ r(ft, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ r(wt, { className: "w-3.5 h-3.5 ml-0.5" })
          }
        ),
        /* @__PURE__ */ p("div", { className: "flex items-center gap-2 min-w-0 shrink-0 max-w-[180px] sm:max-w-[240px]", children: [
          /* @__PURE__ */ r(lr, { className: "w-3.5 h-3.5 text-teal-700 shrink-0", "aria-hidden": "true" }),
          /* @__PURE__ */ r("span", { className: "text-xs font-semibold truncate", title: w, children: w })
        ] }),
        /* @__PURE__ */ p("div", { className: "flex-1 flex items-center gap-2 min-w-[100px]", children: [
          /* @__PURE__ */ r("span", { className: "text-[11px] font-mono text-slate-500 w-9 text-right", children: at(o) }),
          /* @__PURE__ */ r(
            "input",
            {
              type: "range",
              min: 0,
              max: l || 100,
              step: 0.5,
              value: o,
              disabled: !u || !l,
              onChange: v,
              "aria-label": "Audio guide progress",
              className: "flex-1 accent-teal-700 h-1.5 cursor-pointer disabled:cursor-not-allowed"
            }
          ),
          /* @__PURE__ */ r("span", { className: "text-[11px] font-mono text-slate-500 w-9", children: at(l) })
        ] }),
        /* @__PURE__ */ p(
          "button",
          {
            type: "button",
            onClick: () => b((E) => !E),
            "aria-pressed": h,
            title: "Automatically advance to the next plate when audio finishes",
            className: `hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${h ? "bg-teal-50 border-teal-600 text-teal-800" : "border-slate-200 text-slate-600 hover:bg-slate-100"}`,
            children: [
              /* @__PURE__ */ r(nr, { className: "w-3 h-3", "aria-hidden": "true" }),
              /* @__PURE__ */ r("span", { children: "Auto-advance" })
            ]
          }
        )
      ]
    }
  );
}
const Ea = [
  { id: "apa", label: "APA" },
  { id: "chicago", label: "Chicago" },
  { id: "bibtex", label: "BibTeX" }
];
function Ca({ isOpen: e, story: t, activeBeat: a, activeLang: i = "en", onClose: s }) {
  const [c, d] = z("apa"), { copied: o, copy: n } = Fe(1800);
  if (!e || !t) return null;
  const l = $r(t, a, i), m = l[c] || l.apa;
  return /* @__PURE__ */ r(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-label": "Cite this exhibition",
      className: "absolute inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4",
      children: /* @__PURE__ */ p("div", { className: "w-full max-w-lg rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden", children: [
        /* @__PURE__ */ p("div", { className: "flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-slate-50", children: [
          /* @__PURE__ */ r("h2", { className: "text-sm font-semibold text-slate-900", children: "Cite this Exhibition" }),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: s,
              "aria-label": "Close citation dialog",
              className: "p-1 rounded text-slate-600 hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
              children: /* @__PURE__ */ r(ge, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          )
        ] }),
        /* @__PURE__ */ p("div", { className: "p-4 space-y-3", children: [
          /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5", role: "tablist", "aria-label": "Citation format", children: Ea.map((h) => /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": c === h.id,
              onClick: () => d(h.id),
              className: `px-3 py-1 rounded-md text-xs font-semibold border transition-colors ${c === h.id ? "bg-teal-700 border-teal-700 text-white" : "bg-white border-slate-300 text-slate-700 hover:bg-slate-100"}`,
              children: h.label
            },
            h.id
          )) }),
          /* @__PURE__ */ r("pre", { className: "p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-800 whitespace-pre-wrap break-words select-all", children: m }),
          /* @__PURE__ */ p("div", { className: "flex items-center justify-between gap-2 pt-1", children: [
            /* @__PURE__ */ p("span", { className: "inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 truncate", children: [
              /* @__PURE__ */ r(dr, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": "true" }),
              /* @__PURE__ */ r("span", { className: "truncate", children: l.permalink })
            ] }),
            /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                onClick: () => n(m),
                className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
                children: [
                  o ? /* @__PURE__ */ r(Be, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ r(gt, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ r("span", { children: o ? "Copied" : "Copy Citation" })
                ]
              }
            )
          ] })
        ] })
      ] })
    }
  );
}
function Ma({
  src: e = "",
  storyData: t = null,
  theme: a = "light",
  themeVars: i = null,
  layout: s = "split-left",
  mode: c = "guided",
  initialBeat: d = "",
  syncHash: o = !0,
  enableAuthoring: n = !1,
  className: l = "",
  onStoryLoaded: m,
  onBeatChange: h,
  onModeChange: b,
  onViewStateCaptured: u,
  onStoryError: w
}) {
  var Qe;
  const g = L(null), v = L(null), [N, k] = z(!1), [E, P] = z(!1), [y, $] = z(!1), [S, F] = z(!1), [j, U] = z(!1), [V, O] = z(!!d), [T, M] = z(!1), { copied: I, copy: _ } = Fe(1800), [x, D] = z("en"), [K, W] = z(!1), [oe, St] = z(100), [He, It] = z(!1), [Ue, Pt] = z(!1), [_t, Ke] = z(!1), [Q, ue] = z(null), [zt, $t] = z({}), Oe = G((f, H) => {
    !f || !Array.isArray(H) || $t((Y) => ({ ...Y, [f]: H }));
  }, []), Ge = ce(() => t ? { storyData: t, src: "" } : e ? { storyData: null, src: e } : { storyData: zr, src: "" }, [e, t]), {
    story: A,
    beats: J,
    activeBeat: B,
    activeBeatIndex: ie,
    loading: Rt,
    error: Ye,
    mode: pe,
    isPlaying: jt,
    liveViewState: be,
    setIsPlaying: Ee,
    setMode: Ce,
    goToBeat: Me,
    nextBeat: fe,
    prevBeat: Te,
    returnToNarrative: We,
    handleStageInteraction: Je
  } = Pr({
    src: Ge.src,
    storyData: Ge.storyData,
    initialBeat: d,
    initialMode: c,
    syncHash: o,
    onStoryLoaded: m,
    onBeatChange: h,
    onModeChange: b,
    onStoryError: w
  }), Xe = "light", se = ce(() => {
    const f = je(A == null ? void 0 : A.themeVars), H = je(i);
    return { ...f, ...H };
  }, [A == null ? void 0 : A.themeVars, i]), Dt = !!(se["--sv-accent"] || se["--sv-accent-ink"] || se["--sv-accent-soft"]), Lt = !!se["--sv-text-muted"], Bt = G(
    (f, H, { highlight: Y = !1, id: ye = null, label: ne = "", fullText: Yt = "" } = {}) => {
      !f || typeof f != "object" || ue((Pe) => ({
        beatId: H || (B == null ? void 0 : B.id) || null,
        viewState: f,
        highlight: !!Y,
        id: ye,
        label: ne,
        fullText: Yt,
        nonce: ((Pe == null ? void 0 : Pe.nonce) || 0) + 1
      }));
    },
    [B == null ? void 0 : B.id]
  ), qt = G(() => {
    ue(null);
  }, []), Ft = Q && Q.beatId === (B == null ? void 0 : B.id) ? Q.id : null, Vt = ce(() => Q && Q.beatId === (B == null ? void 0 : B.id) ? {
    ...be || {},
    ...Q.viewState,
    _highlightRegion: Q.highlight,
    _activeAnnotationText: Q.fullText || "",
    _activeAnnotationLabel: Q.label || "",
    _focusNonce: Q.nonce
  } : be, [be, Q, B == null ? void 0 : B.id]), Ht = G(() => {
    B && _(kt(B.id));
  }, [B, _]), ee = s || (A == null ? void 0 : A.layout) || "split-left", Ut = ce(() => J.map((f) => f.id), [J]), { registerCardRef: Kt, scrollToBeat: Se } = _r({
    containerRef: v,
    beatIds: Ut,
    activeBeatId: B == null ? void 0 : B.id,
    enabled: ee !== "minimal" && !S && !y,
    layoutKey: `${ee}:${S}:${y}`,
    onSelectBeat: (f) => {
      ue(null), Me(f, { snapToGuided: !0 });
    }
  }), he = G(
    (f) => {
      ue(null), Me(f, { snapToGuided: !0 });
      const H = typeof f == "number" ? J[f] : J.find((Y) => Y.id === f);
      H && Se(H.id);
    },
    [Me, J, Se]
  ), Ie = G(() => {
    ue(null), We();
  }, [We]), Ot = G(
    (f) => {
      var Y, ye;
      const H = (ye = (Y = f.target) == null ? void 0 : Y.tagName) == null ? void 0 : ye.toLowerCase();
      H === "input" || H === "textarea" || H === "select" || (f.key === "ArrowDown" || f.key === "j" || f.key === "J" ? (f.preventDefault(), fe()) : f.key === "ArrowUp" || f.key === "k" || f.key === "K" ? (f.preventDefault(), Te()) : f.key === " " ? (f.preventDefault(), Ee((ne) => !ne)) : f.key === "m" || f.key === "M" ? (f.preventDefault(), k((ne) => !ne)) : f.key === "e" || f.key === "E" ? (f.preventDefault(), Ce(pe === "guided" ? "freeform" : "guided", "keyboard")) : f.key === "r" || f.key === "R" ? (f.preventDefault(), Ie()) : f.key === "p" || f.key === "P" ? (f.preventDefault(), U((ne) => !ne)) : f.key === "Escape" && (k(!1), P(!1), U(!1)));
    },
    [fe, Te, Ee, Ce, pe, Ie]
  ), Gt = G(() => {
    var H, Y;
    const f = g.current;
    f && (document.fullscreenElement ? (Y = document.exitFullscreen) == null || Y.call(document).then(() => M(!1)).catch(() => {
    }) : (H = f.requestFullscreen) == null || H.call(f).then(() => M(!0)).catch(() => {
    }));
  }, []), we = {
    story: A,
    beats: J,
    activeBeatId: B == null ? void 0 : B.id,
    activeBeatIndex: ie,
    railRef: v,
    registerCardRef: Kt,
    onSelectBeat: he,
    layout: ee,
    activeLang: x,
    onFocusHotspot: Bt,
    activeHotspotId: Ft,
    onClearHotspot: qt,
    manifestHotspotsByBeat: zt
  };
  return /* @__PURE__ */ r(
    "div",
    {
      ref: g,
      tabIndex: 0,
      onKeyDown: Ot,
      role: "region",
      "aria-label": C(A == null ? void 0 : A.title, x) || "MicroPasts Story Viewer",
      className: ` w-full h-full flex flex-col focus:outline-none overscroll-contain ${l}`,
      children: /* @__PURE__ */ p(
        "div",
        {
          part: "root",
          style: Object.keys(se).length > 0 ? se : void 0,
          className: `story-root w-full h-full flex flex-col bg-slate-50 text-slate-900 border border-slate-200 rounded-lg overflow-hidden shadow-sm relative overscroll-contain ${Dt ? "has-sv-accent" : ""} ${Lt ? "has-sv-text-muted" : ""} ${Ue ? "contrast-125" : ""} ${He ? "leading-loose tracking-wide" : ""} ${oe === 115 ? "story-scale-115" : oe === 130 ? "story-scale-130" : ""} ${A != null && A.accent && A.accent !== "teal" ? `story-accent-${A.accent}` : ""} ${A != null && A.font ? `story-font-${A.font}` : "story-font-inter"}`,
          children: [
            /* @__PURE__ */ r("div", { className: "sr-only", "aria-live": "polite", "aria-atomic": "true", children: B ? `Beat ${ie + 1} of ${J.length}: ${C(B.title, x)}` : "" }),
            (A == null ? void 0 : A.hero) && !V && /* @__PURE__ */ p(
              "div",
              {
                part: "hero",
                role: "dialog",
                "aria-label": C(A.title, x),
                className: "absolute inset-0 z-50 flex items-center justify-center bg-slate-900 text-white overflow-hidden",
                children: [
                  A.hero.image && /* @__PURE__ */ r(
                    "img",
                    {
                      src: A.hero.image,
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
                        opacity: A.hero.overlayOpacity !== void 0 ? Math.max(0, Math.min(95, Number(A.hero.overlayOpacity))) / 100 : 0.7
                      }
                    }
                  ),
                  /* @__PURE__ */ p("div", { className: "relative z-10 max-w-2xl mx-auto px-6 text-center space-y-5", children: [
                    ((Qe = A.logos) == null ? void 0 : Qe.length) > 0 && /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-center gap-4 pb-1", children: A.logos.map((f, H) => /* @__PURE__ */ r(
                      "img",
                      {
                        src: f.url,
                        alt: f.alt || "Institutional logo",
                        className: "max-w-full h-auto rounded bg-white/90 px-2 py-1 shadow-sm"
                      },
                      H
                    )) }),
                    /* @__PURE__ */ r("span", { className: "inline-block px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/40 text-teal-200 text-xs font-mono uppercase tracking-widest", children: C(A.hero.badge, x) || A.institution || "Digital Exhibition" }),
                    /* @__PURE__ */ r("h1", { className: "text-3xl sm:text-5xl font-bold tracking-tight leading-tight", children: C(A.title, x) }),
                    A.subtitle && /* @__PURE__ */ r("p", { className: "text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl mx-auto", children: C(A.subtitle, x) }),
                    /* @__PURE__ */ p("div", { className: "text-xs font-mono text-slate-300", children: [
                      J.length,
                      " Plates · ~",
                      Math.max(2, Math.ceil(J.length * 0.8)),
                      " min read",
                      A.author ? ` · ${A.author}` : ""
                    ] }),
                    /* @__PURE__ */ p("div", { className: "pt-2 flex flex-wrap items-center justify-center gap-3", children: [
                      /* @__PURE__ */ p(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            O(!0), he(0), requestAnimationFrame(() => {
                              var f, H;
                              (H = (f = v.current) == null ? void 0 : f.scrollTo) == null || H.call(f, { top: 0, behavior: "auto" });
                            });
                          },
                          className: "inline-flex items-center gap-2 px-6 py-3 rounded-full bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold shadow-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300",
                          children: [
                            /* @__PURE__ */ r("span", { children: C(A.hero.ctaLabel, x) || "Begin Exhibition" }),
                            /* @__PURE__ */ r(Qt, { className: "w-4 h-4", "aria-hidden": "true" })
                          ]
                        }
                      ),
                      ie > 0 && /* @__PURE__ */ r(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            O(!0), B != null && B.id && requestAnimationFrame(() => Se(B.id));
                          },
                          className: "inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium backdrop-blur-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300",
                          children: /* @__PURE__ */ p("span", { children: [
                            "Resume Plate ",
                            String(ie + 1).padStart(2, "0")
                          ] })
                        }
                      )
                    ] })
                  ] })
                ]
              }
            ),
            j && /* @__PURE__ */ p(
              "button",
              {
                type: "button",
                onClick: () => U(!1),
                className: "absolute top-3 right-3 z-50 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-800 text-white text-xs font-semibold shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400",
                children: [
                  /* @__PURE__ */ r(bt, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
                  /* @__PURE__ */ r("span", { children: "Exit Presentation (Esc)" })
                ]
              }
            ),
            !j && /* @__PURE__ */ r(
              Br,
              {
                storyTitle: C(A == null ? void 0 : A.title, x),
                logos: (A == null ? void 0 : A.logos) || [],
                activeBeatIndex: ie,
                totalBeats: J.length,
                mode: pe,
                isPlaying: jt,
                showToc: N,
                showAuthorDrawer: E,
                enableAuthoring: n,
                showChronoView: y,
                isFullscreen: T,
                linkCopied: I,
                languages: (A == null ? void 0 : A.languages) || ["en"],
                activeLang: x,
                showReadingSettings: K,
                onChangeLang: D,
                onToggleReadingSettings: () => W((f) => !f),
                onOpenCite: () => Ke(!0),
                onPrev: Te,
                onNext: fe,
                onTogglePlay: () => Ee((f) => !f),
                onToggleMode: () => pe === "freeform" ? Ie() : Ce("freeform", "toolbar"),
                onToggleToc: () => k((f) => !f),
                onToggleAuthorDrawer: () => P((f) => !f),
                onToggleChronoView: () => $((f) => !f),
                onShareBeat: Ht,
                onTogglePresentation: () => U(!0),
                onToggleFullscreen: Gt
              }
            ),
            K && /* @__PURE__ */ p(
              "div",
              {
                role: "dialog",
                "aria-label": "Reading and accessibility settings",
                className: "absolute top-14 right-4 z-50 w-64 rounded-lg border border-slate-300 bg-white shadow-xl p-3.5 space-y-3 text-xs",
                children: [
                  /* @__PURE__ */ p("div", { className: "flex items-center justify-between border-b border-slate-200 pb-2", children: [
                    /* @__PURE__ */ r("span", { className: "font-semibold text-slate-900", children: "Reading Settings" }),
                    /* @__PURE__ */ r(
                      "button",
                      {
                        type: "button",
                        onClick: () => W(!1),
                        "aria-label": "Close reading settings",
                        className: "p-0.5 rounded text-slate-500 hover:bg-slate-100",
                        children: /* @__PURE__ */ r(ge, { className: "w-3.5 h-3.5" })
                      }
                    )
                  ] }),
                  /* @__PURE__ */ p("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ r("span", { className: "text-[11px] font-medium text-slate-600", children: "Text Size" }),
                    /* @__PURE__ */ r("div", { className: "grid grid-cols-3 gap-1", children: [100, 115, 130].map((f) => /* @__PURE__ */ p(
                      "button",
                      {
                        type: "button",
                        onClick: () => St(f),
                        className: `py-1 rounded border font-semibold ${oe === f ? "bg-teal-700 border-teal-700 text-white" : "bg-white border-slate-300 text-slate-700 hover:bg-slate-100"}`,
                        children: [
                          f,
                          "%"
                        ]
                      },
                      f
                    )) })
                  ] }),
                  /* @__PURE__ */ p("label", { className: "flex items-center justify-between cursor-pointer", children: [
                    /* @__PURE__ */ r("span", { className: "text-slate-700", children: "Relaxed line spacing" }),
                    /* @__PURE__ */ r(
                      "input",
                      {
                        type: "checkbox",
                        checked: He,
                        onChange: (f) => It(f.target.checked),
                        className: "accent-teal-700"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ p("label", { className: "flex items-center justify-between cursor-pointer", children: [
                    /* @__PURE__ */ r("span", { className: "text-slate-700", children: "High contrast" }),
                    /* @__PURE__ */ r(
                      "input",
                      {
                        type: "checkbox",
                        checked: Ue,
                        onChange: (f) => Pt(f.target.checked),
                        className: "accent-teal-700"
                      }
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ r(
              Ca,
              {
                isOpen: _t,
                story: A,
                activeBeat: B,
                activeLang: x,
                onClose: () => Ke(!1)
              }
            ),
            N && A && /* @__PURE__ */ p(
              "div",
              {
                id: "story-toc-dialog",
                role: "dialog",
                "aria-label": "Table of contents",
                className: "absolute top-14 left-4 z-50 w-80 max-w-[calc(100%-2rem)] max-h-[70%] overflow-y-auto overscroll-contain story-scroll rounded-lg border border-slate-300 bg-white shadow-2xl p-4 space-y-3",
                children: [
                  /* @__PURE__ */ p("div", { className: "flex items-center justify-between border-b border-slate-200 pb-2", children: [
                    /* @__PURE__ */ r("h2", { className: "text-xs font-mono font-bold uppercase tracking-wider text-teal-800", children: "Table of Contents" }),
                    /* @__PURE__ */ r(
                      "button",
                      {
                        type: "button",
                        onClick: () => k(!1),
                        "aria-label": "Close table of contents",
                        className: "p-1 rounded text-slate-600 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
                        children: /* @__PURE__ */ r(ge, { className: "w-4 h-4", "aria-hidden": "true" })
                      }
                    )
                  ] }),
                  A.chapters.map((f) => /* @__PURE__ */ p("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ r("p", { className: "text-sm font-semibold text-slate-900", children: C(f.title, x) }),
                    /* @__PURE__ */ r("ul", { className: "space-y-1 pl-2 border-l-2 border-slate-200", children: f.beats.map((H) => {
                      const Y = H.id === (B == null ? void 0 : B.id);
                      return /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            he(H.id), k(!1);
                          },
                          className: `w-full text-left px-2 py-1.5 rounded text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${Y ? "bg-teal-50 text-teal-900 font-semibold" : "text-slate-700 hover:bg-slate-100"}`,
                          children: C(H.title, x)
                        }
                      ) }, H.id);
                    }) })
                  ] }, f.id))
                ]
              }
            ),
            /* @__PURE__ */ p("main", { className: "flex-1 min-h-0 overflow-hidden relative flex flex-col lg:flex-row", children: [
              y && A ? /* @__PURE__ */ r("div", { className: "w-full h-full relative z-0 isolate", children: /* @__PURE__ */ r(
                At,
                {
                  story: A,
                  beat: { id: "story-chrono", title: A.title, viewer: "chrono", src: "", data: null },
                  viewState: {},
                  theme: Xe,
                  onInteraction: Je,
                  onManifestHotspots: Oe
                }
              ) }) : /* @__PURE__ */ p(ke, { children: [
                Rt && /* @__PURE__ */ r("div", { className: "absolute inset-0 z-30 flex items-center justify-center bg-[#faf8f5]/85 dark:bg-[#111113]/85 backdrop-blur-sm text-sm font-medium", children: "Loading story manifest…" }),
                Ye && /* @__PURE__ */ r("div", { className: "absolute inset-0 z-30 flex items-center justify-center p-6 bg-[#faf8f5]/95 dark:bg-[#111113]/95", children: /* @__PURE__ */ p("div", { className: "max-w-md rounded border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 p-5 text-rose-800 dark:text-rose-200 text-sm", children: [
                  /* @__PURE__ */ r("p", { className: "font-semibold", children: "Unable to load story" }),
                  /* @__PURE__ */ r("p", { className: "mt-1 text-xs opacity-90", children: Ye })
                ] }) }),
                ee === "split-left" && /* @__PURE__ */ r("div", { className: "w-full lg:w-[390px] xl:w-[430px] h-[42%] lg:h-full min-h-0 overflow-hidden border-t lg:border-t-0 lg:border-r border-slate-200 dark:border-slate-800 shrink-0 order-2 lg:order-1", children: /* @__PURE__ */ r(xe, { ...we }) }),
                /* @__PURE__ */ p("div", { className: "flex-1 min-h-0 overflow-hidden relative order-1 lg:order-2 flex flex-col lg:block overscroll-contain", children: [
                  /* @__PURE__ */ r("div", { className: "relative z-0 flex-1 min-h-0 lg:w-full lg:h-full isolate", children: /* @__PURE__ */ r(
                    va,
                    {
                      story: A,
                      beat: B,
                      viewState: Vt,
                      theme: Xe,
                      mode: pe,
                      layout: ee === "folio" && S ? "minimal" : ee,
                      activeLang: x,
                      onInteraction: Je,
                      onManifestHotspots: Oe
                    }
                  ) }),
                  ee === "folio" && S && /* @__PURE__ */ p(
                    "button",
                    {
                      type: "button",
                      onClick: () => F(!1),
                      "aria-label": "Show story narrative panel",
                      className: "absolute top-3 left-3 z-40 inline-flex items-center gap-2 px-3.5 py-2 rounded-full border-2 border-teal-700 bg-white hover:bg-teal-50 text-slate-950 text-xs font-semibold shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-teal-500",
                      children: [
                        /* @__PURE__ */ r(fr, { className: "w-4 h-4 text-teal-800" }),
                        /* @__PURE__ */ r("span", { children: "Show story" }),
                        /* @__PURE__ */ p("span", { className: "font-mono text-[10px] text-teal-800 font-bold", children: [
                          vt(ie),
                          "/",
                          String(J.length).padStart(2, "0")
                        ] })
                      ]
                    }
                  ),
                  ee === "folio" && !S && /* @__PURE__ */ p("div", { className: "relative w-full h-[42%] shrink-0 lg:h-full lg:absolute lg:inset-y-0 lg:left-0 lg:w-[440px] xl:w-[480px] z-30 pointer-events-auto border-t lg:border-t-0 border-slate-300 bg-slate-50 lg:bg-transparent lg:bg-gradient-to-r lg:from-slate-900/20 lg:via-slate-900/10 lg:to-transparent overflow-hidden", children: [
                    /* @__PURE__ */ p(
                      "button",
                      {
                        type: "button",
                        onClick: () => F(!0),
                        "aria-label": "Collapse story narrative panel",
                        title: "Collapse story panel",
                        className: "absolute top-2.5 right-3 z-40 inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-slate-300 bg-white hover:border-teal-700 text-slate-900 text-[11px] font-semibold shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500",
                        children: [
                          /* @__PURE__ */ r(br, { className: "w-3.5 h-3.5 text-teal-800" }),
                          /* @__PURE__ */ r("span", { children: "Hide" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ r(xe, { ...we })
                  ] }),
                  ee === "overlay" && /* @__PURE__ */ r("div", { className: "w-full h-[42%] shrink-0 lg:h-[52%] lg:absolute lg:bottom-4 lg:left-4 lg:right-auto lg:w-[390px] lg:rounded-lg border-t lg:border-2 border-slate-300 bg-white shadow-2xl overflow-hidden z-30", children: /* @__PURE__ */ r(xe, { ...we }) })
                ] }),
                ee === "split-right" && /* @__PURE__ */ r("div", { className: "w-full lg:w-[390px] xl:w-[430px] h-[42%] lg:h-full min-h-0 overflow-hidden border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 shrink-0 order-3", children: /* @__PURE__ */ r(xe, { ...we }) })
              ] }),
              !y && J.length > 1 && /* @__PURE__ */ r(
                "nav",
                {
                  "aria-label": "Beat progress",
                  className: "hidden xl:flex flex-col gap-2 absolute right-3 top-1/2 -translate-y-1/2 z-30 p-1.5 rounded-full bg-white border border-slate-300 shadow-lg",
                  children: J.map((f, H) => {
                    const Y = H === ie;
                    return /* @__PURE__ */ r(
                      "button",
                      {
                        type: "button",
                        onClick: () => he(f.id),
                        title: `${H + 1}. ${C(f.title, x)}`,
                        "aria-label": `Jump to beat ${H + 1}: ${C(f.title, x)}`,
                        "aria-current": Y ? "step" : void 0,
                        className: `w-2.5 h-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${Y ? "bg-teal-700 scale-125" : "bg-slate-300 hover:bg-teal-500"}`
                      },
                      f.id
                    );
                  })
                }
              )
            ] }),
            !j && /* @__PURE__ */ r(
              Aa,
              {
                audioGuide: A == null ? void 0 : A.audioGuide,
                activeBeat: B,
                activeLang: x,
                onAutoAdvance: fe
              }
            ),
            !j && /* @__PURE__ */ r(
              ka,
              {
                timeline: A == null ? void 0 : A.timeline,
                beats: J,
                activeBeat: B,
                activeLang: x,
                onSelectBeat: he
              }
            ),
            /* @__PURE__ */ r(
              Na,
              {
                isOpen: E,
                story: A,
                activeBeat: B,
                liveViewState: be,
                onCaptureViewState: u,
                onClose: () => P(!1)
              }
            )
          ]
        }
      )
    }
  );
}
function Va({ resolvedTheme: e, onToggle: t }) {
  const a = e === "dark";
  return /* @__PURE__ */ r(
    "button",
    {
      type: "button",
      onClick: t,
      "aria-label": a ? "Switch to light theme" : "Switch to dark theme",
      title: a ? "Switch to light theme" : "Switch to dark theme",
      className: "p-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500",
      children: a ? /* @__PURE__ */ r(Nr, { className: "w-4 h-4 text-amber-400" }) : /* @__PURE__ */ r(mr, { className: "w-4 h-4 text-slate-700" })
    }
  );
}
const dt = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:Inter,ui-sans-serif,system-ui,-apple-system,sans-serif;font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:JetBrains Mono,ui-monospace,SFMono-Regular,Menlo,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.container{width:100%}@media(min-width:640px){.container{max-width:640px}}@media(min-width:768px){.container{max-width:768px}}@media(min-width:1024px){.container{max-width:1024px}}@media(min-width:1280px){.container{max-width:1280px}}@media(min-width:1536px){.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.pointer-events-auto{pointer-events:auto}.visible{visibility:visible}.static{position:static}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{top:0;right:0;bottom:0;left:0}.inset-x-0{left:0;right:0}.inset-y-0{top:0;bottom:0}.bottom-0{bottom:0}.bottom-2{bottom:.5rem}.bottom-3{bottom:.75rem}.bottom-4{bottom:1rem}.bottom-full{bottom:100%}.left-0{left:0}.left-1\\/2{left:50%}.left-3{left:.75rem}.left-4{left:1rem}.right-2{right:.5rem}.right-3{right:.75rem}.right-4{right:1rem}.top-0{top:0}.top-1\\/2{top:50%}.top-14{top:3.5rem}.top-2\\.5{top:.625rem}.top-3{top:.75rem}.top-4{top:1rem}.isolate{isolation:isolate}.z-0{z-index:0}.z-10{z-index:10}.z-20{z-index:20}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.order-1{order:1}.order-2{order:2}.order-3{order:3}.col-span-7{grid-column:span 7 / span 7}.mx-auto{margin-left:auto;margin-right:auto}.my-1\\.5{margin-top:.375rem;margin-bottom:.375rem}.my-2{margin-top:.5rem;margin-bottom:.5rem}.my-3{margin-top:.75rem;margin-bottom:.75rem}.my-auto{margin-top:auto;margin-bottom:auto}.mb-0\\.5{margin-bottom:.125rem}.mb-1{margin-bottom:.25rem}.mb-1\\.5{margin-bottom:.375rem}.ml-0\\.5{margin-left:.125rem}.ml-1{margin-left:.25rem}.ml-2{margin-left:.5rem}.mr-1{margin-right:.25rem}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-2{margin-top:.5rem}.mt-2\\.5{margin-top:.625rem}.mt-3{margin-top:.75rem}.mt-auto{margin-top:auto}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.table{display:table}.grid{display:grid}.contents{display:contents}.hidden{display:none}.aspect-video{aspect-ratio:16 / 9}.h-1\\.5{height:.375rem}.h-1\\/2{height:50%}.h-10{height:2.5rem}.h-12{height:3rem}.h-14{height:3.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-32{height:8rem}.h-4{height:1rem}.h-40{height:10rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-\\[42\\%\\]{height:42%}.h-auto{height:auto}.h-full{height:100%}.h-screen{height:100vh}.max-h-36{max-height:9rem}.max-h-48{max-height:12rem}.max-h-64{max-height:16rem}.max-h-80{max-height:20rem}.max-h-96{max-height:24rem}.max-h-\\[70\\%\\]{max-height:70%}.max-h-full{max-height:100%}.min-h-0{min-height:0px}.min-h-screen{min-height:100vh}.w-0\\.5{width:.125rem}.w-1{width:.25rem}.w-10{width:2.5rem}.w-2\\.5{width:.625rem}.w-20{width:5rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-32{width:8rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-60{width:15rem}.w-64{width:16rem}.w-8{width:2rem}.w-80{width:20rem}.w-9{width:2.25rem}.w-\\[calc\\(100\\%-2rem\\)\\]{width:calc(100% - 2rem)}.w-auto{width:auto}.w-full{width:100%}.w-screen{width:100vw}.min-w-0{min-width:0px}.min-w-\\[100px\\]{min-width:100px}.max-w-2xl{max-width:42rem}.max-w-3xl{max-width:48rem}.max-w-5xl{max-width:64rem}.max-w-6xl{max-width:72rem}.max-w-\\[1600px\\]{max-width:1600px}.max-w-\\[180px\\]{max-width:180px}.max-w-\\[240px\\]{max-width:240px}.max-w-\\[75\\%\\]{max-width:75%}.max-w-\\[88px\\]{max-width:88px}.max-w-\\[calc\\(100\\%-2rem\\)\\]{max-width:calc(100% - 2rem)}.max-w-full{max-width:100%}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.max-w-xl{max-width:36rem}.max-w-xs{max-width:20rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.border-collapse{border-collapse:collapse}.-translate-x-1\\/2{--tw-translate-x: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-105{--tw-scale-x: 1.05;--tw-scale-y: 1.05;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-125{--tw-scale-x: 1.25;--tw-scale-y: 1.25;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.cursor-col-resize{cursor:col-resize}.cursor-crosshair{cursor:crosshair}.cursor-default{cursor:default}.cursor-ew-resize{cursor:ew-resize}.cursor-grab{cursor:grab}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-all{-webkit-user-select:all;-moz-user-select:all;user-select:all}.resize{resize:both}.scroll-mt-20{scroll-margin-top:5rem}.list-disc{list-style-type:disc}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-12{grid-template-columns:repeat(12,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-0\\.5{gap:.125rem}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-10{gap:2.5rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-4{gap:1rem}.gap-5{gap:1.25rem}.gap-6{gap:1.5rem}.gap-8{gap:2rem}.space-y-1>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-10>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(2.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(2.5rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.divide-y>:not([hidden])~:not([hidden]){--tw-divide-y-reverse: 0;border-top-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)));border-bottom-width:calc(1px * var(--tw-divide-y-reverse))}.divide-slate-100>:not([hidden])~:not([hidden]){--tw-divide-opacity: 1;border-color:rgb(241 245 249 / var(--tw-divide-opacity, 1))}.divide-slate-200>:not([hidden])~:not([hidden]){--tw-divide-opacity: 1;border-color:rgb(226 232 240 / var(--tw-divide-opacity, 1))}.justify-self-end{justify-self:end}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overscroll-contain{overscroll-behavior:contain}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-line{white-space:pre-line}.whitespace-pre-wrap{white-space:pre-wrap}.break-words{overflow-wrap:break-word}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:.5rem}.rounded-md{border-radius:.375rem}.rounded-sm{border-radius:.125rem}.rounded-xl{border-radius:.75rem}.rounded-r-md{border-top-right-radius:.375rem;border-bottom-right-radius:.375rem}.border{border-width:1px}.border-0{border-width:0px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-l-2{border-left-width:2px}.border-l-4{border-left-width:4px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-200{--tw-border-opacity: 1;border-color:rgb(253 230 138 / var(--tw-border-opacity, 1))}.border-amber-300{--tw-border-opacity: 1;border-color:rgb(252 211 77 / var(--tw-border-opacity, 1))}.border-amber-500{--tw-border-opacity: 1;border-color:rgb(245 158 11 / var(--tw-border-opacity, 1))}.border-amber-500\\/70{border-color:#f59e0bb3}.border-cyan-200{--tw-border-opacity: 1;border-color:rgb(165 243 252 / var(--tw-border-opacity, 1))}.border-cyan-300{--tw-border-opacity: 1;border-color:rgb(103 232 249 / var(--tw-border-opacity, 1))}.border-emerald-200{--tw-border-opacity: 1;border-color:rgb(167 243 208 / var(--tw-border-opacity, 1))}.border-emerald-300{--tw-border-opacity: 1;border-color:rgb(110 231 183 / var(--tw-border-opacity, 1))}.border-emerald-500\\/30{border-color:#10b9814d}.border-fuchsia-200{--tw-border-opacity: 1;border-color:rgb(245 208 254 / var(--tw-border-opacity, 1))}.border-fuchsia-200\\/80{border-color:#f5d0fecc}.border-fuchsia-300{--tw-border-opacity: 1;border-color:rgb(240 171 252 / var(--tw-border-opacity, 1))}.border-indigo-200{--tw-border-opacity: 1;border-color:rgb(199 210 254 / var(--tw-border-opacity, 1))}.border-indigo-300{--tw-border-opacity: 1;border-color:rgb(165 180 252 / var(--tw-border-opacity, 1))}.border-orange-200{--tw-border-opacity: 1;border-color:rgb(254 215 170 / var(--tw-border-opacity, 1))}.border-rose-200{--tw-border-opacity: 1;border-color:rgb(254 205 211 / var(--tw-border-opacity, 1))}.border-rose-300{--tw-border-opacity: 1;border-color:rgb(253 164 175 / var(--tw-border-opacity, 1))}.border-rose-500\\/30{border-color:#f43f5e4d}.border-sky-200{--tw-border-opacity: 1;border-color:rgb(186 230 253 / var(--tw-border-opacity, 1))}.border-sky-200\\/80{border-color:#bae6fdcc}.border-sky-300{--tw-border-opacity: 1;border-color:rgb(125 211 252 / var(--tw-border-opacity, 1))}.border-slate-200{--tw-border-opacity: 1;border-color:rgb(226 232 240 / var(--tw-border-opacity, 1))}.border-slate-300{--tw-border-opacity: 1;border-color:rgb(203 213 225 / var(--tw-border-opacity, 1))}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-slate-900{--tw-border-opacity: 1;border-color:rgb(15 23 42 / var(--tw-border-opacity, 1))}.border-stone-200{--tw-border-opacity: 1;border-color:rgb(231 229 228 / var(--tw-border-opacity, 1))}.border-stone-300{--tw-border-opacity: 1;border-color:rgb(214 211 209 / var(--tw-border-opacity, 1))}.border-teal-200{--tw-border-opacity: 1;border-color:rgb(153 246 228 / var(--tw-border-opacity, 1))}.border-teal-200\\/80{border-color:#99f6e4cc}.border-teal-300{--tw-border-opacity: 1;border-color:rgb(94 234 212 / var(--tw-border-opacity, 1))}.border-teal-400{--tw-border-opacity: 1;border-color:rgb(45 212 191 / var(--tw-border-opacity, 1))}.border-teal-400\\/30{border-color:#2dd4bf4d}.border-teal-400\\/40{border-color:#2dd4bf66}.border-teal-500{--tw-border-opacity: 1;border-color:rgb(20 184 166 / var(--tw-border-opacity, 1))}.border-teal-600{--tw-border-opacity: 1;border-color:rgb(13 148 136 / var(--tw-border-opacity, 1))}.border-teal-700{--tw-border-opacity: 1;border-color:rgb(15 118 110 / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.border-violet-200{--tw-border-opacity: 1;border-color:rgb(221 214 254 / var(--tw-border-opacity, 1))}.border-violet-300{--tw-border-opacity: 1;border-color:rgb(196 181 253 / var(--tw-border-opacity, 1))}.border-white\\/20{border-color:#fff3}.border-white\\/30{border-color:#ffffff4d}.border-l-slate-300{--tw-border-opacity: 1;border-left-color:rgb(203 213 225 / var(--tw-border-opacity, 1))}.border-l-teal-700{--tw-border-opacity: 1;border-left-color:rgb(15 118 110 / var(--tw-border-opacity, 1))}.bg-\\[\\#faf8f5\\]\\/85{background-color:#faf8f5d9}.bg-\\[\\#faf8f5\\]\\/95{background-color:#faf8f5f2}.bg-amber-100{--tw-bg-opacity: 1;background-color:rgb(254 243 199 / var(--tw-bg-opacity, 1))}.bg-amber-400{--tw-bg-opacity: 1;background-color:rgb(251 191 36 / var(--tw-bg-opacity, 1))}.bg-amber-50{--tw-bg-opacity: 1;background-color:rgb(255 251 235 / var(--tw-bg-opacity, 1))}.bg-amber-50\\/70{background-color:#fffbebb3}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/15{background-color:#f59e0b26}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-amber-700{--tw-bg-opacity: 1;background-color:rgb(180 83 9 / var(--tw-bg-opacity, 1))}.bg-black{--tw-bg-opacity: 1;background-color:rgb(0 0 0 / var(--tw-bg-opacity, 1))}.bg-cyan-50{--tw-bg-opacity: 1;background-color:rgb(236 254 255 / var(--tw-bg-opacity, 1))}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-50{--tw-bg-opacity: 1;background-color:rgb(236 253 245 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/15{background-color:#10b98126}.bg-emerald-600{--tw-bg-opacity: 1;background-color:rgb(5 150 105 / var(--tw-bg-opacity, 1))}.bg-emerald-700{--tw-bg-opacity: 1;background-color:rgb(4 120 87 / var(--tw-bg-opacity, 1))}.bg-fuchsia-50{--tw-bg-opacity: 1;background-color:rgb(253 244 255 / var(--tw-bg-opacity, 1))}.bg-fuchsia-50\\/50{background-color:#fdf4ff80}.bg-indigo-50{--tw-bg-opacity: 1;background-color:rgb(238 242 255 / var(--tw-bg-opacity, 1))}.bg-indigo-50\\/70{background-color:#eef2ffb3}.bg-indigo-800{--tw-bg-opacity: 1;background-color:rgb(55 48 163 / var(--tw-bg-opacity, 1))}.bg-neutral-900{--tw-bg-opacity: 1;background-color:rgb(23 23 23 / var(--tw-bg-opacity, 1))}.bg-orange-50{--tw-bg-opacity: 1;background-color:rgb(255 247 237 / var(--tw-bg-opacity, 1))}.bg-rose-400{--tw-bg-opacity: 1;background-color:rgb(251 113 133 / var(--tw-bg-opacity, 1))}.bg-rose-50{--tw-bg-opacity: 1;background-color:rgb(255 241 242 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/15{background-color:#f43f5e26}.bg-rose-700{--tw-bg-opacity: 1;background-color:rgb(190 18 60 / var(--tw-bg-opacity, 1))}.bg-sky-50{--tw-bg-opacity: 1;background-color:rgb(240 249 255 / var(--tw-bg-opacity, 1))}.bg-sky-50\\/50{background-color:#f0f9ff80}.bg-slate-100{--tw-bg-opacity: 1;background-color:rgb(241 245 249 / var(--tw-bg-opacity, 1))}.bg-slate-200{--tw-bg-opacity: 1;background-color:rgb(226 232 240 / var(--tw-bg-opacity, 1))}.bg-slate-200\\/80{background-color:#e2e8f0cc}.bg-slate-300{--tw-bg-opacity: 1;background-color:rgb(203 213 225 / var(--tw-bg-opacity, 1))}.bg-slate-400\\/80{background-color:#94a3b8cc}.bg-slate-50{--tw-bg-opacity: 1;background-color:rgb(248 250 252 / var(--tw-bg-opacity, 1))}.bg-slate-50\\/70{background-color:#f8fafcb3}.bg-slate-50\\/95{background-color:#f8fafcf2}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-900\\/50{background-color:#0f172a80}.bg-slate-900\\/70{background-color:#0f172ab3}.bg-slate-900\\/80{background-color:#0f172acc}.bg-slate-900\\/90{background-color:#0f172ae6}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-slate-950\\/60{background-color:#02061799}.bg-slate-950\\/90{background-color:#020617e6}.bg-stone-50{--tw-bg-opacity: 1;background-color:rgb(250 250 249 / var(--tw-bg-opacity, 1))}.bg-teal-50{--tw-bg-opacity: 1;background-color:rgb(240 253 250 / var(--tw-bg-opacity, 1))}.bg-teal-50\\/60{background-color:#f0fdfa99}.bg-teal-50\\/80{background-color:#f0fdfacc}.bg-teal-50\\/95{background-color:#f0fdfaf2}.bg-teal-500{--tw-bg-opacity: 1;background-color:rgb(20 184 166 / var(--tw-bg-opacity, 1))}.bg-teal-500\\/15{background-color:#14b8a626}.bg-teal-500\\/20{background-color:#14b8a633}.bg-teal-500\\/25{background-color:#14b8a640}.bg-teal-600{--tw-bg-opacity: 1;background-color:rgb(13 148 136 / var(--tw-bg-opacity, 1))}.bg-teal-700{--tw-bg-opacity: 1;background-color:rgb(15 118 110 / var(--tw-bg-opacity, 1))}.bg-transparent{background-color:transparent}.bg-violet-50{--tw-bg-opacity: 1;background-color:rgb(245 243 255 / var(--tw-bg-opacity, 1))}.bg-white{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.bg-white\\/10{background-color:#ffffff1a}.bg-white\\/90{background-color:#ffffffe6}.bg-white\\/95{background-color:#fffffff2}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.bg-gradient-to-t{background-image:linear-gradient(to top,var(--tw-gradient-stops))}.from-slate-50{--tw-gradient-from: #f8fafc var(--tw-gradient-from-position);--tw-gradient-to: rgb(248 250 252 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.from-slate-900{--tw-gradient-from: #0f172a var(--tw-gradient-from-position);--tw-gradient-to: rgb(15 23 42 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.from-slate-950\\/75{--tw-gradient-from: rgb(2 6 23 / .75) var(--tw-gradient-from-position);--tw-gradient-to: rgb(2 6 23 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-slate-50\\/85{--tw-gradient-to: rgb(248 250 252 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), rgb(248 250 252 / .85) var(--tw-gradient-via-position), var(--tw-gradient-to)}.via-slate-900{--tw-gradient-to: rgb(15 23 42 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), #0f172a var(--tw-gradient-via-position), var(--tw-gradient-to)}.via-slate-950\\/25{--tw-gradient-to: rgb(2 6 23 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), rgb(2 6 23 / .25) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-slate-50\\/60{--tw-gradient-to: rgb(248 250 252 / .6) var(--tw-gradient-to-position)}.to-teal-950{--tw-gradient-to: #042f2e var(--tw-gradient-to-position)}.to-transparent{--tw-gradient-to: transparent var(--tw-gradient-to-position)}.object-contain{-o-object-fit:contain;object-fit:contain}.object-cover{-o-object-fit:cover;object-fit:cover}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-5{padding-left:1.25rem;padding-right:1.25rem}.px-6{padding-left:1.5rem;padding-right:1.5rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-12{padding-top:3rem;padding-bottom:3rem}.py-14{padding-top:3.5rem;padding-bottom:3.5rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.py-4{padding-top:1rem;padding-bottom:1rem}.py-8{padding-top:2rem;padding-bottom:2rem}.pb-1{padding-bottom:.25rem}.pb-12{padding-bottom:3rem}.pb-14{padding-bottom:3.5rem}.pb-2{padding-bottom:.5rem}.pb-3{padding-bottom:.75rem}.pb-4{padding-bottom:1rem}.pl-0\\.5{padding-left:.125rem}.pl-2{padding-left:.5rem}.pl-3{padding-left:.75rem}.pl-4{padding-left:1rem}.pl-5{padding-left:1.25rem}.pr-1\\.5{padding-right:.375rem}.pr-3{padding-right:.75rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:JetBrains Mono,ui-monospace,SFMono-Regular,Menlo,monospace}.text-2xl{font-size:1.5rem;line-height:2rem}.text-3xl{font-size:1.875rem;line-height:2.25rem}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-\\[9px\\]{font-size:9px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.italic{font-style:italic}.leading-\\[1\\.12\\]{line-height:1.12}.leading-loose{line-height:2}.leading-relaxed{line-height:1.625}.leading-snug{line-height:1.375}.leading-tight{line-height:1.25}.tracking-tight{letter-spacing:-.025em}.tracking-wide{letter-spacing:.025em}.tracking-wider{letter-spacing:.05em}.tracking-widest{letter-spacing:.1em}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-amber-500{--tw-text-opacity: 1;color:rgb(245 158 11 / var(--tw-text-opacity, 1))}.text-amber-700{--tw-text-opacity: 1;color:rgb(180 83 9 / var(--tw-text-opacity, 1))}.text-amber-800{--tw-text-opacity: 1;color:rgb(146 64 14 / var(--tw-text-opacity, 1))}.text-amber-900{--tw-text-opacity: 1;color:rgb(120 53 15 / var(--tw-text-opacity, 1))}.text-amber-950{--tw-text-opacity: 1;color:rgb(69 26 3 / var(--tw-text-opacity, 1))}.text-cyan-800{--tw-text-opacity: 1;color:rgb(21 94 117 / var(--tw-text-opacity, 1))}.text-cyan-900{--tw-text-opacity: 1;color:rgb(22 78 99 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-emerald-500{--tw-text-opacity: 1;color:rgb(16 185 129 / var(--tw-text-opacity, 1))}.text-emerald-700{--tw-text-opacity: 1;color:rgb(4 120 87 / var(--tw-text-opacity, 1))}.text-emerald-800{--tw-text-opacity: 1;color:rgb(6 95 70 / var(--tw-text-opacity, 1))}.text-emerald-900{--tw-text-opacity: 1;color:rgb(6 78 59 / var(--tw-text-opacity, 1))}.text-fuchsia-700{--tw-text-opacity: 1;color:rgb(162 28 175 / var(--tw-text-opacity, 1))}.text-fuchsia-800{--tw-text-opacity: 1;color:rgb(134 25 143 / var(--tw-text-opacity, 1))}.text-fuchsia-900{--tw-text-opacity: 1;color:rgb(112 26 117 / var(--tw-text-opacity, 1))}.text-indigo-700{--tw-text-opacity: 1;color:rgb(67 56 202 / var(--tw-text-opacity, 1))}.text-indigo-800{--tw-text-opacity: 1;color:rgb(55 48 163 / var(--tw-text-opacity, 1))}.text-indigo-900{--tw-text-opacity: 1;color:rgb(49 46 129 / var(--tw-text-opacity, 1))}.text-orange-800{--tw-text-opacity: 1;color:rgb(154 52 18 / var(--tw-text-opacity, 1))}.text-rose-600{--tw-text-opacity: 1;color:rgb(225 29 72 / var(--tw-text-opacity, 1))}.text-rose-700{--tw-text-opacity: 1;color:rgb(190 18 60 / var(--tw-text-opacity, 1))}.text-rose-800{--tw-text-opacity: 1;color:rgb(159 18 57 / var(--tw-text-opacity, 1))}.text-rose-900{--tw-text-opacity: 1;color:rgb(136 19 55 / var(--tw-text-opacity, 1))}.text-sky-700{--tw-text-opacity: 1;color:rgb(3 105 161 / var(--tw-text-opacity, 1))}.text-sky-800{--tw-text-opacity: 1;color:rgb(7 89 133 / var(--tw-text-opacity, 1))}.text-sky-900{--tw-text-opacity: 1;color:rgb(12 74 110 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-200{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-slate-600{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.text-slate-700{--tw-text-opacity: 1;color:rgb(51 65 85 / var(--tw-text-opacity, 1))}.text-slate-800{--tw-text-opacity: 1;color:rgb(30 41 59 / var(--tw-text-opacity, 1))}.text-slate-900{--tw-text-opacity: 1;color:rgb(15 23 42 / var(--tw-text-opacity, 1))}.text-slate-950{--tw-text-opacity: 1;color:rgb(2 6 23 / var(--tw-text-opacity, 1))}.text-stone-500{--tw-text-opacity: 1;color:rgb(120 113 108 / var(--tw-text-opacity, 1))}.text-stone-600{--tw-text-opacity: 1;color:rgb(87 83 78 / var(--tw-text-opacity, 1))}.text-stone-700{--tw-text-opacity: 1;color:rgb(68 64 60 / var(--tw-text-opacity, 1))}.text-teal-100{--tw-text-opacity: 1;color:rgb(204 251 241 / var(--tw-text-opacity, 1))}.text-teal-200{--tw-text-opacity: 1;color:rgb(153 246 228 / var(--tw-text-opacity, 1))}.text-teal-300{--tw-text-opacity: 1;color:rgb(94 234 212 / var(--tw-text-opacity, 1))}.text-teal-400{--tw-text-opacity: 1;color:rgb(45 212 191 / var(--tw-text-opacity, 1))}.text-teal-700{--tw-text-opacity: 1;color:rgb(15 118 110 / var(--tw-text-opacity, 1))}.text-teal-800{--tw-text-opacity: 1;color:rgb(17 94 89 / var(--tw-text-opacity, 1))}.text-teal-900{--tw-text-opacity: 1;color:rgb(19 78 74 / var(--tw-text-opacity, 1))}.text-teal-950{--tw-text-opacity: 1;color:rgb(4 47 46 / var(--tw-text-opacity, 1))}.text-violet-800{--tw-text-opacity: 1;color:rgb(91 33 182 / var(--tw-text-opacity, 1))}.text-violet-900{--tw-text-opacity: 1;color:rgb(76 29 149 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.decoration-amber-500\\/50{text-decoration-color:#f59e0b80}.decoration-teal-600{text-decoration-color:#0d9488}.decoration-teal-600\\/50{text-decoration-color:#0d948880}.decoration-dotted{text-decoration-style:dotted}.underline-offset-2{text-underline-offset:2px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.accent-fuchsia-700{accent-color:#a21caf}.accent-teal-700{accent-color:#0f766e}.opacity-0{opacity:0}.opacity-20{opacity:.2}.opacity-50{opacity:.5}.opacity-75{opacity:.75}.opacity-90{opacity:.9}.opacity-\\[0\\.35\\]{opacity:.35}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_0_8px_rgba\\(0\\,0\\,0\\,0\\.6\\)\\]{--tw-shadow: 0 0 8px rgba(0,0,0,.6);--tw-shadow-colored: 0 0 8px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.ring-1{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-teal-700\\/20{--tw-ring-color: rgb(15 118 110 / .2)}.ring-teal-700\\/25{--tw-ring-color: rgb(15 118 110 / .25)}.ring-white\\/40{--tw-ring-color: rgb(255 255 255 / .4)}.blur{--tw-blur: blur(8px);filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.contrast-125{--tw-contrast: contrast(1.25);filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur-md{--tw-backdrop-blur: blur(12px);-webkit-backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.backdrop-blur-sm{--tw-backdrop-blur: blur(4px);-webkit-backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.backdrop-filter{-webkit-backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-300{transition-duration:.3s}:host{display:block;width:100%;height:100%;font-family:Inter,ui-sans-serif,system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;color-scheme:light dark;overscroll-behavior:contain}.story-scroll{overscroll-behavior:contain}.story-scroll::-webkit-scrollbar{width:5px;height:5px}.story-scroll::-webkit-scrollbar-track{background:transparent}.story-scroll::-webkit-scrollbar-thumb{background:#a8a29e59;border-radius:9999px}.story-scroll::-webkit-scrollbar-thumb:hover{background:#d9770699}.story-scale-115 .text-xs{font-size:.8625rem!important;line-height:1.35!important}.story-scale-115 .text-sm{font-size:1.00625rem!important;line-height:1.55!important}.story-scale-115 .text-base{font-size:1.15rem!important;line-height:1.6!important}.story-scale-115 .text-lg{font-size:1.29375rem!important;line-height:1.45!important}.story-scale-115 .text-xl{font-size:1.4375rem!important}.story-scale-115 .text-2xl{font-size:1.725rem!important}.story-scale-130 .text-xs{font-size:.975rem!important;line-height:1.4!important}.story-scale-130 .text-sm{font-size:1.1375rem!important;line-height:1.6!important}.story-scale-130 .text-base{font-size:1.3rem!important;line-height:1.65!important}.story-scale-130 .text-lg{font-size:1.4625rem!important;line-height:1.5!important}.story-scale-130 .text-xl{font-size:1.625rem!important}.story-scale-130 .text-2xl{font-size:1.95rem!important}.story-accent-indigo{--sv-accent: #3730a3;--sv-accent-hover: #312e81;--sv-accent-ink: #312e81;--sv-accent-soft: #eef2ff}.story-accent-amber{--sv-accent: #b45309;--sv-accent-hover: #92400e;--sv-accent-ink: #92400e;--sv-accent-soft: #fffbeb}.story-accent-emerald{--sv-accent: #047857;--sv-accent-hover: #065f46;--sv-accent-ink: #065f46;--sv-accent-soft: #ecfdf5}.story-accent-rose{--sv-accent: #be123c;--sv-accent-hover: #9f1239;--sv-accent-ink: #9f1239;--sv-accent-soft: #fff1f2}.story-font-inter{font-family:var(--sv-font-body, "Inter", ui-sans-serif, system-ui, -apple-system, sans-serif)}.story-font-editorial{font-family:var(--sv-font-body, "Plus Jakarta Sans", "Avenir Next", ui-sans-serif, system-ui, sans-serif)}.story-font-humanist{font-family:var(--sv-font-body, "Source Sans 3", "Gill Sans", "Trebuchet MS", ui-sans-serif, sans-serif)}.story-font-geometric{font-family:var(--sv-font-body, "DM Sans", "Avenir", "Century Gothic", ui-sans-serif, sans-serif)}.story-font-accessible{font-family:var(--sv-font-body, "Atkinson Hyperlegible", "Verdana", ui-sans-serif, system-ui, sans-serif);letter-spacing:.01em}.story-root{background-color:var(--sv-bg, #f8fafc);color:var(--sv-text, #0f172a);border-color:var(--sv-border, #e2e8f0);border-radius:var(--sv-radius, .5rem)}.story-root h1,.story-root h2,.story-root h3{font-family:var(--sv-font-heading, inherit)}.story-root .font-mono,.story-root code{font-family:var(--sv-font-mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace)}.story-root [part~=toolbar],.story-root [part~=timeline],.story-root [part~=audio-guide],.story-root [part~=card]{background-color:var(--sv-surface, #ffffff);border-color:var(--sv-border, #cbd5e1)}.story-root [part~=card]{border-radius:var(--sv-radius, .5rem)}.story-root .bg-teal-700,.story-root .bg-teal-600{background-color:var(--sv-accent, #0f766e);color:var(--sv-accent-contrast, #ffffff)}.story-root .hover\\:bg-teal-800:hover,.story-root .hover\\:bg-teal-500:hover{background-color:var(--sv-accent-hover, var(--sv-accent, #115e59))}.story-root .text-teal-700,.story-root .text-teal-800,.story-root .text-teal-900{color:var(--sv-accent-ink, var(--sv-accent, #115e59))}.story-root .border-teal-700,.story-root .border-teal-600,.story-root .border-l-teal-700{border-color:var(--sv-accent, #0f766e)}.story-root .bg-teal-50{background-color:var(--sv-accent-soft, #f0fdfa)}.story-root .text-slate-500,.story-root .text-slate-600{color:var(--sv-text-muted, #475569)}.hover\\:border-slate-400:hover{--tw-border-opacity: 1;border-color:rgb(148 163 184 / var(--tw-border-opacity, 1))}.hover\\:border-teal-300:hover{--tw-border-opacity: 1;border-color:rgb(94 234 212 / var(--tw-border-opacity, 1))}.hover\\:border-teal-600:hover{--tw-border-opacity: 1;border-color:rgb(13 148 136 / var(--tw-border-opacity, 1))}.hover\\:border-teal-700:hover{--tw-border-opacity: 1;border-color:rgb(15 118 110 / var(--tw-border-opacity, 1))}.hover\\:border-l-slate-500:hover{--tw-border-opacity: 1;border-left-color:rgb(100 116 139 / var(--tw-border-opacity, 1))}.hover\\:bg-amber-100:hover{--tw-bg-opacity: 1;background-color:rgb(254 243 199 / var(--tw-bg-opacity, 1))}.hover\\:bg-amber-400:hover{--tw-bg-opacity: 1;background-color:rgb(251 191 36 / var(--tw-bg-opacity, 1))}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-amber-500\\/15:hover{background-color:#f59e0b26}.hover\\:bg-emerald-700:hover{--tw-bg-opacity: 1;background-color:rgb(4 120 87 / var(--tw-bg-opacity, 1))}.hover\\:bg-indigo-100\\/70:hover{background-color:#e0e7ffb3}.hover\\:bg-slate-100:hover{--tw-bg-opacity: 1;background-color:rgb(241 245 249 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-200:hover{--tw-bg-opacity: 1;background-color:rgb(226 232 240 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-50:hover{--tw-bg-opacity: 1;background-color:rgb(248 250 252 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800:hover{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.hover\\:bg-stone-200:hover{--tw-bg-opacity: 1;background-color:rgb(231 229 228 / var(--tw-bg-opacity, 1))}.hover\\:bg-teal-100:hover{--tw-bg-opacity: 1;background-color:rgb(204 251 241 / var(--tw-bg-opacity, 1))}.hover\\:bg-teal-400:hover{--tw-bg-opacity: 1;background-color:rgb(45 212 191 / var(--tw-bg-opacity, 1))}.hover\\:bg-teal-50:hover{--tw-bg-opacity: 1;background-color:rgb(240 253 250 / var(--tw-bg-opacity, 1))}.hover\\:bg-teal-50\\/40:hover{background-color:#f0fdfa66}.hover\\:bg-teal-500:hover{--tw-bg-opacity: 1;background-color:rgb(20 184 166 / var(--tw-bg-opacity, 1))}.hover\\:bg-teal-500\\/15:hover{background-color:#14b8a626}.hover\\:bg-teal-700:hover{--tw-bg-opacity: 1;background-color:rgb(15 118 110 / var(--tw-bg-opacity, 1))}.hover\\:bg-teal-800:hover{--tw-bg-opacity: 1;background-color:rgb(17 94 89 / var(--tw-bg-opacity, 1))}.hover\\:bg-white:hover{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.hover\\:bg-white\\/20:hover{background-color:#fff3}.hover\\:text-amber-600:hover{--tw-text-opacity: 1;color:rgb(217 119 6 / var(--tw-text-opacity, 1))}.hover\\:text-rose-500:hover{--tw-text-opacity: 1;color:rgb(244 63 94 / var(--tw-text-opacity, 1))}.hover\\:text-rose-600:hover{--tw-text-opacity: 1;color:rgb(225 29 72 / var(--tw-text-opacity, 1))}.hover\\:text-rose-700:hover{--tw-text-opacity: 1;color:rgb(190 18 60 / var(--tw-text-opacity, 1))}.hover\\:text-slate-950:hover{--tw-text-opacity: 1;color:rgb(2 6 23 / var(--tw-text-opacity, 1))}.hover\\:text-teal-800:hover{--tw-text-opacity: 1;color:rgb(17 94 89 / var(--tw-text-opacity, 1))}.hover\\:text-teal-900:hover{--tw-text-opacity: 1;color:rgb(19 78 74 / var(--tw-text-opacity, 1))}.hover\\:text-teal-950:hover{--tw-text-opacity: 1;color:rgb(4 47 46 / var(--tw-text-opacity, 1))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-amber-400:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(251 191 36 / var(--tw-ring-opacity, 1))}.focus\\:ring-amber-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(245 158 11 / var(--tw-ring-opacity, 1))}.focus\\:ring-teal-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(20 184 166 / var(--tw-ring-opacity, 1))}.focus\\:ring-teal-600:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(13 148 136 / var(--tw-ring-opacity, 1))}.focus\\:ring-teal-700:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(15 118 110 / var(--tw-ring-opacity, 1))}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-inset:focus-visible{--tw-ring-inset: inset}.focus-visible\\:ring-teal-300:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: rgb(94 234 212 / var(--tw-ring-opacity, 1))}.focus-visible\\:ring-teal-400:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: rgb(45 212 191 / var(--tw-ring-opacity, 1))}.focus-visible\\:ring-teal-600:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: rgb(13 148 136 / var(--tw-ring-opacity, 1))}.focus-visible\\:ring-teal-700:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: rgb(15 118 110 / var(--tw-ring-opacity, 1))}.focus-visible\\:ring-offset-1:focus-visible{--tw-ring-offset-width: 1px}.active\\:cursor-grabbing:active{cursor:grabbing}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:bg-slate-200:disabled{--tw-bg-opacity: 1;background-color:rgb(226 232 240 / var(--tw-bg-opacity, 1))}.disabled\\:text-slate-400:disabled{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.disabled\\:opacity-30:disabled{opacity:.3}.disabled\\:opacity-40:disabled{opacity:.4}.disabled\\:opacity-50:disabled{opacity:.5}.group:hover .group-hover\\:bg-teal-700{--tw-bg-opacity: 1;background-color:rgb(15 118 110 / var(--tw-bg-opacity, 1))}.group:hover .group-hover\\:text-teal-800{--tw-text-opacity: 1;color:rgb(17 94 89 / var(--tw-text-opacity, 1))}.dark\\:divide-slate-800:is(.dark *)>:not([hidden])~:not([hidden]){--tw-divide-opacity: 1;border-color:rgb(30 41 59 / var(--tw-divide-opacity, 1))}.dark\\:border-neutral-700:is(.dark *){--tw-border-opacity: 1;border-color:rgb(64 64 64 / var(--tw-border-opacity, 1))}.dark\\:border-neutral-800:is(.dark *){--tw-border-opacity: 1;border-color:rgb(38 38 38 / var(--tw-border-opacity, 1))}.dark\\:border-rose-800:is(.dark *){--tw-border-opacity: 1;border-color:rgb(159 18 57 / var(--tw-border-opacity, 1))}.dark\\:border-slate-700:is(.dark *){--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.dark\\:border-slate-800:is(.dark *){--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.dark\\:bg-\\[\\#111113\\]\\/85:is(.dark *){background-color:#111113d9}.dark\\:bg-\\[\\#111113\\]\\/95:is(.dark *){background-color:#111113f2}.dark\\:bg-amber-900\\/40:is(.dark *){background-color:#78350f66}.dark\\:bg-neutral-950:is(.dark *){--tw-bg-opacity: 1;background-color:rgb(10 10 10 / var(--tw-bg-opacity, 1))}.dark\\:bg-rose-950\\/40:is(.dark *){background-color:#4c051966}.dark\\:bg-slate-800:is(.dark *){--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.dark\\:bg-slate-900:is(.dark *){--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.dark\\:bg-slate-950:is(.dark *){--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.dark\\:text-amber-300:is(.dark *){--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.dark\\:text-amber-400:is(.dark *){--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.dark\\:text-rose-200:is(.dark *){--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.dark\\:text-slate-100:is(.dark *){--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.dark\\:text-slate-200:is(.dark *){--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.dark\\:text-slate-300:is(.dark *){--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.dark\\:text-slate-400:is(.dark *){--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.dark\\:text-stone-200:is(.dark *){--tw-text-opacity: 1;color:rgb(231 229 228 / var(--tw-text-opacity, 1))}.dark\\:text-stone-400:is(.dark *){--tw-text-opacity: 1;color:rgb(168 162 158 / var(--tw-text-opacity, 1))}.dark\\:hover\\:bg-neutral-800:hover:is(.dark *){--tw-bg-opacity: 1;background-color:rgb(38 38 38 / var(--tw-bg-opacity, 1))}.dark\\:hover\\:bg-slate-800:hover:is(.dark *){--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}@media(min-width:640px){.sm\\:bottom-6{bottom:1.5rem}.sm\\:left-6{left:1.5rem}.sm\\:right-6{right:1.5rem}.sm\\:top-6{top:1.5rem}.sm\\:col-span-1{grid-column:span 1 / span 1}.sm\\:col-span-2{grid-column:span 2 / span 2}.sm\\:col-span-3{grid-column:span 3 / span 3}.sm\\:col-span-4{grid-column:span 4 / span 4}.sm\\:col-span-5{grid-column:span 5 / span 5}.sm\\:col-span-8{grid-column:span 8 / span 8}.sm\\:inline{display:inline}.sm\\:inline-flex{display:inline-flex}.sm\\:w-auto{width:auto}.sm\\:max-w-\\[240px\\]{max-width:240px}.sm\\:max-w-sm{max-width:24rem}.sm\\:grid-cols-12{grid-template-columns:repeat(12,minmax(0,1fr))}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:gap-1\\.5{gap:.375rem}.sm\\:gap-3{gap:.75rem}.sm\\:p-10{padding:2.5rem}.sm\\:p-2{padding:.5rem}.sm\\:p-4{padding:1rem}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:p-8{padding:2rem}.sm\\:px-2{padding-left:.5rem;padding-right:.5rem}.sm\\:px-4{padding-left:1rem;padding-right:1rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:py-20{padding-top:5rem;padding-bottom:5rem}.sm\\:text-2xl{font-size:1.5rem;line-height:2rem}.sm\\:text-3xl{font-size:1.875rem;line-height:2.25rem}.sm\\:text-5xl{font-size:3rem;line-height:1}.sm\\:text-base{font-size:1rem;line-height:1.5rem}.sm\\:text-lg{font-size:1.125rem;line-height:1.75rem}.sm\\:text-sm{font-size:.875rem;line-height:1.25rem}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(min-width:1024px){.lg\\:absolute{position:absolute}.lg\\:sticky{position:sticky}.lg\\:inset-y-0{top:0;bottom:0}.lg\\:bottom-4{bottom:1rem}.lg\\:left-0{left:0}.lg\\:left-4{left:1rem}.lg\\:right-auto{right:auto}.lg\\:top-20{top:5rem}.lg\\:order-1{order:1}.lg\\:order-2{order:2}.lg\\:col-span-12{grid-column:span 12 / span 12}.lg\\:col-span-3{grid-column:span 3 / span 3}.lg\\:col-span-4{grid-column:span 4 / span 4}.lg\\:col-span-5{grid-column:span 5 / span 5}.lg\\:col-span-7{grid-column:span 7 / span 7}.lg\\:col-span-8{grid-column:span 8 / span 8}.lg\\:col-span-9{grid-column:span 9 / span 9}.lg\\:block{display:block}.lg\\:inline{display:inline}.lg\\:flex{display:flex}.lg\\:inline-flex{display:inline-flex}.lg\\:h-\\[52\\%\\]{height:52%}.lg\\:h-full{height:100%}.lg\\:w-\\[390px\\]{width:390px}.lg\\:w-\\[440px\\]{width:440px}.lg\\:w-full{width:100%}.lg\\:grid-cols-12{grid-template-columns:repeat(12,minmax(0,1fr))}.lg\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.lg\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.lg\\:flex-row{flex-direction:row}.lg\\:items-center{align-items:center}.lg\\:space-y-\\[26vh\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(26vh * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(26vh * var(--tw-space-y-reverse))}.lg\\:space-y-\\[28vh\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(28vh * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(28vh * var(--tw-space-y-reverse))}.lg\\:rounded-lg{border-radius:.5rem}.lg\\:border-2{border-width:2px}.lg\\:border-l{border-left-width:1px}.lg\\:border-r{border-right-width:1px}.lg\\:border-t-0{border-top-width:0px}.lg\\:bg-transparent{background-color:transparent}.lg\\:bg-gradient-to-r{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.lg\\:from-slate-900\\/20{--tw-gradient-from: rgb(15 23 42 / .2) var(--tw-gradient-from-position);--tw-gradient-to: rgb(15 23 42 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.lg\\:via-slate-900\\/10{--tw-gradient-to: rgb(15 23 42 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), rgb(15 23 42 / .1) var(--tw-gradient-via-position), var(--tw-gradient-to)}.lg\\:to-transparent{--tw-gradient-to: transparent var(--tw-gradient-to-position)}.lg\\:py-10{padding-top:2.5rem;padding-bottom:2.5rem}.lg\\:py-8{padding-top:2rem;padding-bottom:2rem}.lg\\:pb-\\[36vh\\]{padding-bottom:36vh}.lg\\:pl-\\[440px\\]{padding-left:440px}}@media(min-width:1280px){.xl\\:flex{display:flex}.xl\\:w-\\[430px\\]{width:430px}.xl\\:w-\\[480px\\]{width:480px}.xl\\:pl-\\[480px\\]{padding-left:480px}}';
let ve = null;
function Ta(e) {
  if (typeof CSSStyleSheet < "u" && "adoptedStyleSheets" in e && typeof e.adoptedStyleSheets < "u")
    ve || (ve = new CSSStyleSheet(), ve.replaceSync(dt)), e.adoptedStyleSheets = [ve];
  else {
    const t = document.createElement("style");
    t.textContent = dt, e.appendChild(t);
  }
}
class Ve extends HTMLElement {
  static get observedAttributes() {
    return ["src", "theme", "layout", "mode", "initial-beat", "enable-authoring"];
  }
  constructor() {
    super(), this._shadow = this.attachShadow({ mode: "open" }), this._mountPoint = null, this._root = null, this._props = {
      src: "",
      storyData: null,
      theme: "auto",
      themeVars: null,
      layout: "split-left",
      mode: "guided",
      initialBeat: "",
      enableAuthoring: !1
    };
  }
  connectedCallback() {
    this._mountPoint || (Ta(this._shadow), this._mountPoint = document.createElement("div"), this._mountPoint.style.width = "100%", this._mountPoint.style.height = "100%", this._mountPoint.style.display = "block", this._shadow.appendChild(this._mountPoint)), this._syncFromAttributes(), this._root || (this._root = pt(this._mountPoint)), this._render();
  }
  disconnectedCallback() {
    queueMicrotask(() => {
      !this.isConnected && this._root && (this._root.unmount(), this._root = null);
    });
  }
  attributeChangedCallback(t, a, i) {
    a !== i && (this._syncAttrToProp(t, i), this._render());
  }
  _syncFromAttributes() {
    for (const t of Ve.observedAttributes)
      this.hasAttribute(t) && this._syncAttrToProp(t, this.getAttribute(t));
  }
  _syncAttrToProp(t, a) {
    switch (t) {
      case "src":
        this._props.src = a || "";
        break;
      case "theme":
        this._props.theme = a || "auto";
        break;
      case "layout":
        this._props.layout = a || "split-left";
        break;
      case "mode":
        this._props.mode = a || "guided";
        break;
      case "initial-beat":
        this._props.initialBeat = a || "";
        break;
      case "enable-authoring":
        this._props.enableAuthoring = a === "true" || a === "";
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
  get themeVars() {
    return this._props.themeVars;
  }
  set themeVars(t) {
    this._props.themeVars = t && typeof t == "object" ? { ...t } : null, this._render();
  }
  /**
   * Apply or update --sv-* design tokens programmatically on this viewer instance.
   */
  setThemeVars(t) {
    if (t === null) {
      this._props.themeVars = null, this._render();
      return;
    }
    if (!t || typeof t != "object" || Array.isArray(t))
      throw new TypeError("setThemeVars expects an object of --sv-* CSS custom properties or null.");
    const a = { ...this._props.themeVars || {} };
    for (const [i, s] of Object.entries(t))
      s == null || s === "" ? delete a[i] : a[i] = String(s);
    this._props.themeVars = Object.keys(a).length > 0 ? a : null, this._render();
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
  _emit(t, a) {
    this.dispatchEvent(
      new CustomEvent(t, {
        detail: a,
        bubbles: !0,
        composed: !0
      })
    );
  }
  _render() {
    this._root && this._root.render(
      X.createElement(Ma, {
        src: this._props.src,
        storyData: this._props.storyData,
        theme: this._props.theme,
        themeVars: this._props.themeVars,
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
function Sa(e = "micropasts-story-viewer") {
  typeof customElements < "u" && !customElements.get(e) && customElements.define(e, Ve);
}
Sa();
export {
  Aa as AudioGuideBar,
  Na as BeatAuthorDrawer,
  Ca as CitationModal,
  zr as DEMO_STORY,
  yt as LAYOUT_MODES,
  Ve as MicroPastsStoryViewerElement,
  Fa as ModeBanner,
  xe as NarrativeRail,
  $a as STORY_MODES,
  va as StageHost,
  Ma as StoryViewer,
  xt as THEME_MODES,
  Ra as THEME_VAR_KEYS,
  Va as ThemeToggle,
  ka as TimelineStrip,
  Br as Toolbar,
  za as VIEWER_TYPES,
  ta as chronoAdapter,
  ua as compareAdapter,
  aa as dicomAdapter,
  Ne as flattenBeats,
  Tt as getAdapter,
  ja as getLangText,
  Yr as glbAdapter,
  Ba as hasAdapter,
  Ur as iiifAdapter,
  ha as imageAdapter,
  Jr as linkedArtAdapter,
  qa as listAdapters,
  C as localize,
  ca as narrativeAdapter,
  tt as normalizeStoryManifest,
  je as normalizeThemeVars,
  te as normalizeViewState,
  Qr as provenanceAdapter,
  Z as registerAdapter,
  La as registerPackageLoader,
  Sa as registerStoryViewer,
  ia as rtiAdapter,
  Da as setLangText,
  ga as splatAdapter,
  ae as tryLoadPackage,
  ba as useAudioCue,
  _r as useScrollSync,
  Pr as useStoryEngine,
  Sr as validateStoryManifest
};
//# sourceMappingURL=story-viewer.js.map
