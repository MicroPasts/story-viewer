import { jsxs as u, jsx as r, Fragment as Ce } from "react/jsx-runtime";
import Z, { forwardRef as gt, createElement as Le, useState as C, useMemo as pe, useEffect as H, useCallback as Y, useRef as U } from "react";
import { createRoot as bt } from "react-dom/client";
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gt = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), ft = (...e) => e.filter((t, o, s) => !!t && t.trim() !== "" && s.indexOf(t) === o).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Yt = {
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
const Wt = gt(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: o = 2,
    absoluteStrokeWidth: s,
    className: l = "",
    children: n,
    iconNode: d,
    ...a
  }, i) => Le(
    "svg",
    {
      ref: i,
      ...Yt,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: s ? Number(o) * 24 / Number(t) : o,
      className: ft("lucide", l),
      ...a
    },
    [
      ...d.map(([c, p]) => Le(c, p)),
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
const z = (e, t) => {
  const o = gt(
    ({ className: s, ...l }, n) => Le(Wt, {
      ref: n,
      iconNode: t,
      className: ft(`lucide-${Gt(e)}`, s),
      ...l
    })
  );
  return o.displayName = `${e}`, o;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jt = z("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xt = z("BookOpen", [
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
const Qt = z("Camera", [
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
const He = z("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Be = z("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zt = z("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const er = z("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qe = z("ChevronUp", [["path", { d: "m18 15-6-6-6 6", key: "153udz" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const tr = z("CircleAlert", [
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
const rr = z("CircleHelp", [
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
const at = z("Clock", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const wt = z("Compass", [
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
const yt = z("Copy", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ot = z("Crosshair", [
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
const ar = z("Download", [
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
const Ue = z("ExternalLink", [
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
const or = z("FastForward", [
  ["polygon", { points: "13 19 22 12 13 5 13 19", key: "587y9g" }],
  ["polygon", { points: "2 19 11 12 2 5 2 19", key: "3pweh0" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ir = z("Globe", [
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
const nr = z("Headphones", [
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
const sr = z("Image", [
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
const lr = z("Link2", [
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
const cr = z("List", [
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
const dr = z("Map", [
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
const pr = z("Maximize2", [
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
const xt = z("Minimize2", [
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
const ur = z("Moon", [
  ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z", key: "a7tn18" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hr = z("Package", [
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
const mr = z("PanelLeftClose", [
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
const gr = z("PanelLeftOpen", [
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
const vt = z("Pause", [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kt = z("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const br = z("Presentation", [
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
const fr = z("Quote", [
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
const wr = z("RotateCcw", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const yr = z("Share2", [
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
const xr = z("SlidersHorizontal", [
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
const vr = z("Sun", [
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
const kr = z("Type", [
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
const Nr = z("Volume2", [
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
const Ar = z("VolumeX", [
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
const be = z("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), Na = [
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
], Nt = ["folio", "split-left", "split-right", "overlay", "minimal"], At = ["light", "dark", "auto"], Er = ["teal", "indigo", "amber", "emerald", "rose"], Cr = ["inter", "editorial", "humanist", "geometric", "accessible"], Aa = ["guided", "freeform"], Ea = [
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
function Fe(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return {};
  const t = {};
  for (const [o, s] of Object.entries(e)) {
    if (!/^--sv-[a-z0-9-]+$/i.test(o) || s == null) continue;
    const l = String(s).trim();
    !l || /[;{}<>]|url\s*\(/i.test(l) || (t[o] = l);
  }
  return t;
}
function E(e, t = "en") {
  return typeof e == "string" ? e : e && typeof e == "object" && !Array.isArray(e) ? String(e[t] ?? e.en ?? Object.values(e)[0] ?? "") : "";
}
function Ca(e, t = "en", o = "en") {
  return typeof e == "string" ? t === o ? e : "" : e && typeof e == "object" && !Array.isArray(e) && typeof e[t] == "string" ? e[t] : "";
}
function Sa(e, t = "en", o = "", s = ["en"]) {
  const l = Array.isArray(s) && s[0] || "en";
  if (!(Array.isArray(s) && s.length > 1 || t !== l) && (typeof e != "object" || e === null))
    return o;
  const d = e && typeof e == "object" && !Array.isArray(e) ? { ...e } : typeof e == "string" && e ? { [l]: e } : {};
  return d[t] = o, d;
}
function ie(e = {}) {
  if (!e || typeof e != "object") return {};
  const t = { ...e };
  if (e.camera && typeof e.camera == "object" && (t.camera = {
    position: Array.isArray(e.camera.position) ? e.camera.position.map(Number) : void 0,
    target: Array.isArray(e.camera.target) ? e.camera.target.map(Number) : void 0,
    fov: e.camera.fov !== void 0 ? Number(e.camera.fov) : void 0
  }), Array.isArray(e.regionBox) && e.regionBox.length === 4 && (t.regionBox = e.regionBox.map((o) => Math.max(0, Math.min(1, Number(o) || 0)))), e.canvasIndex !== void 0 && (t.canvasIndex = Math.max(0, parseInt(e.canvasIndex, 10) || 0)), e.zoom !== void 0 && (t.zoom = Number(e.zoom)), Array.isArray(e.center) && e.center.length === 2 && (t.center = [Number(e.center[0]) || 0, Number(e.center[1]) || 0]), e.lightAzimuth !== void 0 && (t.lightAzimuth = Number(e.lightAzimuth)), e.lightElevation !== void 0 && (t.lightElevation = Number(e.lightElevation)), e.shaderMode !== void 0 && (t.shaderMode = String(e.shaderMode)), e.sliceIndex !== void 0 && (t.sliceIndex = Math.max(0, parseInt(e.sliceIndex, 10) || 0)), e.preset !== void 0 && (t.preset = String(e.preset)), e.mprLayout !== void 0 && (t.mprLayout = String(e.mprLayout)), e.layerOpacity !== void 0 && (t.layerOpacity = Math.max(0, Math.min(1, Number(e.layerOpacity)))), e.selectedEntityId !== void 0 && (t.selectedEntityId = String(e.selectedEntityId)), e.mmPerUnit !== void 0 && e.mmPerUnit !== null && e.mmPerUnit !== "") {
    const o = Number(e.mmPerUnit);
    Number.isFinite(o) && o > 0 && (t.mmPerUnit = o);
  }
  return e.measureUnit !== void 0 && ["mm", "cm", "in"].includes(String(e.measureUnit)) && (t.measureUnit = String(e.measureUnit)), e.paged !== void 0 && (t.paged = !!e.paged), e.badge !== void 0 && (t.badge = String(e.badge)), t;
}
function Sr(e) {
  const t = [], o = [];
  if (!e || typeof e != "object" || Array.isArray(e))
    return { valid: !1, errors: ["Story manifest must be a JSON object."], warnings: o };
  (!e.title || typeof e.title != "string" && (typeof e.title != "object" || Array.isArray(e.title))) && t.push('Manifest requires a string or localized object "title".');
  const s = Array.isArray(e.chapters) && e.chapters.length > 0, l = Array.isArray(e.beats) && e.beats.length > 0;
  !s && !l && t.push('Manifest must contain a non-empty "chapters" array (or "beats" array).'), e.theme && !At.includes(e.theme) && o.push(`Unknown theme "${e.theme}"; defaulting to "auto".`), e.layout && !Nt.includes(e.layout) && o.push(`Unknown layout "${e.layout}"; defaulting to "split-left".`);
  const n = s ? e.chapters : l ? [{ id: "ch-1", title: e.title || "Story", beats: e.beats }] : [], d = /* @__PURE__ */ new Set();
  return n.forEach((a, i) => {
    if (!a || typeof a != "object") {
      t.push(`Chapter at index ${i} must be an object.`);
      return;
    }
    if (!Array.isArray(a.beats) || a.beats.length === 0) {
      t.push(`Chapter "${a.title || a.id || i}" must contain at least one beat.`);
      return;
    }
    a.beats.forEach((c, p) => {
      if (!c || typeof c != "object") {
        t.push(`Beat at chapter ${i}, index ${p} must be an object.`);
        return;
      }
      const h = c.id || `beat-${i + 1}-${p + 1}`;
      d.has(h) && o.push(`Duplicate beat id "${h}".`), d.add(h), (!c.viewer || typeof c.viewer != "string") && t.push(`Beat "${h}" is missing a "viewer" adapter identifier.`), !c.title && !c.narrative && o.push(`Beat "${h}" has neither "title" nor "narrative".`);
    });
  }), {
    valid: t.length === 0,
    errors: t,
    warnings: o
  };
}
function it(e) {
  const t = Sr(e);
  if (!t.valid)
    throw new Error(t.errors.join(" "));
  const s = (Array.isArray(e.chapters) && e.chapters.length > 0 ? e.chapters : [{ id: "ch-1", title: e.title || "Narrative", beats: e.beats || [] }]).map((l, n) => {
    const d = l.id || `ch-${n + 1}`, a = (l.beats || []).map((i, c) => {
      const p = i.id || `beat-${n + 1}-${c + 1}`;
      return {
        id: p,
        chapterId: d,
        chapterTitle: l.title || `Chapter ${n + 1}`,
        title: i.title || `Beat ${c + 1}`,
        narrative: i.narrative || "",
        viewer: String(i.viewer || "iiif").toLowerCase(),
        src: i.src || "",
        summarySrc: i.summarySrc || "",
        data: i.data ?? null,
        viewState: ie(i.viewState || {}),
        citations: Array.isArray(i.citations) ? i.citations.filter((h) => h && (h.label || h.url)) : [],
        media: Array.isArray(i.media) ? i.media.filter((h) => h && h.src).map((h) => ({
          type: ["image", "video", "audio"].includes(h.type) ? h.type : "image",
          src: String(h.src),
          caption: h.caption || "",
          alt: h.alt || ""
        })) : [],
        audioCue: i.audioCue && typeof i.audioCue == "object" ? i.audioCue : null,
        compare: i.compare && typeof i.compare == "object" ? i.compare : null,
        hotspots: Array.isArray(i.hotspots) ? i.hotspots.filter((h) => h && h.label).map((h, y) => ({
          id: h.id || `${p}-hs-${y + 1}`,
          label: h.label,
          viewState: ie(h.viewState || {})
        })) : [],
        prompt: i.prompt && typeof i.prompt == "object" && (i.prompt.question || i.prompt.focusViewState) ? {
          question: i.prompt.question || "",
          hint: i.prompt.hint || "",
          answer: i.prompt.answer || "",
          focusViewState: i.prompt.focusViewState ? ie(i.prompt.focusViewState) : null
        } : null,
        coverImage: i.coverImage ? String(i.coverImage) : "",
        timelineEventId: i.timelineEventId || null,
        date: i.date ? String(i.date) : "",
        location: i.location && typeof i.location == "object" ? {
          lat: i.location.lat !== "" && i.location.lat !== void 0 ? Number(i.location.lat) : void 0,
          lng: i.location.lng !== "" && i.location.lng !== void 0 ? Number(i.location.lng) : void 0,
          place: i.location.place ? String(i.location.place) : ""
        } : null,
        caption: i.caption || "",
        sourceUrl: i.sourceUrl || i.src || "",
        durationMs: Number(i.durationMs) > 0 ? Number(i.durationMs) : 8e3
      };
    });
    return {
      id: d,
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
    theme: At.includes(e.theme) ? e.theme : "auto",
    accent: Er.includes(e.accent) ? e.accent : "teal",
    font: Cr.includes(e.font) ? e.font : "inter",
    themeVars: Fe(e.themeVars),
    logos: Array.isArray(e.logos) ? e.logos.filter((l) => l && l.url).map((l) => ({
      url: String(l.url),
      alt: l.alt ? String(l.alt) : "Institutional logo",
      href: l.href ? String(l.href) : ""
    })) : [],
    layout: e.layout === "shorthand" ? "folio" : Nt.includes(e.layout) ? e.layout : "split-left",
    timeline: e.timeline && typeof e.timeline == "object" ? e.timeline : null,
    hero: e.hero && typeof e.hero == "object" ? e.hero : null,
    audioGuide: e.audioGuide && typeof e.audioGuide == "object" ? e.audioGuide : null,
    languages: Array.isArray(e.languages) && e.languages.length > 0 ? e.languages.map((l) => String(l).toLowerCase()) : ["en"],
    chapters: s,
    warnings: t.warnings
  };
}
function Se(e) {
  if (!e || !Array.isArray(e.chapters)) return [];
  const t = [];
  return e.chapters.forEach((o, s) => {
    (o.beats || []).forEach((l, n) => {
      t.push({
        ...l,
        globalIndex: t.length,
        chapterIndex: s,
        beatInChapterIndex: n
      });
    });
  }), t;
}
function nt() {
  if (typeof window > "u") return null;
  const t = (window.location.hash || "").match(/beat=([^&]+)/);
  return t ? decodeURIComponent(t[1]) : null;
}
function Mr(e) {
  if (!(typeof window > "u" || !e))
    try {
      const t = `#beat=${encodeURIComponent(e)}`;
      window.location.hash !== t && window.history.replaceState(null, "", t);
    } catch {
    }
}
function Tr({
  src: e,
  storyData: t,
  initialBeat: o,
  initialMode: s = "guided",
  syncHash: l = !0,
  onStoryLoaded: n,
  onBeatChange: d,
  onModeChange: a,
  onStoryError: i
}) {
  const [c, p] = C(null), [h, y] = C(!1), [x, m] = C(null), [g, N] = C(0), [v, w] = C(s === "freeform" ? "freeform" : "guided"), [f, S] = C(!1), [B, D] = C({}), A = pe(() => Se(c), [c]), F = A[g] || null;
  H(() => {
    let P = !1;
    async function L() {
      if (m(null), t) {
        try {
          const I = typeof t == "string" ? JSON.parse(t) : t, V = it(I);
          if (P) return;
          p(V), n == null || n({ story: V, beatCount: Se(V).length });
        } catch (I) {
          if (P) return;
          const V = (I == null ? void 0 : I.message) || "Failed to parse storyData.";
          m(V), i == null || i({ message: V });
        }
        return;
      }
      if (!e) {
        p(null);
        return;
      }
      y(!0);
      try {
        const I = await fetch(e);
        if (!I.ok)
          throw new Error(`HTTP ${I.status} while loading story manifest from ${e}`);
        const V = await I.json(), W = it(V);
        if (P) return;
        p(W), n == null || n({ story: W, beatCount: Se(W).length });
      } catch (I) {
        if (P) return;
        const V = (I == null ? void 0 : I.message) || "Failed to load story manifest.";
        m(V), i == null || i({ message: V });
      } finally {
        P || y(!1);
      }
    }
    return L(), () => {
      P = !0;
    };
  }, [e, t]), H(() => {
    var V;
    if (!A.length) return;
    const L = (l ? nt() : null) ?? o;
    let I = 0;
    if (L != null && L !== "") {
      const W = A.findIndex((X) => X.id === String(L));
      if (W >= 0)
        I = W;
      else {
        const X = Number(L);
        Number.isInteger(X) && X >= 0 && X < A.length && (I = X);
      }
    }
    N(I), D(ie(((V = A[I]) == null ? void 0 : V.viewState) || {}));
  }, [c, o, l]), H(() => {
    if (!l || !A.length) return;
    const P = () => {
      var V;
      const L = nt();
      if (!L) return;
      const I = A.findIndex((W) => W.id === L);
      I >= 0 && I !== g && (N(I), D(ie(((V = A[I]) == null ? void 0 : V.viewState) || {})));
    };
    return window.addEventListener("hashchange", P), () => window.removeEventListener("hashchange", P);
  }, [l, A, g]);
  const j = Y(
    (P, { snapToGuided: L = !1 } = {}) => {
      if (!A.length) return;
      let I = g;
      if (typeof P == "number")
        I = Math.max(0, Math.min(A.length - 1, P));
      else if (typeof P == "string") {
        const W = A.findIndex((X) => X.id === P);
        W >= 0 && (I = W);
      }
      const V = A[I];
      V && (N(I), D(ie(V.viewState || {})), l && Mr(V.id), L && v !== "guided" && (w("guided"), a == null || a({ mode: "guided", reason: "return-to-narrative" })), d == null || d({
        beat: V,
        index: I,
        total: A.length,
        chapterId: V.chapterId
      }));
    },
    [A, g, l, v, d, a]
  ), _ = Y(() => {
    g < A.length - 1 ? j(g + 1) : S(!1);
  }, [g, A.length, j]), $ = Y(() => {
    g > 0 && j(g - 1);
  }, [g, j]), O = Y(
    (P, L = "user") => {
      const I = P === "freeform" ? "freeform" : "guided";
      I !== v && (w(I), I === "freeform" && S(!1), a == null || a({ mode: I, reason: L }));
    },
    [v, a]
  ), R = Y(() => {
    F && (D(ie(F.viewState || {})), w("guided"), a == null || a({ mode: "guided", reason: "return-to-narrative" }));
  }, [F, a]), T = Y(
    (P) => {
      P && typeof P == "object" && D((L) => ie({ ...L, ...P })), v === "guided" && (w("freeform"), S(!1), a == null || a({ mode: "freeform", reason: "stage-interaction" }));
    },
    [v, a]
  );
  return H(() => {
    if (!f || v !== "guided" || !F) return;
    const P = F.durationMs || 8e3, L = setTimeout(() => {
      g < A.length - 1 ? j(g + 1) : S(!1);
    }, P);
    return () => clearTimeout(L);
  }, [f, v, F, g, A.length, j]), {
    story: c,
    beats: A,
    activeBeat: F,
    activeBeatIndex: g,
    loading: h,
    error: x,
    mode: v,
    isPlaying: f,
    liveViewState: B,
    setLiveViewState: D,
    setIsPlaying: S,
    setMode: O,
    goToBeat: j,
    nextBeat: _,
    prevBeat: $,
    returnToNarrative: R,
    handleStageInteraction: T
  };
}
function Pr({
  containerRef: e,
  beatIds: t,
  activeBeatId: o,
  enabled: s = !0,
  layoutKey: l = "",
  onSelectBeat: n
}) {
  const d = U(/* @__PURE__ */ new Map()), a = U(!1), i = U(null), c = U(null), p = U(o), h = U(n);
  p.current = o, h.current = n;
  const y = Y(
    (m) => (g) => {
      g ? d.current.set(m, g) : d.current.delete(m);
    },
    []
  ), x = Y((m) => {
    const g = d.current.get(m);
    g && (a.current = !0, clearTimeout(i.current), g.scrollIntoView({ behavior: "smooth", block: "center" }), i.current = setTimeout(() => {
      a.current = !1;
    }, 650));
  }, []);
  return H(() => {
    if (!s || !t.length) return;
    const m = (e == null ? void 0 : e.current) || null;
    if (!m) return;
    const g = () => {
      var D, A, F;
      if (a.current) return;
      const v = m.getBoundingClientRect();
      if (!v.height) return;
      if (m.scrollTop <= 4) {
        const j = t[0];
        j && j !== p.current && ((D = h.current) == null || D.call(h, j));
        return;
      }
      if (m.scrollTop + m.clientHeight >= m.scrollHeight - 4) {
        const j = t[t.length - 1];
        j && j !== p.current && ((A = h.current) == null || A.call(h, j));
        return;
      }
      const w = v.top + v.height * 0.22, f = v.top + v.height * 0.52;
      let S = null, B = 1 / 0;
      for (const j of t) {
        const _ = d.current.get(j);
        if (!_) continue;
        const $ = _.getBoundingClientRect();
        if ($.bottom < v.top || $.top > v.bottom) continue;
        if ($.top <= w && $.bottom >= w) {
          S = j;
          break;
        }
        if ($.top > f) continue;
        const O = $.top + $.height / 2, R = Math.abs(O - w);
        R < B && (B = R, S = j);
      }
      S && S !== p.current && ((F = h.current) == null || F.call(h, S));
    }, N = () => {
      c.current || (c.current = requestAnimationFrame(() => {
        c.current = null, g();
      }));
    };
    return m.addEventListener("scroll", N, { passive: !0 }), () => {
      m.removeEventListener("scroll", N), c.current && (cancelAnimationFrame(c.current), c.current = null), clearTimeout(i.current);
    };
  }, [s, e, t.join("|"), l]), { registerCardRef: y, scrollToBeat: x };
}
const _r = {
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
function Ir({
  storyTitle: e,
  logos: t = [],
  activeBeatIndex: o,
  totalBeats: s,
  mode: l,
  isPlaying: n,
  showToc: d,
  showAuthorDrawer: a,
  enableAuthoring: i = !1,
  showChronoView: c,
  isFullscreen: p,
  linkCopied: h = !1,
  languages: y = ["en"],
  activeLang: x = "en",
  showReadingSettings: m = !1,
  onChangeLang: g,
  onToggleReadingSettings: N,
  onOpenCite: v,
  onPrev: w,
  onNext: f,
  onTogglePlay: S,
  onToggleMode: B,
  onToggleToc: D,
  onToggleAuthorDrawer: A,
  onToggleChronoView: F,
  onShareBeat: j,
  onTogglePresentation: _,
  onToggleFullscreen: $
}) {
  const O = (R) => String(R).padStart(2, "0");
  return /* @__PURE__ */ u(
    "header",
    {
      part: "toolbar",
      role: "banner",
      className: "flex flex-wrap items-center justify-between gap-2 sm:gap-3 px-2.5 sm:px-4 py-2 border-b border-slate-200 bg-white z-20 shrink-0",
      children: [
        /* @__PURE__ */ u("div", { className: "flex items-center gap-2.5 min-w-0", children: [
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: D,
              "aria-expanded": d,
              "aria-controls": "story-toc-dialog",
              "aria-label": "Toggle table of contents (M)",
              title: "Table of contents (M)",
              className: `p-2 rounded-md border text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1 ${d ? "border-teal-700 bg-teal-50 text-teal-900" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"}`,
              children: /* @__PURE__ */ r(cr, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          ),
          t.length > 0 && /* @__PURE__ */ r("div", { className: "hidden md:flex items-center gap-1.5 shrink-0", children: t.slice(0, 3).map((R, T) => {
            const P = /* @__PURE__ */ r(
              "img",
              {
                src: R.url,
                alt: R.alt || "Institutional logo",
                className: "h-6 max-w-[88px] object-contain"
              }
            );
            return R.href ? /* @__PURE__ */ r("a", { href: R.href, target: "_blank", rel: "noopener noreferrer", className: "shrink-0", children: P }, T) : /* @__PURE__ */ r("span", { className: "shrink-0", children: P }, T);
          }) }),
          /* @__PURE__ */ u("div", { className: "min-w-0", children: [
            /* @__PURE__ */ r("h1", { className: "text-sm sm:text-base font-semibold tracking-tight text-slate-900 truncate", children: e || "Heritage Story" }),
            /* @__PURE__ */ u("p", { className: "text-[11px] font-mono text-slate-600", children: [
              "Beat ",
              s > 0 ? O(o + 1) : "00",
              " / ",
              O(s)
            ] })
          ] })
        ] }),
        /* @__PURE__ */ u("div", { className: "flex items-center gap-1", role: "group", "aria-label": "Story navigation", children: [
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: w,
              disabled: o <= 0,
              "aria-label": "Previous beat (K or Arrow Up)",
              title: "Previous beat (K)",
              className: "p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1",
              children: /* @__PURE__ */ r(Zt, { className: "w-4 h-4", "aria-hidden": "true" })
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
                n ? /* @__PURE__ */ r(vt, { className: "w-3.5 h-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ r(kt, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
                /* @__PURE__ */ r("span", { className: "hidden sm:inline", children: n ? "Pause" : "Tour" })
              ]
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: f,
              disabled: o >= s - 1,
              "aria-label": "Next beat (J or Arrow Down)",
              title: "Next beat (J)",
              className: "p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1",
              children: /* @__PURE__ */ r(er, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          )
        ] }),
        /* @__PURE__ */ u("div", { className: "flex flex-wrap items-center gap-1 sm:gap-1.5", children: [
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              onClick: F,
              "aria-pressed": c,
              "aria-label": "Toggle whole-story ChronoManifest map view",
              title: "View entire story in ChronoManifest",
              className: `flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1 ${c ? "border-teal-700 bg-teal-700 text-white" : "border-slate-300 bg-white text-slate-800 hover:bg-slate-100"}`,
              children: [
                /* @__PURE__ */ r(dr, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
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
                    onClick: () => l !== "guided" && B(),
                    "aria-pressed": l === "guided",
                    title: "Guided narrative mode (E)",
                    className: `flex items-center gap-1 px-2 py-1 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${l === "guided" ? "bg-teal-700 text-white font-semibold shadow-sm" : "text-slate-700 hover:text-slate-950"}`,
                    children: [
                      /* @__PURE__ */ r(Xt, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
                      /* @__PURE__ */ r("span", { className: "hidden md:inline", children: "Guided" })
                    ]
                  }
                ),
                /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    onClick: () => l !== "freeform" && B(),
                    "aria-pressed": l === "freeform",
                    title: "Freeform explore mode (E)",
                    className: `flex items-center gap-1 px-2 py-1 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${l === "freeform" ? "bg-teal-700 text-white font-semibold shadow-sm" : "text-slate-700 hover:text-slate-950"}`,
                    children: [
                      /* @__PURE__ */ r(wt, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
                      /* @__PURE__ */ r("span", { className: "hidden md:inline", children: "Freeform" })
                    ]
                  }
                )
              ]
            }
          ),
          i && /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: A,
              "aria-expanded": a,
              "aria-label": "Toggle curator view-state authoring drawer",
              title: "Curator ViewState Capture",
              className: `p-2 rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1 ${a ? "border-teal-700 bg-teal-50 text-teal-900" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"}`,
              children: /* @__PURE__ */ r(xr, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          ),
          y.length > 1 && /* @__PURE__ */ u("div", { className: "inline-flex items-center gap-1 px-1.5 sm:px-2 py-1 rounded-md border border-slate-300 bg-white text-xs text-slate-700", children: [
            /* @__PURE__ */ r(ir, { className: "w-3.5 h-3.5 text-teal-700", "aria-hidden": "true" }),
            /* @__PURE__ */ r(
              "select",
              {
                "aria-label": "Exhibition language",
                value: x,
                onChange: (R) => g == null ? void 0 : g(R.target.value),
                className: "bg-transparent text-xs font-semibold uppercase focus:outline-none cursor-pointer",
                children: y.map((R) => /* @__PURE__ */ r("option", { value: R, children: R.toUpperCase() }, R))
              }
            )
          ] }),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: N,
              "aria-expanded": m,
              "aria-label": "Reading and accessibility settings",
              title: "Reading settings (text size, spacing, contrast)",
              className: `inline-flex p-1.5 sm:p-2 rounded-md border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1 ${m ? "border-teal-700 bg-teal-50 text-teal-900" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"}`,
              children: /* @__PURE__ */ r(kr, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: v,
              "aria-label": "Cite this exhibition",
              title: "Cite this exhibition (APA, Chicago, BibTeX)",
              className: "inline-flex p-1.5 sm:p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1",
              children: /* @__PURE__ */ r(fr, { className: "w-4 h-4", "aria-hidden": "true" })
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
              children: h ? /* @__PURE__ */ r(He, { className: "w-4 h-4 text-teal-700", "aria-hidden": "true" }) : /* @__PURE__ */ r(yr, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: _,
              "aria-label": "Enter presentation mode (P)",
              title: "Presentation / Kiosk mode (P)",
              className: "hidden sm:inline-flex p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1",
              children: /* @__PURE__ */ r(br, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          ),
          /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: $,
              "aria-label": p ? "Exit fullscreen" : "Enter fullscreen",
              title: p ? "Exit fullscreen" : "Fullscreen",
              className: "hidden sm:inline-flex p-2 rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-1",
              children: p ? /* @__PURE__ */ r(xt, { className: "w-4 h-4", "aria-hidden": "true" }) : /* @__PURE__ */ r(pr, { className: "w-4 h-4", "aria-hidden": "true" })
            }
          )
        ] })
      ]
    }
  );
}
function ne({ packageName: e, label: t, beat: o, viewState: s }) {
  return /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center p-6 bg-slate-50", children: /* @__PURE__ */ u("div", { className: "max-w-lg w-full rounded-lg border border-slate-200 bg-white p-6 space-y-4 shadow-sm", children: [
    /* @__PURE__ */ u("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ r("div", { className: "w-10 h-10 rounded-lg bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center shrink-0", children: /* @__PURE__ */ r(hr, { className: "w-5 h-5", "aria-hidden": "true" }) }),
      /* @__PURE__ */ u("div", { className: "min-w-0", children: [
        /* @__PURE__ */ r("p", { className: "text-[11px] font-mono uppercase tracking-wider text-teal-800 font-semibold", children: "Optional Peer Package Not Installed" }),
        /* @__PURE__ */ u("h3", { className: "text-base font-semibold text-slate-900 truncate", children: [
          t,
          " · ",
          /* @__PURE__ */ r("code", { className: "font-mono text-xs text-slate-700", children: e })
        ] })
      ] })
    ] }),
    o.caption && /* @__PURE__ */ r("p", { className: "text-sm text-slate-700 leading-relaxed", children: o.caption }),
    /* @__PURE__ */ u("div", { className: "rounded-md bg-slate-900 text-teal-300 p-3 text-xs font-mono overflow-x-auto", children: [
      "npm install ",
      e
    ] }),
    s && Object.keys(s).length > 0 && /* @__PURE__ */ u("details", { className: "text-xs", children: [
      /* @__PURE__ */ r("summary", { className: "cursor-pointer font-mono text-slate-700 hover:text-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded", children: "Saved Beat ViewState" }),
      /* @__PURE__ */ r("pre", { className: "mt-2 p-2.5 rounded bg-slate-100 text-slate-800 font-mono text-[11px] overflow-x-auto", children: JSON.stringify(s, null, 2) })
    ] }),
    o.sourceUrl && /* @__PURE__ */ u(
      "a",
      {
        href: o.sourceUrl,
        target: "_blank",
        rel: "noopener noreferrer",
        className: "inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 hover:text-teal-900 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded",
        children: [
          "Open source resource ",
          /* @__PURE__ */ r(Ue, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
        ]
      }
    )
  ] }) });
}
function zr(e) {
  return String(e || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
function ue(e) {
  if (!e) return "";
  if (typeof e == "string") return e;
  if (Array.isArray(e)) {
    for (const t of e) {
      const o = ue(t);
      if (o) return o;
    }
    return "";
  }
  if (typeof e == "object") {
    if (typeof e.value == "string") return e.value;
    if (typeof e.chars == "string") return e.chars;
    const t = e.en || Object.values(e)[0];
    return ue(t);
  }
  return "";
}
function ge(e, t, o) {
  if (!e || !t || !o) return null;
  const s = String(e).match(
    /xywh=percent:([\d.]+),([\d.]+),([\d.]+),([\d.]+)/i
  );
  if (s) {
    const [, n, d, a, i] = s.map(Number);
    return [
      Math.max(0, Math.min(1, n / 100)),
      Math.max(0, Math.min(1, d / 100)),
      Math.max(0.02, Math.min(1, a / 100)),
      Math.max(0.02, Math.min(1, i / 100))
    ];
  }
  const l = String(e).match(/xywh=([\d.]+),([\d.]+),([\d.]+),([\d.]+)/i);
  if (l) {
    const [, n, d, a, i] = l.map(Number);
    return [
      Math.max(0, Math.min(1, n / t)),
      Math.max(0, Math.min(1, d / o)),
      Math.max(0.02, Math.min(1, a / t)),
      Math.max(0.02, Math.min(1, i / o))
    ];
  }
  return null;
}
function Ve(e, t, o) {
  var s;
  if (!e) return null;
  if (typeof e == "string")
    return ge(e, t, o);
  if (Array.isArray(e)) {
    for (const l of e) {
      const n = Ve(l, t, o);
      if (n) return n;
    }
    return null;
  }
  if (typeof e == "object") {
    if (typeof e.id == "string") {
      const n = ge(e.id, t, o);
      if (n) return n;
    }
    if (typeof e.source == "string") {
      const n = ge(e.source, t, o);
      if (n) return n;
    }
    const l = Array.isArray(e.selector) ? e.selector : e.selector ? [e.selector] : [];
    for (const n of l)
      if (typeof n == "string") {
        const d = ge(n, t, o);
        if (d) return d;
      } else if (n && typeof n == "object") {
        const d = n.value || ((s = n.default) == null ? void 0 : s.value) || "", a = ge(d, t, o);
        if (a) return a;
      }
  }
  return null;
}
function Et(e, t, o) {
  if (!Array.isArray(e) || e.length !== 4 || !t || !o) return null;
  const [s, l, n, d] = e.map(Number);
  return [s, l, n, d].every(Number.isFinite) ? [
    Math.max(0, Math.min(1, s / t)),
    Math.max(0, Math.min(1, l / o)),
    Math.max(0.02, Math.min(1, n / t)),
    Math.max(0.02, Math.min(1, d / o))
  ] : null;
}
function $r(e, t, o) {
  if (!Array.isArray(e) || e.length < 2 || !t || !o) return null;
  const s = e.map((c) => Number(Array.isArray(c) ? c[0] : c == null ? void 0 : c.x)).filter(Number.isFinite), l = e.map((c) => Number(Array.isArray(c) ? c[1] : c == null ? void 0 : c.y)).filter(Number.isFinite);
  if (!s.length || !l.length) return null;
  const n = Math.min(...s), d = Math.min(...l), a = Math.max(...s), i = Math.max(...l);
  return Et([n, d, Math.max(1, a - n), Math.max(1, i - d)], t, o);
}
function st(e) {
  var d, a;
  if (!e || typeof e != "object") return [];
  const t = [], o = /* @__PURE__ */ new Set(), s = (i, c, p, h) => {
    if (!h) return;
    const y = i || `${p}:${h.map((m) => m.toFixed(4)).join(",")}`;
    if (o.has(y)) return;
    o.add(y);
    const x = zr(c) || `Annotation ${t.length + 1}`;
    t.push({
      id: i || `iiif-hs-${p}-${t.length}`,
      label: x.length > 60 ? `${x.slice(0, 59)}…` : x,
      fullText: x,
      viewState: {
        canvasIndex: p,
        regionBox: h
      }
    });
  };
  if (Array.isArray(e.canvases) && (e.canvases.forEach((i, c) => {
    var x, m;
    const p = Number(i.canvasWidth) || Number((x = i.image) == null ? void 0 : x.width) || 0, h = Number(i.canvasHeight) || Number((m = i.image) == null ? void 0 : m.height) || 0;
    if (!p || !h) return;
    (Array.isArray(i.annotations) ? i.annotations : []).forEach((g, N) => {
      const v = Et(g.xywh, p, h) || $r(g.polygon, p, h) || Ve(g.target, p, h);
      if (!v) return;
      const w = g.text || ue(g.rawText) || `Annotation ${N + 1}`;
      s(g.id || `iiif-hs-${c}-${N}`, w, c, v);
    });
  }), t.length > 0))
    return t.slice(0, 24);
  const l = e.raw || e;
  return (l.items || ((a = (d = l.sequences) == null ? void 0 : d[0]) == null ? void 0 : a.canvases) || []).forEach((i, c) => {
    var g, N, v, w, f, S;
    const p = (w = (v = (N = (g = i.items) == null ? void 0 : g[0]) == null ? void 0 : N.items) == null ? void 0 : v[0]) == null ? void 0 : w.body, h = (S = (f = i.images) == null ? void 0 : f[0]) == null ? void 0 : S.resource, y = Number(i.width) || Number(p == null ? void 0 : p.width) || Number(h == null ? void 0 : h.width) || 0, x = Number(i.height) || Number(p == null ? void 0 : p.height) || Number(h == null ? void 0 : h.height) || 0;
    if (!y || !x) return;
    [
      ...Array.isArray(i.annotations) ? i.annotations : [],
      ...Array.isArray(i.otherContent) ? i.otherContent : []
    ].forEach((B) => {
      ((B == null ? void 0 : B.items) || (B == null ? void 0 : B.resources) || []).forEach((A, F) => {
        const j = A.target ?? A.on, _ = Ve(j, y, x);
        if (!_) return;
        const $ = ue(A.body) || ue(A.resource) || ue(A.label) || `Annotation ${t.length + 1}`;
        s(A.id || A["@id"] || `iiif-hs-${c}-${F}`, $, c, _);
      });
    });
  }), t.slice(0, 24);
}
function lt(e, t) {
  var l, n;
  if (Array.isArray(e == null ? void 0 : e.canvases) && e.canvases.length > 0)
    return e.canvases.map((d, a) => {
      var i, c;
      return {
        id: d.id || `canvas-${a}`,
        width: Number(d.canvasWidth) || Number((i = d.image) == null ? void 0 : i.width) || 2e3,
        height: Number(d.canvasHeight) || Number((c = d.image) == null ? void 0 : c.height) || 2e3
      };
    });
  const o = t || (e == null ? void 0 : e.raw) || e;
  return !o || typeof o != "object" ? [] : (o.items || ((n = (l = o.sequences) == null ? void 0 : l[0]) == null ? void 0 : n.canvases) || []).map((d, a) => {
    var p, h, y, x, m, g;
    const i = (x = (y = (h = (p = d.items) == null ? void 0 : p[0]) == null ? void 0 : h.items) == null ? void 0 : y[0]) == null ? void 0 : x.body, c = (g = (m = d.images) == null ? void 0 : m[0]) == null ? void 0 : g.resource;
    return {
      id: d.id || d["@id"] || `canvas-${a}`,
      width: Number(d.width) || Number(i == null ? void 0 : i.width) || Number(c == null ? void 0 : c.width) || 2e3,
      height: Number(d.height) || Number(i == null ? void 0 : i.height) || Number(c == null ? void 0 : c.height) || 2e3
    };
  });
}
function jr(e, t) {
  if (!Array.isArray(e) || e.length !== 4) return;
  const [o, s, l, n] = e.map(Number);
  if (![o, s, l, n].every(Number.isFinite)) return;
  const d = (t == null ? void 0 : t.width) || 2e3, a = (t == null ? void 0 : t.height) || 2e3;
  return [
    Math.round(Math.max(0, Math.min(1, o)) * d),
    Math.round(Math.max(0, Math.min(1, s)) * a),
    Math.round(Math.max(0.02, Math.min(1, l)) * d),
    Math.round(Math.max(0.02, Math.min(1, n)) * a)
  ];
}
function ct(e, t, o) {
  var a, i, c, p, h, y, x, m, g, N;
  if (!e || !t) return;
  const s = typeof t.canvasIndex == "number" ? t.canvasIndex : 0, l = o[s], n = jr(t.regionBox, l), d = !!t._highlightRegion;
  if (n) {
    const v = ((a = e.state) == null ? void 0 : a.canvasIndex) === s, w = e.osdController, f = !!((p = (c = (i = w == null ? void 0 : w.osd) == null ? void 0 : i.world) == null ? void 0 : c.getItemAt) != null && p.call(c, 0));
    if (v && f && typeof w.focusAnnotation == "function") {
      (h = w.setStructureRegion) == null || h.call(w, d ? n : null, d && l || null), w.focusAnnotation({
        xywh: n,
        canvasSize: l || null
      });
      return;
    }
    (y = e.goToCanvas) == null || y.call(
      e,
      s,
      d ? { focusRegion: n, exactRegion: n } : { focusRegion: n }
    );
  } else
    (m = (x = e.osdController) == null ? void 0 : x.setStructureRegion) == null || m.call(x, null), typeof t.canvasIndex == "number" && ((g = e.state) == null ? void 0 : g.canvasIndex) !== s && ((N = e.goToCanvas) == null || N.call(e, s));
}
function Dr({ beat: e, viewState: t, theme: o, onInteraction: s, onManifestHotspots: l }) {
  var x;
  const n = U(null), d = U(null), a = U([]), i = U(null), c = U(!1), p = U(t);
  p.current = t;
  const [h, y] = C({ checked: !1, available: !1, mod: null });
  if (H(() => {
    let m = !1;
    return se("@micropasts/iiif-viewer", null).then((g) => {
      m || y({ checked: !0, ...g });
    }), () => {
      m = !0;
    };
  }, []), H(() => {
    var B, D, A, F, j;
    if (!h.available || !((B = h.mod) != null && B.IIIFViewer) || !n.current) return;
    const m = n.current;
    m.innerHTML = "";
    let g = !1, N = null, v = null;
    c.current = !1, i.current = null, a.current = [];
    const w = (_, $) => {
      if (g) return;
      const O = _ ? st(_) : [], R = $ ? st($) : [], T = O.length >= R.length ? O : R;
      T.length > 0 && (l == null || l(e.id, T));
    }, f = new h.mod.IIIFViewer(m, {
      manifestUrl: e.src || "",
      theme: "light",
      height: "100%",
      showUrlInput: !1,
      showSidebar: !1,
      allowManifestDrop: !1,
      externalViewers: !1,
      onManifestLoad: (_, $) => {
        var O, R, T;
        g || ((T = (R = (O = d.current) == null ? void 0 : O.osdController) == null ? void 0 : R.setAnnotationsVisible) == null || T.call(R, !1), i.current = _ || null, a.current = lt(_, $), c.current = !0, w(_, $), N = setTimeout(() => {
          var P, L;
          g || !d.current || ((L = (P = d.current.osdController) == null ? void 0 : P.setAnnotationsVisible) == null || L.call(P, !1), ct(d.current, p.current, a.current));
        }, 0));
      },
      onCanvasChange: () => {
        var _, $, O;
        g || !i.current || ((O = ($ = (_ = d.current) == null ? void 0 : _.osdController) == null ? void 0 : $.setAnnotationsVisible) == null || O.call($, !1), clearTimeout(v), v = setTimeout(() => {
          var R, T, P;
          !g && i.current && ((P = (T = (R = d.current) == null ? void 0 : R.osdController) == null ? void 0 : T.setAnnotationsVisible) == null || P.call(T, !1), w(i.current, null));
        }, 400));
      }
    });
    if (f.wrapper) {
      f.wrapper.style.height = "100%", f.wrapper.style.width = "100%";
      const _ = (A = (D = f.wrapper).querySelector) == null ? void 0 : A.call(D, '[data-el="viewer-root"]');
      _ && (_.style.height = "100%", _.style.minHeight = "0", _.classList.remove("rounded-xl", "border", "shadow-lg")), requestAnimationFrame(() => {
        var $;
        g || ($ = f.handleViewportResize) == null || $.call(f);
      });
    }
    (j = (F = f.osdController) == null ? void 0 : F.setAnnotationsVisible) == null || j.call(F, !1), d.current = f, e.src && fetch(e.src).then((_) => _.ok ? _.json() : null).then((_) => {
      g || !_ || (a.current.length === 0 && (a.current = lt(null, _)), i.current || w(null, _));
    }).catch(() => {
    });
    const S = () => {
      var _, $;
      s == null || s({
        canvasIndex: ((_ = p.current) == null ? void 0 : _.canvasIndex) ?? 0,
        regionBox: ($ = p.current) == null ? void 0 : $.regionBox
      });
    };
    return m.addEventListener("pointerdown", S), () => {
      var _;
      g = !0, clearTimeout(N), clearTimeout(v), m.removeEventListener("pointerdown", S), c.current = !1, i.current = null, d.current = null, (_ = f == null ? void 0 : f.destroy) == null || _.call(f);
    };
  }, [h, e.id, e.src, o]), H(() => {
    var g, N, v, w;
    const m = d.current;
    if (!(!m || !c.current)) {
      if ((N = (g = m.osdController) == null ? void 0 : g.setAnnotationsVisible) == null || N.call(g, !1), !(t != null && t._highlightRegion) && !(t != null && t._focusNonce)) {
        (w = (v = m.osdController) == null ? void 0 : v.setStructureRegion) == null || w.call(v, null);
        return;
      }
      ct(m, t, a.current);
    }
  }, [
    t == null ? void 0 : t.canvasIndex,
    JSON.stringify(t == null ? void 0 : t.regionBox),
    t == null ? void 0 : t._highlightRegion,
    t == null ? void 0 : t._focusNonce
  ]), !h.checked)
    return /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500", children: "Loading @micropasts/iiif-viewer…" });
  if (h.available && ((x = h.mod) != null && x.IIIFViewer)) {
    const m = t != null && t._highlightRegion && (t != null && t._activeAnnotationText) ? t._activeAnnotationText : "";
    return /* @__PURE__ */ u("div", { className: "relative w-full h-full", children: [
      /* @__PURE__ */ r("div", { ref: n, className: "w-full h-full" }),
      m && /* @__PURE__ */ u(
        "div",
        {
          role: "status",
          "aria-live": "polite",
          className: "absolute bottom-3 right-3 z-20 max-w-xs sm:max-w-sm rounded-lg border-2 border-teal-700 bg-white shadow-2xl px-3.5 py-2.5 text-xs text-slate-900 pointer-events-auto",
          children: [
            /* @__PURE__ */ r("span", { className: "block font-mono uppercase tracking-wider text-[10px] font-bold text-teal-800 mb-0.5", children: "Annotation" }),
            /* @__PURE__ */ r("p", { className: "leading-relaxed", children: m })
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
const Rr = {
  type: "iiif",
  label: "IIIF",
  packageName: "@micropasts/iiif-viewer",
  optional: !0,
  render(e) {
    return Z.createElement(Dr, e);
  }
};
function Lr(e) {
  if (!e || typeof e != "string" || !/sketchfab\.com/i.test(e)) return null;
  const t = e.match(/sketchfab\.com\/models\/([a-f0-9]{32})/i);
  if (t) return t[1];
  const o = e.match(/sketchfab\.com\/3d-models\/(?:[^/?#]*-)?([a-f0-9]{32})(?:[/?#]|$)/i);
  return o ? o[1] : null;
}
function Br({ beat: e, viewState: t, theme: o, onInteraction: s }) {
  const l = U(null), [n, d] = C({ checked: !1, available: !1, tag: null }), a = Lr(e.src), i = E(e.title) || "3D Model";
  if (H(() => {
    if (a) return;
    let c = !1;
    return se("@micropasts/glb-model-viewer/web-component", "glb-model-viewer").then((p) => {
      c || d({ checked: !0, ...p });
    }), () => {
      c = !0;
    };
  }, [a]), H(() => {
    if (a || !n.available || !n.tag || !l.current) return;
    const c = document.createElement(n.tag);
    c.setAttribute("model-url", e.src || ""), c.setAttribute("initial-theme", o === "light" ? "light" : "dark"), c.setAttribute("title", i), [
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
    ].forEach((x) => c.setAttribute(x, "false")), c.style.width = "100%", c.style.height = "100%", c.style.display = "block";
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
  }, [a, n, e.src, i, o]), a) {
    const p = `https://sketchfab.com/models/${a}/embed?autostart=1&ui_theme=${o === "dark" ? "dark" : "light"}&ui_infos=0&ui_watermark_link=0&dnt=1`;
    return /* @__PURE__ */ r("div", { className: "w-full h-full bg-slate-100 relative", children: /* @__PURE__ */ r(
      "iframe",
      {
        title: i,
        src: p,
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
const qr = {
  type: "glb",
  label: "3D Model",
  packageName: "@micropasts/glb-model-viewer",
  optional: !0,
  render(e) {
    return Z.createElement(Br, e);
  }
};
function Fr({ beat: e, viewState: t, theme: o, onInteraction: s }) {
  const l = U(null), [n, d] = C({ checked: !1, available: !1, tag: null, mod: null });
  return H(() => {
    let a = !1;
    return se("@micropasts/linked-art-viewer", "linked-art-viewer").then((i) => {
      a || d({ checked: !0, ...i });
    }), () => {
      a = !0;
    };
  }, []), H(() => {
    var c;
    if (!n.available || !l.current) return;
    const a = l.current;
    a.innerHTML = "";
    const i = () => {
      s == null || s({ selectedEntityId: t.selectedEntityId || e.id });
    };
    if (n.tag && typeof customElements < "u" && customElements.get(n.tag)) {
      const p = document.createElement(n.tag);
      return e.src && p.setAttribute("url", e.src), e.data && p.setAttribute("data", JSON.stringify(e.data)), p.setAttribute("theme", o === "light" ? "light" : "dark"), p.setAttribute("layout", "inline"), p.setAttribute("height", "100%"), p.setAttribute("show-url-input", "false"), p.style.width = "100%", p.style.height = "100%", p.style.display = "block", p.addEventListener("pointerdown", i), a.appendChild(p), () => p.removeEventListener("pointerdown", i);
    }
    if ((c = n.mod) != null && c.LinkedArtViewer) {
      const p = new n.mod.LinkedArtViewer(a, {
        url: e.src || void 0,
        data: e.data || void 0,
        theme: o === "light" ? "light" : "dark",
        layout: "inline",
        height: "100%",
        showUrlInput: !1
      });
      return a.addEventListener("pointerdown", i), () => {
        var h;
        a.removeEventListener("pointerdown", i), (h = p == null ? void 0 : p.destroy) == null || h.call(p);
      };
    }
  }, [n, e.src, e.data, o]), n.checked ? n.available ? /* @__PURE__ */ r("div", { ref: l, className: "w-full h-full" }) : /* @__PURE__ */ r(
    ne,
    {
      packageName: "@micropasts/linked-art-viewer",
      label: "Linked Art Viewer",
      beat: e,
      viewState: t
    }
  ) : /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500", children: "Loading @micropasts/linked-art-viewer…" });
}
const Vr = {
  type: "linked-art",
  label: "Linked Art",
  packageName: "@micropasts/linked-art-viewer",
  optional: !0,
  render(e) {
    return Z.createElement(Fr, e);
  }
};
function Hr({ beat: e, viewState: t, theme: o, onInteraction: s }) {
  const l = U(null), [n, d] = C({ checked: !1, available: !1, tag: null, mod: null });
  return H(() => {
    let a = !1;
    return se("@micropasts/provenance-timeline/web-component", "provenance-timeline").then(
      (i) => {
        a || d({ checked: !0, ...i });
      }
    ), () => {
      a = !0;
    };
  }, []), H(() => {
    var c;
    if (!n.available || !l.current) return;
    const a = l.current;
    a.innerHTML = "";
    const i = () => {
      s == null || s({ selectedEntityId: t.selectedEntityId || e.timelineEventId });
    };
    if (n.tag && typeof customElements < "u" && customElements.get(n.tag)) {
      const p = document.createElement(n.tag);
      return e.src && p.setAttribute("url", e.src), e.data && p.setAttribute("data", JSON.stringify(e.data)), p.setAttribute("theme", o === "light" ? "light" : "dark"), p.setAttribute("show-url-input", "false"), p.setAttribute("show-theme-toggle", "false"), p.style.width = "100%", p.style.minHeight = "100%", p.style.height = "auto", p.style.display = "block", p.addEventListener("pointerdown", i), a.appendChild(p), () => p.removeEventListener("pointerdown", i);
    }
    if ((c = n.mod) != null && c.ProvenanceTimeline) {
      const p = new n.mod.ProvenanceTimeline(a, {
        url: e.src || "",
        data: e.data || null,
        theme: o === "light" ? "light" : "dark",
        showUrlInput: !1,
        showThemeToggle: !1
      });
      return a.addEventListener("pointerdown", i), () => {
        var h;
        a.removeEventListener("pointerdown", i), (h = p == null ? void 0 : p.destroy) == null || h.call(p);
      };
    }
  }, [n, e.src, e.data, o]), n.checked ? n.available ? /* @__PURE__ */ r(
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
const Ur = {
  type: "provenance",
  label: "Provenance",
  packageName: "@micropasts/provenance-timeline",
  optional: !0,
  render(e) {
    return Z.createElement(Hr, e);
  }
};
function dt(e) {
  if (typeof e == "number" && Number.isFinite(e)) {
    const l = /* @__PURE__ */ new Date(0);
    return l.setUTCFullYear(e, 0, 1), l.getTime();
  }
  const t = String(e || ""), o = t.match(/(\d+)\s*BCE/i);
  if (o) {
    const l = /* @__PURE__ */ new Date(0);
    return l.setUTCFullYear(-parseInt(o[1], 10), 0, 1), l.getTime();
  }
  const s = t.match(/(\d{3,4})/);
  if (s) {
    const l = /* @__PURE__ */ new Date(0);
    return l.setUTCFullYear(parseInt(s[1], 10), 0, 1), l.getTime();
  }
  return Date.UTC(2025, 0, 1);
}
function Kr(e) {
  var d;
  if (!e) return null;
  const t = Se(e), o = ((d = e.timeline) == null ? void 0 : d.events) || [], s = new Map(o.map((a) => [a.id, a])), l = /* @__PURE__ */ new Set(), n = [];
  return t.forEach((a) => {
    var x, m, g;
    const i = a.timelineEventId ? s.get(a.timelineEventId) : null, c = a.date || (i == null ? void 0 : i.date) || "", p = Number.isFinite((x = a.location) == null ? void 0 : x.lat) ? a.location.lat : i == null ? void 0 : i.lat, h = Number.isFinite((m = a.location) == null ? void 0 : m.lng) ? a.location.lng : i == null ? void 0 : i.lng;
    let y = "map";
    a.viewer === "iiif" && a.src ? y = "iiif" : a.viewer === "glb" && a.src ? y = "3d" : a.viewer === "linked-art" && (a.src || a.data) && (y = "linked-art"), !(!c && y === "map") && (i != null && i.id && l.add(i.id), n.push({
      id: a.id,
      title: E(a.title),
      displayDate: c || "Undated",
      start: dt(a.date || ((i == null ? void 0 : i.year) ?? (i == null ? void 0 : i.date))),
      summary: a.caption || E(a.narrative).slice(0, 220) || "",
      location: Number.isFinite(p) && Number.isFinite(h) ? { lat: p, lng: h, zoom: 5 } : void 0,
      media: {
        type: y,
        sourceUrl: a.src || ((g = a.data) == null ? void 0 : g.id) || ""
      },
      raw: a.data || void 0
    }));
  }), o.forEach((a) => {
    !(a != null && a.date) || l.has(a.id) || n.push({
      id: a.id,
      title: a.title || a.id,
      displayDate: a.date,
      start: dt(a.year ?? a.date),
      summary: [a.actor, a.place].filter(Boolean).join(" · "),
      location: Number.isFinite(a.lat) && Number.isFinite(a.lng) ? { lat: a.lat, lng: a.lng, zoom: 5 } : void 0,
      media: {
        type: "map",
        sourceUrl: ""
      },
      raw: a
    });
  }), n.length === 0 ? null : (n.sort((a, i) => a.start - i.start), {
    id: `${e.id || "story"}-chrono`,
    title: E(e.title) || "Story ChronoManifest",
    subtitle: E(e.subtitle) || "Synchronized spatio-temporal resources",
    format: "mixed",
    items: n
  });
}
function Ct({ story: e, beat: t, viewState: o, theme: s, onInteraction: l }) {
  const n = U(null), d = U(null), a = U(null), [i, c] = C({ checked: !1, available: !1, tag: null }), [p, h] = C(50), [y, x] = C(!1), [m, g] = C(!1), N = pe(() => Kr(e), [e]), v = (f, S, B) => {
    var F;
    const D = (f == null ? void 0 : f.shadowRoot) || f;
    if (!D) return;
    let A = (F = D.querySelector) == null ? void 0 : F.call(D, "#story-viewer-chrono-layout");
    A || (A = document.createElement("style"), A.id = "story-viewer-chrono-layout", D.appendChild(A)), A.textContent = `
      @media (min-width: 1024px) {
        .lg\\:grid-cols-12 { grid-template-columns: ${S}% ${100 - S}% !important; }
        .lg\\:grid-cols-12 > .lg\\:col-span-5,
        .lg\\:grid-cols-12 > .lg\\:col-span-6,
        .lg\\:grid-cols-12 > .lg\\:col-span-7 { grid-column: auto !important; }
      }
      @media (max-width: 767px) {
        .maplibregl-map { min-height: 260px !important; }
      }
      ${B ? '[data-chrono-timeline], .chrono-timeline, footer, [aria-label*="timeline" i], [aria-label*="Timeline" i] { display: none !important; }' : ""}
    `, window.dispatchEvent(new Event("resize"));
  };
  H(() => {
    a.current && v(a.current, p, m);
  }, [p, m]);
  const w = (f) => {
    f.preventDefault(), x(!0);
    const S = (D) => {
      var _;
      const A = (_ = n.current) == null ? void 0 : _.getBoundingClientRect();
      if (!A || A.width <= 0) return;
      const j = ((D.touches ? D.touches[0].clientX : D.clientX) - A.left) / A.width * 100;
      h(Math.round(Math.max(35, Math.min(85, j))));
    }, B = () => {
      x(!1), window.removeEventListener("pointermove", S), window.removeEventListener("pointerup", B), window.dispatchEvent(new Event("resize"));
    };
    window.addEventListener("pointermove", S), window.addEventListener("pointerup", B);
  };
  return H(() => {
    let f = !1;
    return se("@micropasts/chrono-manifest/web-component", "chrono-manifest").then((S) => {
      f || c({ checked: !0, ...S });
    }), () => {
      f = !0;
    };
  }, []), H(() => {
    if (!i.available || !i.tag || !d.current) return;
    const f = document.createElement(i.tag);
    t.src ? f.setAttribute("initial-url", t.src) : (t.data || N) && (f.initialData = t.data || N), f.setAttribute("theme", s === "light" ? "light" : "dark"), o.selectedEntityId && f.setAttribute("initial-item-id", o.selectedEntityId), f.setAttribute("show-ingest", "false"), f.setAttribute("show-theme-toggle", "false"), f.style.width = "100%", f.style.height = "100%", f.style.minHeight = "360px", f.style.display = "block";
    const S = () => {
      l == null || l({ selectedEntityId: o.selectedEntityId || t.id });
    };
    f.addEventListener("pointerdown", S);
    const B = d.current;
    a.current = f, B.appendChild(f);
    const D = setTimeout(() => v(f, p, m), 120);
    return () => {
      clearTimeout(D), a.current = null, f.removeEventListener("pointerdown", S), queueMicrotask(() => {
        f.parentNode === B && B.removeChild(f);
      });
    };
  }, [i, t.src, t.data, N, s, o.selectedEntityId]), i.checked ? i.available && i.tag ? /* @__PURE__ */ u("div", { className: "w-full h-full flex flex-col bg-slate-50", children: [
    /* @__PURE__ */ u("div", { className: "flex items-center justify-between gap-2 px-3 py-1.5 bg-white border-b border-slate-200 text-xs shrink-0", children: [
      /* @__PURE__ */ u("span", { className: "text-[11px] font-mono text-slate-600", children: [
        "ChronoMap · ",
        /* @__PURE__ */ u("span", { className: "hidden lg:inline", children: [
          "Drag center divider to resize (",
          p,
          "%)"
        ] })
      ] }),
      /* @__PURE__ */ r(
        "button",
        {
          type: "button",
          onClick: () => g((f) => !f),
          "aria-pressed": m,
          className: "px-2.5 py-1 rounded-md border border-slate-300 bg-slate-50 hover:bg-slate-100 text-[11px] font-semibold text-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
          children: m ? "Show Map Timeline" : "Hide Map Timeline"
        }
      )
    ] }),
    /* @__PURE__ */ u("div", { ref: n, className: "relative flex-1 min-h-0 w-full isolate", children: [
      /* @__PURE__ */ r("div", { ref: d, className: "relative z-0 w-full h-full" }),
      /* @__PURE__ */ r(
        "div",
        {
          role: "separator",
          "aria-orientation": "vertical",
          "aria-label": "Resize ChronoMap window",
          "aria-valuemin": 35,
          "aria-valuemax": 85,
          "aria-valuenow": p,
          tabIndex: 0,
          onPointerDown: w,
          onKeyDown: (f) => {
            f.key === "ArrowLeft" ? (f.preventDefault(), h((S) => Math.max(35, S - 5))) : f.key === "ArrowRight" && (f.preventDefault(), h((S) => Math.min(85, S + 5)));
          },
          style: { left: `${p}%` },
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
      viewState: o
    }
  ) : /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500", children: "Loading @micropasts/chrono-manifest…" });
}
const Or = {
  type: "chrono",
  label: "Chrono Map",
  packageName: "@micropasts/chrono-manifest",
  optional: !0,
  render(e) {
    return Z.createElement(Ct, e);
  }
};
function Gr({ beat: e, viewState: t, theme: o, onInteraction: s }) {
  const l = U(null), [n, d] = C({ checked: !1, available: !1, tag: null });
  return H(() => {
    let a = !1;
    return se("@micropasts/dicom-viewer", "micropasts-dicom-viewer").then((i) => {
      a || d({ checked: !0, ...i });
    }), () => {
      a = !0;
    };
  }, []), H(() => {
    if (!n.available || !n.tag || !l.current) return;
    const a = document.createElement(n.tag);
    a.setAttribute("src", e.src || "synthetic://amphora"), a.setAttribute("theme", o === "light" ? "light" : "dark"), t.preset && a.setAttribute("preset", t.preset), t.mprLayout && a.setAttribute("layout", t.mprLayout), a.style.width = "100%", a.style.height = "100%", a.style.display = "block";
    const i = (p) => {
      var h;
      return s == null ? void 0 : s({ sliceIndex: ((h = p.detail) == null ? void 0 : h.axial) ?? t.sliceIndex });
    };
    a.addEventListener("slice-change", i);
    const c = l.current;
    return c.appendChild(a), () => {
      a.removeEventListener("slice-change", i), queueMicrotask(() => {
        a.parentNode === c && c.removeChild(a);
      });
    };
  }, [n, e.src, o, t.preset, t.mprLayout]), n.checked ? n.available && n.tag ? /* @__PURE__ */ r("div", { ref: l, className: "w-full h-full" }) : /* @__PURE__ */ r(
    ne,
    {
      packageName: "@micropasts/dicom-viewer",
      label: "DICOM CT Viewer",
      beat: e,
      viewState: t
    }
  ) : /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500", children: "Loading @micropasts/dicom-viewer…" });
}
const Yr = {
  type: "dicom",
  label: "DICOM CT",
  packageName: "@micropasts/dicom-viewer",
  optional: !0,
  render(e) {
    return Z.createElement(Gr, e);
  }
};
function Wr({ beat: e, viewState: t, theme: o, onInteraction: s }) {
  const l = U(null), [n, d] = C({ checked: !1, available: !1, tag: null });
  return H(() => {
    let a = !1;
    return se("@micropasts/rti-viewer", "micropasts-rti-viewer").then((i) => {
      a || d({ checked: !0, ...i });
    }), () => {
      a = !0;
    };
  }, []), H(() => {
    if (!n.available || !n.tag || !l.current) return;
    const a = document.createElement(n.tag);
    a.setAttribute("src", e.src || ""), a.setAttribute("theme", o === "light" ? "light" : "dark"), t.shaderMode && a.setAttribute("mode", t.shaderMode), t.lightAzimuth !== void 0 && a.setAttribute("light-azimuth", String(t.lightAzimuth)), t.lightElevation !== void 0 && a.setAttribute("light-elevation", String(t.lightElevation)), a.style.width = "100%", a.style.height = "100%", a.style.display = "block";
    const i = () => {
      s == null || s({
        lightAzimuth: t.lightAzimuth ?? 38,
        lightElevation: t.lightElevation ?? 24,
        shaderMode: t.shaderMode || "default"
      });
    };
    a.addEventListener("pointerdown", i);
    const c = l.current;
    return c.appendChild(a), () => {
      a.removeEventListener("pointerdown", i), queueMicrotask(() => {
        a.parentNode === c && c.removeChild(a);
      });
    };
  }, [n, e.src, o, t.shaderMode, t.lightAzimuth, t.lightElevation]), n.checked ? n.available && n.tag ? /* @__PURE__ */ r("div", { ref: l, className: "w-full h-full" }) : /* @__PURE__ */ r(
    ne,
    {
      packageName: "@micropasts/rti-viewer",
      label: "RTI Relighting Viewer",
      beat: e,
      viewState: t
    }
  ) : /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500", children: "Loading @micropasts/rti-viewer…" });
}
const Jr = {
  type: "rti",
  label: "RTI",
  packageName: "@micropasts/rti-viewer",
  optional: !0,
  render(e) {
    return Z.createElement(Wr, e);
  }
};
function Xr({ term: e, definition: t }) {
  const [o, s] = C(!1);
  return /* @__PURE__ */ u("span", { className: "relative inline-block", children: [
    /* @__PURE__ */ r(
      "button",
      {
        type: "button",
        onClick: (l) => {
          l.stopPropagation(), s((n) => !n);
        },
        "aria-expanded": o,
        className: "font-medium text-teal-800 underline decoration-dotted decoration-teal-600 underline-offset-2 hover:text-teal-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded",
        children: e
      }
    ),
    o && /* @__PURE__ */ u(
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
function de(e) {
  const t = /(\[\[[^|\]]+\|[^\]]+\]\]|!\[[^\]]*\]\([^)]+\)|\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  return String(e).split(t).map((s, l) => {
    if (!s) return null;
    if (s.startsWith("[[") && s.endsWith("]]")) {
      const n = s.match(/^\[\[([^|\]]+)\|([^\]]+)\]\]$/);
      if (n)
        return /* @__PURE__ */ r(Xr, { term: n[1].trim(), definition: n[2].trim() }, l);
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
            onClick: (d) => d.stopPropagation(),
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
function St(e) {
  if (!e) return null;
  const t = String(e).split(/\r?\n/), o = [];
  let s = [];
  const l = (n) => {
    s.length > 0 && (o.push(
      /* @__PURE__ */ r("ul", { className: "list-disc pl-5 space-y-1 my-2", children: s.map((d, a) => /* @__PURE__ */ r("li", { children: de(d) }, a)) }, `${n}-ul`)
    ), s = []);
  };
  return t.forEach((n, d) => {
    const a = n.trim();
    if (!a) {
      l(d);
      return;
    }
    if (a.startsWith("- ") || a.startsWith("* ")) {
      s.push(a.slice(2));
      return;
    }
    l(d), a.startsWith("### ") ? o.push(
      /* @__PURE__ */ r("h4", { className: "text-sm font-semibold text-slate-900 dark:text-slate-100 mt-3 mb-1", children: de(a.slice(4)) }, d)
    ) : a.startsWith("## ") ? o.push(
      /* @__PURE__ */ r("h3", { className: "text-base font-semibold text-slate-900 dark:text-slate-100 mt-3 mb-1", children: de(a.slice(3)) }, d)
    ) : a.startsWith("# ") ? o.push(
      /* @__PURE__ */ r("h2", { className: "text-lg font-semibold text-slate-900 dark:text-slate-100 mt-3 mb-1", children: de(a.slice(2)) }, d)
    ) : a.startsWith("> ") ? o.push(
      /* @__PURE__ */ r(
        "blockquote",
        {
          className: "my-2 pl-3 border-l-2 border-amber-500/70 italic text-slate-600 dark:text-slate-300",
          children: de(a.slice(2))
        },
        d
      )
    ) : o.push(
      /* @__PURE__ */ r("p", { className: "my-1.5", children: de(a) }, d)
    );
  }), l("end"), o;
}
function Qr(e) {
  if (!e || typeof e != "string") return null;
  const t = e.trim(), o = t.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/i
  );
  if (o)
    return `https://www.youtube-nocookie.com/embed/${o[1]}`;
  const s = t.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  return s ? `https://player.vimeo.com/video/${s[1]}` : null;
}
function Mt({ item: e, fallbackAlt: t = "Story media", compact: o = !1 }) {
  if (!(e != null && e.src)) return null;
  if (e.type === "video") {
    const s = Qr(e.src);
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
        className: `w-full rounded bg-black ${o ? "max-h-48" : "max-h-80"}`,
        src: e.src
      }
    );
  }
  return e.type === "audio" ? /* @__PURE__ */ r("audio", { controls: !0, className: `w-full ${o ? "h-8" : ""}`, src: e.src }) : /* @__PURE__ */ r(
    "img",
    {
      src: e.src,
      alt: e.alt || e.caption || t,
      loading: "lazy",
      className: `w-full rounded ${o ? "max-h-48 object-cover" : "max-h-96 object-contain"}`
    }
  );
}
function Zr({ beat: e, activeLang: t = "en" }) {
  const o = Array.isArray(e.media) ? e.media : [], s = E(e.chapterTitle, t) || "Editorial Narrative Panel", l = E(e.title, t), n = E(e.narrative, t);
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
        /* @__PURE__ */ r("span", { className: "text-[11px] font-mono uppercase tracking-wider text-teal-800 font-semibold", children: s }),
        /* @__PURE__ */ r("h2", { className: "text-2xl sm:text-3xl font-bold text-slate-900", children: l })
      ] }),
      n && /* @__PURE__ */ r("div", { className: "text-base leading-relaxed text-slate-700", children: St(n) }),
      o.length > 0 && /* @__PURE__ */ r("div", { className: "space-y-4", children: o.map((d, a) => /* @__PURE__ */ u(
        "figure",
        {
          className: "rounded-lg border border-slate-200 bg-white p-3 shadow-sm",
          children: [
            /* @__PURE__ */ r(Mt, { item: d, fallbackAlt: e.title }),
            d.caption && /* @__PURE__ */ r("figcaption", { className: "mt-2 text-xs text-slate-600", children: d.caption })
          ]
        },
        a
      )) })
    ] })
  ] });
}
const ea = {
  type: "narrative",
  label: "Narrative",
  packageName: "",
  optional: !1,
  render(e) {
    return Z.createElement(Zr, e);
  }
};
function ta({ beat: e, onInteraction: t }) {
  var c, p, h, y;
  const [o, s] = C(50), l = ((c = e.compare) == null ? void 0 : c.leftSrc) || e.src || "", n = ((p = e.compare) == null ? void 0 : p.rightSrc) || "", d = ((h = e.compare) == null ? void 0 : h.leftLabel) || "Before", a = ((y = e.compare) == null ? void 0 : y.rightLabel) || "After", i = (x) => {
    const m = Math.max(0, Math.min(100, Number(x)));
    s(m), t == null || t({ compareSplit: m });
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
          style: { clipPath: `inset(0 ${100 - o}% 0 0)` },
          children: /* @__PURE__ */ r(
            "img",
            {
              src: l,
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
          style: { left: `${o}%` }
        }
      ),
      /* @__PURE__ */ r("span", { className: "absolute top-3 left-3 px-2 py-0.5 rounded bg-slate-900/80 text-white text-[11px] font-mono", children: d }),
      /* @__PURE__ */ r("span", { className: "absolute top-3 right-3 px-2 py-0.5 rounded bg-slate-900/80 text-white text-[11px] font-mono", children: a }),
      /* @__PURE__ */ r(
        "input",
        {
          type: "range",
          min: 0,
          max: 100,
          value: o,
          "aria-label": `Compare ${d} and ${a}`,
          onChange: (x) => i(x.target.value),
          className: "absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        }
      )
    ] }),
    /* @__PURE__ */ u("div", { className: "mt-2.5 flex items-center justify-between gap-3 text-xs text-slate-700", children: [
      /* @__PURE__ */ u("span", { className: "font-medium", children: [
        d,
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
            value: o,
            "aria-label": "Comparison curtain position",
            onChange: (x) => i(x.target.value),
            className: "w-32 accent-teal-700"
          }
        ),
        /* @__PURE__ */ u("span", { className: "font-mono text-[11px] w-9 text-right", children: [
          o,
          "%"
        ] })
      ] })
    ] })
  ] });
}
const ra = {
  type: "compare",
  label: "Compare",
  packageName: "",
  optional: !1,
  render(e) {
    return Z.createElement(ta, e);
  }
}, pt = {
  "bottom-right": "bottom-4 right-4 sm:bottom-6 sm:right-6 text-left",
  "bottom-left": "bottom-4 left-4 sm:bottom-6 sm:left-6 text-left",
  "bottom-center": "bottom-4 left-1/2 -translate-x-1/2 sm:bottom-6 text-center",
  "top-left": "top-4 left-4 sm:top-6 sm:left-6 text-left",
  center: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
};
function aa({ beat: e, viewState: t = {}, activeLang: o = "en" }) {
  var y, x;
  const s = e.src || e.coverImage || ((x = (y = e.media) == null ? void 0 : y[0]) == null ? void 0 : x.src) || "", l = E(t.alt, o) || E(e.caption, o) || E(e.title, o) || "Exhibition image", n = E(t.overlayTitle, o) || "", d = E(e.caption, o) || E(t.overlayCaption, o) || "", a = E(t.overlayCredit, o) || "", i = t.imageFit === "contain" ? "object-contain" : "object-cover", c = pt[t.captionPosition] ? t.captionPosition : "bottom-right", p = t.captionTheme === "light", h = !!(n || d || a);
  return s ? /* @__PURE__ */ u("figure", { className: "relative w-full h-full overflow-hidden bg-slate-950 select-none", children: [
    /* @__PURE__ */ r(
      "img",
      {
        src: s,
        alt: l,
        className: `w-full h-full ${i} block`
      }
    ),
    h && !p && /* @__PURE__ */ r(
      "div",
      {
        "aria-hidden": "true",
        className: "pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent"
      }
    ),
    h && /* @__PURE__ */ u(
      "figcaption",
      {
        className: `absolute z-10 max-w-md w-[calc(100%-2rem)] sm:w-auto rounded-xl px-4 py-3.5 shadow-2xl transition-all ${pt[c]} ${p ? "bg-white border-2 border-slate-300 text-slate-900" : "bg-slate-950/88 border border-white/20 text-white backdrop-blur-md"}`,
        children: [
          n && /* @__PURE__ */ r(
            "h3",
            {
              className: `text-sm sm:text-base font-bold tracking-tight leading-snug mb-1 ${p ? "text-slate-950" : "text-white"}`,
              children: n
            }
          ),
          d && /* @__PURE__ */ r(
            "p",
            {
              className: `text-xs sm:text-sm leading-relaxed ${p ? "text-slate-800" : "text-slate-100"}`,
              children: d
            }
          ),
          a && /* @__PURE__ */ r(
            "p",
            {
              className: `mt-1.5 text-[11px] font-mono ${p ? "text-slate-600" : "text-teal-300"}`,
              children: a
            }
          )
        ]
      }
    )
  ] }) : /* @__PURE__ */ r("div", { className: "w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-900 text-slate-300", children: /* @__PURE__ */ u("div", { className: "max-w-sm rounded-xl border border-slate-700 bg-slate-950/90 p-6 space-y-2.5 shadow-lg", children: [
    /* @__PURE__ */ r("div", { className: "w-10 h-10 rounded-lg bg-teal-500/15 border border-teal-400/30 text-teal-300 flex items-center justify-center mx-auto", children: /* @__PURE__ */ r(sr, { className: "w-5 h-5", "aria-hidden": "true" }) }),
    /* @__PURE__ */ r("h3", { className: "text-sm font-semibold text-white", children: "Image Section" }),
    /* @__PURE__ */ u("p", { className: "text-xs text-slate-400 leading-relaxed", children: [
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
const oa = {
  type: "image",
  label: "Image",
  packageName: "",
  optional: !1,
  render(e) {
    return Z.createElement(aa, e);
  }
};
function ia({ beat: e, viewState: t = {}, theme: o, activeLang: s = "en", onInteraction: l }) {
  var x, m;
  const n = U(null), d = U(null), [a, i] = C({ checked: !1, available: !1, mod: null });
  H(() => {
    let g = !1;
    return se("@micropasts/splat-viewer", null).then((N) => {
      g || i({ checked: !0, ...N });
    }).catch(() => {
      g || i({ checked: !0, available: !1, mod: null });
    }), () => {
      g = !0;
    };
  }, []);
  const c = ((x = a.mod) == null ? void 0 : x.SplatViewer) || ((m = a.mod) == null ? void 0 : m.default) || null, p = E(e.title, s) || "Gaussian Splat", h = E(t.subtitle, s) || E(e.caption, s) || "", y = t.mmPerUnit !== void 0 && t.mmPerUnit !== null && t.mmPerUnit !== "" ? Number(t.mmPerUnit) : null;
  return H(() => {
    var S;
    if (!a.available || !c || !n.current) return;
    const g = n.current, N = g.shadowRoot || g.attachShadow({ mode: "open" });
    let v = N.querySelector("style[data-splat-styles]");
    v || (v = document.createElement("style"), v.setAttribute("data-splat-styles", "true"), N.appendChild(v)), v.textContent = `:host { display: block; width: 100%; height: 100%; }
${((S = a.mod) == null ? void 0 : S.__styles) || ""}`;
    let w = N.querySelector("div[data-splat-mount]");
    w || (w = document.createElement("div"), w.setAttribute("data-splat-mount", "true"), w.style.width = "100%", w.style.height = "100%", w.style.display = "block", w.style.position = "relative", N.appendChild(w)), d.current || (d.current = bt(w)), d.current.render(
      Z.createElement(c, {
        key: `${e.id}:${e.src || ""}`,
        splatUrl: e.src || void 0,
        title: p,
        subtitle: h,
        badge: t.badge || "SPLAT",
        paged: typeof t.paged == "boolean" ? t.paged : void 0,
        mmPerUnit: Number.isFinite(y) ? y : null,
        measureUnit: t.measureUnit || "mm",
        showScaleBar: !!y,
        enableDeepLink: !1,
        enableLocalFiles: !1,
        showThemeToggle: !1,
        enableFullscreen: !1,
        initialTheme: o === "light" ? "light" : "dark",
        onError: (B) => {
          console.warn("[story-viewer] SplatViewer load error:", B);
        }
      })
    );
    const f = () => {
      l == null || l({
        camera: t.camera || void 0,
        mmPerUnit: y ?? void 0
      });
    };
    return g.addEventListener("pointerdown", f), () => {
      g.removeEventListener("pointerdown", f);
    };
  }, [
    a,
    c,
    e.id,
    e.src,
    p,
    h,
    t.badge,
    t.paged,
    y,
    t.measureUnit,
    o
  ]), H(() => () => {
    const g = d.current;
    d.current = null, g && queueMicrotask(() => g.unmount());
  }, []), a.checked ? a.available && c ? /* @__PURE__ */ r("div", { ref: n, className: "w-full h-full block relative" }) : /* @__PURE__ */ r(
    ne,
    {
      packageName: "@micropasts/splat-viewer",
      label: "Gaussian Splat 3D Viewer",
      beat: e,
      viewState: t
    }
  ) : /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-xs font-mono text-slate-500", children: "Loading @micropasts/splat-viewer…" });
}
const na = {
  type: "splat",
  label: "Splat 3D",
  packageName: "@micropasts/splat-viewer",
  optional: !0,
  render(e) {
    return Z.createElement(ia, e);
  }
}, Me = /* @__PURE__ */ new Map(), Tt = /* @__PURE__ */ new Map();
function Ma(e, t) {
  e && typeof t == "function" && Tt.set(e, t);
}
function te(e, t) {
  if (!e || typeof e != "string")
    throw new Error("registerAdapter: type must be a non-empty string.");
  if (!t || typeof t.render != "function")
    throw new Error(`registerAdapter("${e}"): adapter must define a render() function.`);
  Me.set(e.toLowerCase(), {
    type: e.toLowerCase(),
    label: t.label || e.toUpperCase(),
    packageName: t.packageName || "",
    optional: !!t.optional,
    ...t
  });
}
function Pt(e) {
  return e && Me.get(String(e).toLowerCase()) || null;
}
function Ta(e) {
  return e ? Me.has(String(e).toLowerCase()) : !1;
}
function Pa() {
  return Array.from(Me.values());
}
async function se(e, t) {
  if (typeof customElements < "u" && t && customElements.get(t))
    return { available: !0, via: "custom-element", tag: t, mod: null };
  const o = Tt.get(e);
  if (o)
    try {
      const s = await o();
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
te("iiif", Rr);
te("glb", qr);
te("linked-art", Vr);
te("provenance", Ur);
te("chrono", Or);
te("dicom", Yr);
te("rti", Jr);
te("narrative", ea);
te("compare", ra);
te("image", oa);
te("splat", na);
function sa(e) {
  const t = U(null), [o, s] = C(!1), l = Y(() => {
    t.current && (t.current.pause(), t.current.currentTime = 0), s(!1);
  }, []);
  H(() => {
    l();
  }, [e == null ? void 0 : e.src, e == null ? void 0 : e.label, l]);
  const n = Y(() => {
    if (e) {
      if (o) {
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
        const d = window.AudioContext || window.webkitAudioContext;
        if (!d) return;
        const a = new d(), i = a.createOscillator(), c = a.createGain();
        i.type = "sine", i.frequency.setValueAtTime(528, a.currentTime), c.gain.setValueAtTime(1e-3, a.currentTime), c.gain.exponentialRampToValueAtTime(0.08, a.currentTime + 0.05), c.gain.exponentialRampToValueAtTime(1e-3, a.currentTime + 0.65), i.connect(c), c.connect(a.destination), i.start(), i.stop(a.currentTime + 0.7), s(!0), setTimeout(() => {
          s(!1), a.close().catch(() => {
          });
        }, 720);
      } catch {
        s(!1);
      }
    }
  }, [e, o, l]);
  return H(() => () => l(), [l]), { isPlayingAudio: o, toggleAudio: n, stopAudio: l };
}
const la = {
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
function ca(e, t = 145) {
  const o = String(e || "").replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, "$1").replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/^#{1,6}\s+/gm, "").replace(/^>\s*/gm, "").replace(/^[-*+]\s+/gm, "").replace(/[*_`~]/g, "").replace(/\s+/g, " ").trim();
  return o.length <= t ? o : `${o.slice(0, t).trim()}…`;
}
function ut({
  beat: e,
  isActive: t,
  registerRef: o,
  onSelect: s,
  isFolio: l,
  activeLang: n = "en",
  onFocusHotspot: d,
  activeHotspotId: a = null,
  onClearHotspot: i,
  manifestHotspots: c = []
}) {
  var F, j, _, $, O, R;
  const [p, h] = C(!1), [y, x] = C(!1), { isPlayingAudio: m, toggleAudio: g } = sa(e.audioCue), N = Pt(e.viewer), v = la[e.viewer] || "text-slate-900 bg-slate-100 border border-slate-300", w = E(e.title, n), f = E(e.narrative, n), S = e.viewer === "narrative", B = S ? ca(f, 145) : "", D = !S && f.length > 300, A = D && !p ? `${f.slice(0, 300).trim()}…` : f;
  return /* @__PURE__ */ u(
    "article",
    {
      ref: o,
      part: t ? "card active" : "card",
      "data-beat-id": e.id,
      onClick: s,
      tabIndex: 0,
      onKeyDown: (T) => {
        (T.key === "Enter" || T.key === " ") && (T.preventDefault(), s());
      },
      "aria-current": t ? "step" : void 0,
      className: l ? `pointer-events-auto max-w-lg rounded-lg border p-4 sm:p-5 transition-all cursor-pointer shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${t ? "border-teal-700 bg-white ring-2 ring-teal-700/25 shadow-xl" : "border-slate-300 bg-white/95 hover:bg-white hover:border-slate-400"}` : `pl-4 pr-3 py-3.5 border-l-4 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${t ? "border-l-teal-700 bg-white shadow-sm rounded-r-md" : "border-l-slate-300 hover:border-l-slate-500 bg-white/95 hover:bg-white"}`,
      children: [
        /* @__PURE__ */ u("div", { className: "flex items-center justify-between gap-2 mb-1.5", children: [
          /* @__PURE__ */ r(
            "span",
            {
              className: `inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-semibold uppercase tracking-wider ${v}`,
              children: (N == null ? void 0 : N.label) || e.viewer
            }
          ),
          /* @__PURE__ */ r("span", { className: "text-[11px] font-mono text-slate-700 font-medium", children: String(e.globalIndex + 1).padStart(2, "0") })
        ] }),
        /* @__PURE__ */ r("h3", { className: "text-base sm:text-lg font-semibold text-slate-950 leading-snug", children: w }),
        f && /* @__PURE__ */ r("div", { className: "mt-2 text-sm leading-relaxed text-slate-800", children: S ? /* @__PURE__ */ r("p", { className: "text-slate-700", children: B }) : /* @__PURE__ */ u(Ce, { children: [
          /* @__PURE__ */ r("div", { children: St(A) }),
          D && /* @__PURE__ */ r(
            "button",
            {
              type: "button",
              onClick: (T) => {
                T.stopPropagation(), h((P) => !P);
              },
              className: "mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-teal-800 hover:text-teal-950 underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded",
              children: p ? /* @__PURE__ */ u(Ce, { children: [
                "Show less ",
                /* @__PURE__ */ r(qe, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
              ] }) : /* @__PURE__ */ u(Ce, { children: [
                "Read full note ",
                /* @__PURE__ */ r(Be, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
              ] })
            }
          )
        ] }) }),
        !S && ((F = e.media) == null ? void 0 : F.length) > 0 && /* @__PURE__ */ r("div", { className: "mt-3 space-y-2.5", onClick: (T) => T.stopPropagation(), children: e.media.map((T, P) => /* @__PURE__ */ u(
          "figure",
          {
            className: "rounded-md border border-slate-200 bg-slate-50 p-2",
            children: [
              /* @__PURE__ */ r(Mt, { item: T, fallbackAlt: w, compact: !0 }),
              T.caption && /* @__PURE__ */ r("figcaption", { className: "mt-1.5 text-xs text-slate-600", children: E(T.caption, n) })
            ]
          },
          P
        )) }),
        !!((j = e.audioCue) != null && j.src && String(e.audioCue.src).trim()) && /* @__PURE__ */ u("div", { className: "mt-3 space-y-2", onClick: (T) => T.stopPropagation(), children: [
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              onClick: () => g(),
              "aria-pressed": m,
              className: `inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${m ? "border-teal-700 bg-teal-700 text-white" : "border-slate-300 bg-white text-slate-800 hover:bg-slate-100"}`,
              children: [
                m ? /* @__PURE__ */ r(Ar, { className: "w-3.5 h-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ r(Nr, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
                /* @__PURE__ */ r("span", { children: E(e.audioCue.label, n) || "Audio cue" })
              ]
            }
          ),
          e.audioCue.transcript && /* @__PURE__ */ u("details", { className: "text-xs rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5", children: [
            /* @__PURE__ */ r("summary", { className: "cursor-pointer font-medium text-teal-800 hover:text-teal-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded", children: "Audio transcript" }),
            /* @__PURE__ */ r("p", { className: "mt-1.5 text-slate-700 leading-relaxed whitespace-pre-line", children: E(e.audioCue.transcript, n) })
          ] })
        ] }),
        (((_ = e.hotspots) == null ? void 0 : _.length) > 0 || c.length > 0) && (() => {
          const T = [...e.hotspots || [], ...c], P = t ? T.find((L, I) => (L.id || `${e.id}-hs-${I}`) === a) : null;
          return /* @__PURE__ */ u("div", { className: "mt-3 space-y-2", onClick: (L) => L.stopPropagation(), children: [
            /* @__PURE__ */ u("span", { className: "font-mono uppercase tracking-wider text-[10px] font-semibold text-teal-800 block", children: [
              c.length > 0 ? "Annotations" : "Hotspots",
              " (",
              T.length,
              ")"
            ] }),
            /* @__PURE__ */ r("div", { className: "flex flex-wrap gap-1.5", children: T.map((L, I) => {
              const V = L.id || `${e.id}-hs-${I}`, W = E(L.label, n), X = L.fullText || W, K = t && a === V;
              return /* @__PURE__ */ u(
                "button",
                {
                  type: "button",
                  "aria-pressed": K,
                  title: X,
                  onClick: () => {
                    t || s(), d == null || d(L.viewState, e.id, {
                      highlight: !0,
                      id: V,
                      label: W,
                      fullText: X
                    });
                  },
                  className: `inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-medium text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${K ? "bg-teal-700 border-teal-700 text-white" : "bg-teal-50 hover:bg-teal-100 border-teal-300 text-teal-900"}`,
                  children: [
                    /* @__PURE__ */ r(
                      ot,
                      {
                        className: `w-3 h-3 shrink-0 ${K ? "text-teal-100" : "text-teal-700"}`,
                        "aria-hidden": "true"
                      }
                    ),
                    /* @__PURE__ */ u("span", { className: "truncate max-w-[240px]", children: [
                      I + 1,
                      ". ",
                      W
                    ] })
                  ]
                },
                V
              );
            }) }),
            P && /* @__PURE__ */ u("div", { className: "rounded-md border border-teal-300 bg-teal-50/80 p-2.5 text-xs text-slate-800 flex items-start justify-between gap-2", children: [
              /* @__PURE__ */ r("p", { className: "leading-relaxed", children: P.fullText || E(P.label, n) }),
              /* @__PURE__ */ r(
                "button",
                {
                  type: "button",
                  onClick: () => i == null ? void 0 : i(),
                  "aria-label": "Hide annotation highlight",
                  title: "Hide annotation",
                  className: "p-0.5 rounded text-teal-800 hover:bg-teal-100 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
                  children: /* @__PURE__ */ r(be, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
                }
              )
            ] })
          ] });
        })(),
        ((($ = e.prompt) == null ? void 0 : $.question) || ((O = e.prompt) == null ? void 0 : O.focusViewState)) && /* @__PURE__ */ u(
          "div",
          {
            className: "mt-3 rounded-lg border border-amber-300 bg-amber-50/70 p-3 space-y-2",
            onClick: (T) => T.stopPropagation(),
            children: [
              /* @__PURE__ */ u("div", { className: "flex items-start gap-2", children: [
                /* @__PURE__ */ r(rr, { className: "w-4 h-4 text-amber-700 shrink-0 mt-0.5", "aria-hidden": "true" }),
                /* @__PURE__ */ u("div", { className: "text-xs text-slate-800", children: [
                  /* @__PURE__ */ r("span", { className: "font-semibold text-amber-900 uppercase tracking-wider text-[10px] font-mono block mb-0.5", children: "Look Closer" }),
                  e.prompt.question && /* @__PURE__ */ r("p", { className: "font-medium", children: E(e.prompt.question, n) })
                ] })
              ] }),
              /* @__PURE__ */ u("div", { className: "flex flex-wrap items-center gap-2", children: [
                e.prompt.answer && /* @__PURE__ */ r(
                  "button",
                  {
                    type: "button",
                    onClick: () => x((T) => !T),
                    className: "px-2.5 py-1 rounded bg-white hover:bg-amber-100 border border-amber-300 text-amber-950 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
                    children: y ? "Hide Curator Note" : "Reveal Answer"
                  }
                ),
                e.prompt.focusViewState && /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      t || s(), d == null || d(e.prompt.focusViewState, e.id, { highlight: !0 });
                    },
                    className: "inline-flex items-center gap-1 px-2.5 py-1 rounded bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
                    children: [
                      /* @__PURE__ */ r(ot, { className: "w-3 h-3", "aria-hidden": "true" }),
                      /* @__PURE__ */ r("span", { children: "Show on Stage" })
                    ]
                  }
                )
              ] }),
              y && e.prompt.answer && /* @__PURE__ */ r("p", { className: "text-xs text-slate-700 leading-relaxed pt-1 border-t border-amber-200", children: E(e.prompt.answer, n) })
            ]
          }
        ),
        ((R = e.citations) == null ? void 0 : R.length) > 0 && /* @__PURE__ */ r("ul", { className: "mt-3 pt-2 border-t border-slate-200 flex flex-wrap gap-2.5", children: e.citations.map((T, P) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ u(
          "a",
          {
            href: T.url || "#",
            target: "_blank",
            rel: "noopener noreferrer",
            onClick: (L) => L.stopPropagation(),
            className: "inline-flex items-center gap-1 text-xs font-medium text-teal-800 hover:text-teal-950 underline decoration-teal-600/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded",
            children: [
              /* @__PURE__ */ r("span", { children: T.label || T.url }),
              /* @__PURE__ */ r(Ue, { className: "w-3 h-3", "aria-hidden": "true" })
            ]
          }
        ) }, P)) })
      ]
    }
  );
}
function Ae({
  story: e,
  beats: t,
  activeBeatId: o,
  activeBeatIndex: s,
  railRef: l,
  registerCardRef: n,
  onSelectBeat: d,
  layout: a,
  activeLang: i = "en",
  onFocusHotspot: c,
  activeHotspotId: p = null,
  onClearHotspot: h,
  manifestHotspotsByBeat: y = {}
}) {
  var g, N;
  const x = t.length > 0 ? Math.round((s + 1) / t.length * 100) : 0;
  return a === "folio" ? /* @__PURE__ */ r(
    "nav",
    {
      ref: l,
      part: "rail",
      "aria-label": "Long-form Folio narrative",
      className: "h-full overflow-y-auto overscroll-contain story-scroll px-3 sm:px-6 py-4 lg:py-8 pointer-events-auto",
      children: /* @__PURE__ */ u("div", { className: "space-y-4 lg:space-y-[26vh] pb-12 lg:pb-[36vh]", children: [
        /* @__PURE__ */ u("header", { className: "pointer-events-auto rounded-lg border border-slate-300 bg-white p-4 sm:p-6 shadow-xl space-y-2.5", children: [
          /* @__PURE__ */ r("p", { className: "text-[11px] font-mono uppercase tracking-wider text-teal-800 font-semibold", children: (e == null ? void 0 : e.institution) || "Digital Exhibition" }),
          /* @__PURE__ */ r("h2", { className: "text-xl sm:text-2xl font-bold tracking-tight text-slate-950 leading-tight", children: E(e == null ? void 0 : e.title, i) }),
          (e == null ? void 0 : e.subtitle) && /* @__PURE__ */ r("p", { className: "text-xs sm:text-sm leading-relaxed text-slate-800", children: E(e.subtitle, i) }),
          /* @__PURE__ */ u("div", { className: "pt-2 flex items-center justify-between text-xs font-mono text-slate-700 border-t border-slate-200", children: [
            /* @__PURE__ */ r("span", { children: (e == null ? void 0 : e.author) || "Curatorial Team" }),
            /* @__PURE__ */ r("span", { children: "Scroll narrative ↓" })
          ] })
        ] }),
        (g = e == null ? void 0 : e.chapters) == null ? void 0 : g.map((v) => /* @__PURE__ */ u("section", { className: "space-y-3 lg:space-y-[28vh]", children: [
          /* @__PURE__ */ r("div", { className: "pointer-events-auto inline-block px-3.5 py-1.5 rounded-md border border-slate-300 bg-white shadow-md", children: /* @__PURE__ */ r("h2", { className: "text-xs font-mono font-bold uppercase tracking-wider text-teal-900", children: E(v.title, i) }) }),
          v.beats.map((w) => {
            const f = t.find((S) => S.id === w.id) || w;
            return /* @__PURE__ */ r(
              ut,
              {
                beat: f,
                isActive: w.id === o,
                registerRef: n(w.id),
                onSelect: () => d(w.id),
                activeLang: i,
                onFocusHotspot: c,
                activeHotspotId: p,
                onClearHotspot: h,
                manifestHotspots: y[w.id] || [],
                isFolio: !0
              },
              w.id
            );
          })
        ] }, v.id))
      ] })
    }
  ) : /* @__PURE__ */ u(
    "nav",
    {
      ref: l,
      part: "rail",
      "aria-label": "Story narrative rail",
      className: `h-full overflow-y-auto overscroll-contain story-scroll p-4 sm:p-5 space-y-5 ${a === "overlay" ? "bg-white" : "bg-slate-50"}`,
      children: [
        /* @__PURE__ */ u("div", { className: "space-y-2.5 pb-3 border-b border-slate-200", children: [
          (e == null ? void 0 : e.subtitle) && /* @__PURE__ */ r("p", { className: "text-xs leading-relaxed text-slate-700", children: E(e.subtitle, i) }),
          /* @__PURE__ */ r(
            "div",
            {
              className: "w-full h-1.5 rounded-full bg-slate-200 overflow-hidden",
              role: "progressbar",
              "aria-valuenow": x,
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-label": "Reading progress",
              children: /* @__PURE__ */ r(
                "div",
                {
                  className: "h-full bg-teal-700 transition-all duration-300",
                  style: { width: `${x}%` }
                }
              )
            }
          )
        ] }),
        (N = e == null ? void 0 : e.chapters) == null ? void 0 : N.map((v) => /* @__PURE__ */ u("section", { className: "space-y-3", children: [
          /* @__PURE__ */ r("div", { className: "sticky top-0 z-10 py-1.5 bg-slate-50/95 backdrop-blur-sm border-b border-slate-200", children: /* @__PURE__ */ r("h2", { className: "text-[11px] font-mono font-bold uppercase tracking-wider text-teal-800", children: E(v.title, i) }) }),
          /* @__PURE__ */ r("div", { className: "space-y-2.5", children: v.beats.map((w) => {
            const f = t.find((S) => S.id === w.id) || w;
            return /* @__PURE__ */ r(
              ut,
              {
                beat: f,
                isActive: w.id === o,
                registerRef: n(w.id),
                onSelect: () => d(w.id),
                activeLang: i,
                onFocusHotspot: c,
                activeHotspotId: p,
                onClearHotspot: h,
                manifestHotspots: y[w.id] || []
              },
              w.id
            );
          }) })
        ] }, v.id))
      ]
    }
  );
}
const da = /* @__PURE__ */ new Set(["iiif", "glb", "chrono", "image", "splat"]);
function pa({ beat: e }) {
  return /* @__PURE__ */ r("div", { className: "w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-100 dark:bg-slate-900", children: /* @__PURE__ */ u("div", { className: "max-w-md rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 p-6 space-y-3 shadow-sm", children: [
    /* @__PURE__ */ r("div", { className: "w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 flex items-center justify-center mx-auto", children: /* @__PURE__ */ r(tr, { className: "w-5 h-5" }) }),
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
          /* @__PURE__ */ r(Ue, { className: "w-3.5 h-3.5" })
        ]
      }
    )
  ] }) });
}
function ua({
  story: e,
  beat: t,
  viewState: o,
  theme: s,
  mode: l,
  layout: n,
  activeLang: d = "en",
  onInteraction: a,
  onManifestHotspots: i
}) {
  if (!t)
    return /* @__PURE__ */ r("div", { className: "w-full h-full flex items-center justify-center bg-slate-100 dark:bg-slate-900 text-slate-500 text-sm", children: "No story beat selected." });
  const c = Pt(t.viewer), p = n === "folio" && !da.has(t.viewer);
  return /* @__PURE__ */ r(
    "div",
    {
      part: "stage",
      className: `w-full h-full transition-opacity duration-300 bg-slate-100 dark:bg-slate-900 ${p ? "lg:pl-[440px] xl:pl-[480px]" : ""}`,
      "aria-label": `Stage viewer: ${(c == null ? void 0 : c.label) || t.viewer}`,
      children: c ? c.render({
        story: e,
        beat: t,
        viewState: o,
        theme: s,
        mode: l,
        activeLang: d,
        onInteraction: a,
        onManifestHotspots: i
      }) : /* @__PURE__ */ r(pa, { beat: t })
    },
    t.viewer
  );
}
function _a({ mode: e, onReturnToNarrative: t }) {
  return e !== "freeform" ? null : /* @__PURE__ */ u(
    "div",
    {
      role: "status",
      "aria-live": "polite",
      className: "w-full px-4 py-1.5 border-b border-teal-200 bg-teal-50/95 text-slate-800 flex items-center justify-between gap-3 shrink-0 z-20",
      children: [
        /* @__PURE__ */ u("span", { className: "flex items-center gap-1.5 text-xs font-medium text-teal-800", children: [
          /* @__PURE__ */ r(wt, { className: "w-3.5 h-3.5 text-teal-700 shrink-0" }),
          /* @__PURE__ */ r("span", { children: "Freeform Explore — stage unlocked from narrative" })
        ] }),
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            onClick: t,
            className: "flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition-colors shrink-0 focus:outline-none focus:ring-2 focus:ring-teal-500",
            children: [
              /* @__PURE__ */ r(wr, { className: "w-3 h-3" }),
              "Return to narrative"
            ]
          }
        )
      ]
    }
  );
}
function ha({ timeline: e, beats: t, activeBeat: o, activeLang: s = "en", onSelectBeat: l }) {
  var x;
  const [n, d] = C(!1), [a, i] = C(!1), c = e == null ? void 0 : e.events;
  if (!Array.isArray(c) || c.length === 0) return null;
  const p = (o == null ? void 0 : o.timelineEventId) || ((x = o == null ? void 0 : o.viewState) == null ? void 0 : x.selectedEntityId), h = c.find((m) => m.id === p) || c[0], y = (m) => {
    const g = t.find(
      (N) => {
        var v;
        return N.timelineEventId === m || ((v = N.viewState) == null ? void 0 : v.selectedEntityId) === m;
      }
    );
    g && (l == null || l(g.id), d(!1));
  };
  return /* @__PURE__ */ u(
    "section",
    {
      part: "timeline",
      "aria-label": "Provenance timeline synchronization",
      className: "border-t border-slate-200 bg-white shrink-0",
      children: [
        /* @__PURE__ */ u("div", { className: "md:hidden", children: [
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              onClick: () => d((m) => !m),
              "aria-expanded": n,
              className: "w-full px-3 py-2 flex items-center justify-between gap-2 text-xs text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-700",
              children: [
                /* @__PURE__ */ u("span", { className: "flex items-center gap-1.5 min-w-0", children: [
                  /* @__PURE__ */ r(at, { className: "w-3.5 h-3.5 text-teal-700 shrink-0", "aria-hidden": "true" }),
                  /* @__PURE__ */ r("span", { className: "font-mono text-[11px] font-semibold text-teal-800 shrink-0", children: h == null ? void 0 : h.date }),
                  /* @__PURE__ */ r("span", { className: "truncate font-medium", children: E(h == null ? void 0 : h.title, s) })
                ] }),
                /* @__PURE__ */ u("span", { className: "flex items-center gap-1 text-[11px] font-mono text-slate-600 shrink-0", children: [
                  /* @__PURE__ */ r("span", { children: c.length }),
                  n ? /* @__PURE__ */ r(Be, { className: "w-3.5 h-3.5", "aria-hidden": "true" }) : /* @__PURE__ */ r(qe, { className: "w-3.5 h-3.5", "aria-hidden": "true" })
                ] })
              ]
            }
          ),
          n && /* @__PURE__ */ r("div", { className: "max-h-48 overflow-y-auto overscroll-contain story-scroll border-t border-slate-200 px-3 py-2 space-y-1.5 bg-slate-50", children: c.map((m) => {
            const g = m.id === p, N = t.some(
              (v) => {
                var w;
                return v.timelineEventId === m.id || ((w = v.viewState) == null ? void 0 : w.selectedEntityId) === m.id;
              }
            );
            return /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                disabled: !N,
                onClick: () => y(m.id),
                className: `w-full px-2.5 py-1.5 rounded-md border text-left flex items-center justify-between gap-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${g ? "border-teal-700 bg-teal-50 text-teal-950 font-semibold" : N ? "border-slate-300 bg-white text-slate-800 hover:border-teal-600" : "border-transparent text-slate-500 cursor-default"}`,
                children: [
                  /* @__PURE__ */ r("span", { className: "truncate font-medium", children: E(m.title, s) }),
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
              /* @__PURE__ */ r(at, { className: "w-3.5 h-3.5 text-teal-700", "aria-hidden": "true" }),
              /* @__PURE__ */ u("span", { children: [
                E(e.title, s) || "Provenance",
                " (",
                c.length,
                ")"
              ] })
            ] }),
            !a && /* @__PURE__ */ r("div", { className: "flex items-center gap-1.5", children: c.map((m) => {
              const g = m.id === p, N = t.some(
                (v) => {
                  var w;
                  return v.timelineEventId === m.id || ((w = v.viewState) == null ? void 0 : w.selectedEntityId) === m.id;
                }
              );
              return /* @__PURE__ */ u(
                "button",
                {
                  type: "button",
                  disabled: !N,
                  onClick: () => y(m.id),
                  title: N ? `${m.date} — ${E(m.title, s)} (${m.place || m.actor || ""}) — Click to jump` : `${m.date} — ${E(m.title, s)} (${m.place || m.actor || ""})`,
                  className: `shrink-0 px-2.5 py-1 rounded-md border text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${g ? "border-teal-700 bg-teal-50 text-teal-950 font-semibold" : N ? "border-slate-300 bg-white text-slate-800 hover:border-teal-600" : "border-slate-200 bg-slate-50 text-slate-500 cursor-default"}`,
                  children: [
                    /* @__PURE__ */ r("span", { className: "text-[11px] font-mono font-semibold mr-1.5 text-teal-800", children: m.date }),
                    /* @__PURE__ */ r("span", { className: "text-xs font-medium", children: E(m.title, s) })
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
              onClick: () => i((m) => !m),
              "aria-expanded": !a,
              "aria-label": a ? "Expand timeline" : "Collapse timeline",
              className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-300 bg-slate-50 hover:bg-slate-100 text-[11px] font-semibold text-slate-700 shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
              children: [
                /* @__PURE__ */ r("span", { children: a ? "Show timeline" : "Collapse" }),
                a ? /* @__PURE__ */ r(qe, { className: "w-3.5 h-3.5 text-teal-700", "aria-hidden": "true" }) : /* @__PURE__ */ r(Be, { className: "w-3.5 h-3.5 text-teal-700", "aria-hidden": "true" })
              ]
            }
          )
        ] })
      ]
    }
  );
}
function ma({
  isOpen: e,
  story: t,
  activeBeat: o,
  liveViewState: s,
  onCaptureViewState: l,
  onClose: n
}) {
  const [d, a] = C(!1);
  if (!e || !o) return null;
  const i = t ? {
    ...t,
    chapters: t.chapters.map((y) => ({
      ...y,
      beats: y.beats.map(
        (x) => x.id === o.id ? { ...x, viewState: s } : x
      )
    }))
  } : null, c = JSON.stringify(s || {}, null, 2), p = async () => {
    try {
      await navigator.clipboard.writeText(c), a(!0), setTimeout(() => a(!1), 1800);
    } catch {
    }
  }, h = () => {
    if (!i) return;
    const y = new Blob([JSON.stringify(i, null, 2)], {
      type: "application/json"
    }), x = URL.createObjectURL(y), m = document.createElement("a");
    m.href = x, m.download = `${i.id || "story"}.json`, m.click(), URL.revokeObjectURL(x);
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
              /* @__PURE__ */ r("code", { className: "font-mono", children: o.id }),
              " (",
              o.viewer,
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
              children: /* @__PURE__ */ r(be, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ r("pre", { className: "p-3 rounded-lg bg-neutral-900 text-amber-300 text-[11px] font-mono overflow-x-auto max-h-36 story-scroll", children: c }),
        /* @__PURE__ */ u("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              onClick: () => l == null ? void 0 : l({ beatId: o.id, viewState: s }),
              className: "flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-amber-600 hover:bg-amber-500 text-white text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400",
              children: [
                /* @__PURE__ */ r(Qt, { className: "w-3.5 h-3.5" }),
                "Capture Current View"
              ]
            }
          ),
          /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              onClick: p,
              className: "flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-300 dark:border-neutral-700 text-stone-700 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-neutral-800 text-xs font-medium transition-colors",
              children: [
                d ? /* @__PURE__ */ r(He, { className: "w-3.5 h-3.5 text-emerald-500" }) : /* @__PURE__ */ r(yt, { className: "w-3.5 h-3.5" }),
                d ? "Copied" : "Copy ViewState"
              ]
            }
          ),
          i && /* @__PURE__ */ u(
            "button",
            {
              type: "button",
              onClick: h,
              className: "flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-stone-300 dark:border-neutral-700 text-stone-700 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-neutral-800 text-xs font-medium transition-colors",
              children: [
                /* @__PURE__ */ r(ar, { className: "w-3.5 h-3.5" }),
                "Export story.json"
              ]
            }
          )
        ] })
      ]
    }
  );
}
function ht(e) {
  if (!Number.isFinite(e) || e < 0) return "0:00";
  const t = Math.floor(e / 60), o = Math.floor(e % 60);
  return `${t}:${o < 10 ? "0" : ""}${o}`;
}
function ga({ audioGuide: e, activeBeat: t, onAutoAdvance: o }) {
  var N, v;
  const s = U(null), [l, n] = C(!1), [d, a] = C(0), [i, c] = C(0), [p, h] = C(!1), y = String(((N = t == null ? void 0 : t.audioCue) == null ? void 0 : N.src) || (e == null ? void 0 : e.src) || "").trim(), x = ((v = t == null ? void 0 : t.audioCue) == null ? void 0 : v.label) || (e == null ? void 0 : e.label) || (e == null ? void 0 : e.title) || "Exhibition Audio Guide";
  if (H(() => {
    n(!1), a(0), c(0), s.current && (s.current.pause(), s.current.load());
  }, [y]), !y) return null;
  const m = async () => {
    const w = s.current;
    if (!(!w || !y))
      if (l)
        w.pause(), n(!1);
      else
        try {
          await w.play(), n(!0);
        } catch {
          n(!1);
        }
  }, g = (w) => {
    const f = Number(w.target.value);
    s.current && Number.isFinite(f) && (s.current.currentTime = f, a(f));
  };
  return /* @__PURE__ */ u(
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
            src: y || void 0,
            onTimeUpdate: (w) => a(w.currentTarget.currentTime),
            onLoadedMetadata: (w) => c(w.currentTarget.duration || 0),
            onEnded: () => {
              n(!1), p && o && o();
            }
          }
        ),
        /* @__PURE__ */ r(
          "button",
          {
            type: "button",
            onClick: m,
            disabled: !y,
            "aria-label": l ? "Pause audio guide" : "Play audio guide",
            className: "w-8 h-8 rounded-full bg-teal-700 hover:bg-teal-800 disabled:bg-slate-200 disabled:text-slate-400 text-white flex items-center justify-center shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
            children: l ? /* @__PURE__ */ r(vt, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ r(kt, { className: "w-3.5 h-3.5 ml-0.5" })
          }
        ),
        /* @__PURE__ */ u("div", { className: "flex items-center gap-2 min-w-0 shrink-0 max-w-[180px] sm:max-w-[240px]", children: [
          /* @__PURE__ */ r(nr, { className: "w-3.5 h-3.5 text-teal-700 shrink-0", "aria-hidden": "true" }),
          /* @__PURE__ */ r("span", { className: "text-xs font-semibold truncate", title: x, children: x })
        ] }),
        /* @__PURE__ */ u("div", { className: "flex-1 flex items-center gap-2 min-w-[100px]", children: [
          /* @__PURE__ */ r("span", { className: "text-[11px] font-mono text-slate-500 w-9 text-right", children: ht(d) }),
          /* @__PURE__ */ r(
            "input",
            {
              type: "range",
              min: 0,
              max: i || 100,
              step: 0.5,
              value: d,
              disabled: !y || !i,
              onChange: g,
              "aria-label": "Audio guide progress",
              className: "flex-1 accent-teal-700 h-1.5 cursor-pointer disabled:cursor-not-allowed"
            }
          ),
          /* @__PURE__ */ r("span", { className: "text-[11px] font-mono text-slate-500 w-9", children: ht(i) })
        ] }),
        /* @__PURE__ */ u(
          "button",
          {
            type: "button",
            onClick: () => h((w) => !w),
            "aria-pressed": p,
            title: "Automatically advance to the next plate when audio finishes",
            className: `hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${p ? "bg-teal-50 border-teal-600 text-teal-800" : "border-slate-200 text-slate-600 hover:bg-slate-100"}`,
            children: [
              /* @__PURE__ */ r(or, { className: "w-3 h-3", "aria-hidden": "true" }),
              /* @__PURE__ */ r("span", { children: "Auto-advance" })
            ]
          }
        )
      ]
    }
  );
}
function ba({ isOpen: e, story: t, activeBeat: o, activeLang: s = "en", onClose: l }) {
  const [n, d] = C("apa"), [a, i] = C(!1);
  if (!e || !t) return null;
  const c = E(t.title, s) || "Untitled Exhibition", p = o ? E(o.title, s) : "", h = t.author || t.institution || "MicroPasts Contributors", y = t.institution || "Digital Heritage Archive", x = (/* @__PURE__ */ new Date()).getFullYear(), m = typeof window < "u" ? `${window.location.origin}${window.location.pathname}` : "https://micropasts.org", g = o ? `${m}#beat=${encodeURIComponent(o.id)}` : m, N = {
    apa: `${h}. (${x}). ${p ? `${p}. In ` : ""}${c}. ${y}. ${g}`,
    chicago: `${h}. "${p || c}." In ${c}. ${y}, ${x}. ${g}.`,
    bibtex: `@misc{${(t.id || "exhibition").replace(/[^a-zA-Z0-9_-]/g, "_")}_${x},
  author = {${h}},
  title = {${p ? `${p} — ${c}` : c}},
  howpublished = {${y}},
  year = {${x}},
  url = {${g}}
}`
  }, v = N[n] || N.apa, w = async () => {
    try {
      await navigator.clipboard.writeText(v), i(!0), setTimeout(() => i(!1), 1800);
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
              children: /* @__PURE__ */ r(be, { className: "w-4 h-4", "aria-hidden": "true" })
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
              onClick: () => d(f.id),
              className: `px-3 py-1 rounded-md text-xs font-semibold border transition-colors ${n === f.id ? "bg-teal-700 border-teal-700 text-white" : "bg-white border-slate-300 text-slate-700 hover:bg-slate-100"}`,
              children: f.label
            },
            f.id
          )) }),
          /* @__PURE__ */ r("pre", { className: "p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-800 whitespace-pre-wrap break-words select-all", children: v }),
          /* @__PURE__ */ u("div", { className: "flex items-center justify-between gap-2 pt-1", children: [
            /* @__PURE__ */ u("span", { className: "inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 truncate", children: [
              /* @__PURE__ */ r(lr, { className: "w-3.5 h-3.5 shrink-0", "aria-hidden": "true" }),
              /* @__PURE__ */ r("span", { className: "truncate", children: g })
            ] }),
            /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                onClick: w,
                className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700",
                children: [
                  a ? /* @__PURE__ */ r(He, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ r(yt, { className: "w-3.5 h-3.5" }),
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
function fa({
  src: e = "",
  storyData: t = null,
  theme: o = "light",
  themeVars: s = null,
  layout: l = "split-left",
  mode: n = "guided",
  initialBeat: d = "",
  syncHash: a = !0,
  enableAuthoring: i = !1,
  className: c = "",
  onStoryLoaded: p,
  onBeatChange: h,
  onModeChange: y,
  onViewStateCaptured: x,
  onStoryError: m
}) {
  var rt;
  const g = U(null), N = U(null), [v, w] = C(o || "auto"), [f, S] = C(
    () => typeof window < "u" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)").matches : !0
  ), [B, D] = C(!1), [A, F] = C(!1), [j, _] = C(!1), [$, O] = C(!1), [R, T] = C(!1), [P, L] = C(!!d), [I, V] = C(!1), [W, X] = C(!1), [K, _t] = C("en"), [Oe, Ge] = C(!1), [Te, It] = C(100), [Ye, zt] = C(!1), [We, $t] = C(!1), [jt, Je] = C(!1), [ee, he] = C(null), [fe, Dt] = C({}), Xe = Y((b, q) => {
    !b || !Array.isArray(q) || Dt((G) => ({ ...G, [b]: q }));
  }, []);
  H(() => {
    w(o || "auto");
  }, [o]), H(() => {
    var G;
    if (typeof window > "u" || !window.matchMedia) return;
    const b = window.matchMedia("(prefers-color-scheme: dark)"), q = (ae) => S(ae.matches);
    return (G = b.addEventListener) == null || G.call(b, "change", q), () => {
      var ae;
      return (ae = b.removeEventListener) == null ? void 0 : ae.call(b, "change", q);
    };
  }, []);
  const Qe = pe(() => t ? { storyData: t, src: "" } : e ? { storyData: null, src: e } : { storyData: _r, src: "" }, [e, t]), {
    story: k,
    beats: J,
    activeBeat: M,
    activeBeatIndex: re,
    loading: Rt,
    error: Ze,
    mode: me,
    isPlaying: Lt,
    liveViewState: we,
    setIsPlaying: Pe,
    setMode: _e,
    goToBeat: Ie,
    nextBeat: ye,
    prevBeat: ze,
    returnToNarrative: et,
    handleStageInteraction: tt
  } = Tr({
    src: Qe.src,
    storyData: Qe.storyData,
    initialBeat: d,
    initialMode: n,
    syncHash: a,
    onStoryLoaded: p,
    onBeatChange: h,
    onModeChange: y,
    onStoryError: m
  }), $e = "light", ce = pe(() => {
    const b = Fe(k == null ? void 0 : k.themeVars), q = Fe(s);
    return { ...b, ...q };
  }, [k == null ? void 0 : k.themeVars, s]), Bt = !!(ce["--sv-accent"] || ce["--sv-accent-ink"] || ce["--sv-accent-soft"]), qt = !!ce["--sv-text-muted"], xe = Y(
    (b, q, { highlight: G = !1, id: ae = null, label: le = "", fullText: Ot = "" } = {}) => {
      !b || typeof b != "object" || he((Re) => ({
        beatId: q || (M == null ? void 0 : M.id) || null,
        viewState: b,
        highlight: !!G,
        id: ae,
        label: le,
        fullText: Ot,
        nonce: ((Re == null ? void 0 : Re.nonce) || 0) + 1
      }));
    },
    [M == null ? void 0 : M.id]
  ), ve = Y(() => {
    he(null);
  }, []), ke = ee && ee.beatId === (M == null ? void 0 : M.id) ? ee.id : null, Ft = pe(() => ee && ee.beatId === (M == null ? void 0 : M.id) ? {
    ...we || {},
    ...ee.viewState,
    _highlightRegion: ee.highlight,
    _activeAnnotationText: ee.fullText || "",
    _activeAnnotationLabel: ee.label || "",
    _focusNonce: ee.nonce
  } : we, [we, ee, M == null ? void 0 : M.id]), Vt = Y(async () => {
    if (typeof window > "u" || !M) return;
    const b = `${window.location.origin}${window.location.pathname}#beat=${encodeURIComponent(M.id)}`;
    try {
      await navigator.clipboard.writeText(b), X(!0), setTimeout(() => X(!1), 1800);
    } catch {
    }
  }, [M]), Q = l || (k == null ? void 0 : k.layout) || "split-left", Ht = pe(() => J.map((b) => b.id), [J]), { registerCardRef: Ne, scrollToBeat: je } = Pr({
    containerRef: N,
    beatIds: Ht,
    activeBeatId: M == null ? void 0 : M.id,
    enabled: Q !== "minimal" && !$ && !j,
    layoutKey: `${Q}:${$}:${j}`,
    onSelectBeat: (b) => {
      he(null), Ie(b, { snapToGuided: !0 });
    }
  }), oe = Y(
    (b) => {
      he(null), Ie(b, { snapToGuided: !0 });
      const q = typeof b == "number" ? J[b] : J.find((G) => G.id === b);
      q && je(q.id);
    },
    [Ie, J, je]
  ), De = Y(() => {
    he(null), et();
  }, [et]), Ut = Y(
    (b) => {
      var G, ae;
      const q = (ae = (G = b.target) == null ? void 0 : G.tagName) == null ? void 0 : ae.toLowerCase();
      q === "input" || q === "textarea" || q === "select" || (b.key === "ArrowDown" || b.key === "j" || b.key === "J" ? (b.preventDefault(), ye()) : b.key === "ArrowUp" || b.key === "k" || b.key === "K" ? (b.preventDefault(), ze()) : b.key === " " ? (b.preventDefault(), Pe((le) => !le)) : b.key === "m" || b.key === "M" ? (b.preventDefault(), D((le) => !le)) : b.key === "e" || b.key === "E" ? (b.preventDefault(), _e(me === "guided" ? "freeform" : "guided", "keyboard")) : b.key === "r" || b.key === "R" ? (b.preventDefault(), De()) : b.key === "p" || b.key === "P" ? (b.preventDefault(), T((le) => !le)) : b.key === "Escape" && (D(!1), F(!1), T(!1)));
    },
    [ye, ze, Pe, _e, me, De]
  ), Kt = Y(() => {
    var q, G;
    const b = g.current;
    b && (document.fullscreenElement ? (G = document.exitFullscreen) == null || G.call(document).then(() => V(!1)).catch(() => {
    }) : (q = b.requestFullscreen) == null || q.call(b).then(() => V(!0)).catch(() => {
    }));
  }, []);
  return Y(() => {
    w("dark");
  }, [$e]), /* @__PURE__ */ r(
    "div",
    {
      ref: g,
      tabIndex: 0,
      onKeyDown: Ut,
      role: "region",
      "aria-label": E(k == null ? void 0 : k.title, K) || "MicroPasts Story Viewer",
      className: ` w-full h-full flex flex-col focus:outline-none overscroll-contain ${c}`,
      children: /* @__PURE__ */ u(
        "div",
        {
          part: "root",
          style: Object.keys(ce).length > 0 ? ce : void 0,
          className: `story-root w-full h-full flex flex-col bg-slate-50 text-slate-900 border border-slate-200 rounded-lg overflow-hidden shadow-sm relative overscroll-contain ${Bt ? "has-sv-accent" : ""} ${qt ? "has-sv-text-muted" : ""} ${We ? "contrast-125" : ""} ${Ye ? "leading-loose tracking-wide" : ""} ${Te === 115 ? "story-scale-115" : Te === 130 ? "story-scale-130" : ""} ${k != null && k.accent && k.accent !== "teal" ? `story-accent-${k.accent}` : ""} ${k != null && k.font ? `story-font-${k.font}` : "story-font-inter"}`,
          children: [
            /* @__PURE__ */ r("div", { className: "sr-only", "aria-live": "polite", "aria-atomic": "true", children: M ? `Beat ${re + 1} of ${J.length}: ${E(M.title, K)}` : "" }),
            (k == null ? void 0 : k.hero) && !P && /* @__PURE__ */ u(
              "div",
              {
                part: "hero",
                role: "dialog",
                "aria-label": E(k.title, K),
                className: "absolute inset-0 z-50 flex items-center justify-center bg-slate-900 text-white overflow-hidden",
                children: [
                  k.hero.image && /* @__PURE__ */ r(
                    "img",
                    {
                      src: k.hero.image,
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
                        opacity: k.hero.overlayOpacity !== void 0 ? Math.max(0, Math.min(95, Number(k.hero.overlayOpacity))) / 100 : 0.7
                      }
                    }
                  ),
                  /* @__PURE__ */ u("div", { className: "relative z-10 max-w-2xl mx-auto px-6 text-center space-y-5", children: [
                    ((rt = k.logos) == null ? void 0 : rt.length) > 0 && /* @__PURE__ */ r("div", { className: "flex flex-wrap items-center justify-center gap-4 pb-1", children: k.logos.map((b, q) => /* @__PURE__ */ r(
                      "img",
                      {
                        src: b.url,
                        alt: b.alt || "Institutional logo",
                        className: "max-w-full h-auto rounded bg-white/90 px-2 py-1 shadow-sm"
                      },
                      q
                    )) }),
                    /* @__PURE__ */ r("span", { className: "inline-block px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/40 text-teal-200 text-xs font-mono uppercase tracking-widest", children: E(k.hero.badge, K) || k.institution || "Digital Exhibition" }),
                    /* @__PURE__ */ r("h1", { className: "text-3xl sm:text-5xl font-bold tracking-tight leading-tight", children: E(k.title, K) }),
                    k.subtitle && /* @__PURE__ */ r("p", { className: "text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl mx-auto", children: E(k.subtitle, K) }),
                    /* @__PURE__ */ u("div", { className: "text-xs font-mono text-slate-300", children: [
                      J.length,
                      " Plates · ~",
                      Math.max(2, Math.ceil(J.length * 0.8)),
                      " min read",
                      k.author ? ` · ${k.author}` : ""
                    ] }),
                    /* @__PURE__ */ u("div", { className: "pt-2 flex flex-wrap items-center justify-center gap-3", children: [
                      /* @__PURE__ */ u(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            L(!0), oe(0), requestAnimationFrame(() => {
                              var b, q;
                              (q = (b = N.current) == null ? void 0 : b.scrollTo) == null || q.call(b, { top: 0, behavior: "auto" });
                            });
                          },
                          className: "inline-flex items-center gap-2 px-6 py-3 rounded-full bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold shadow-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300",
                          children: [
                            /* @__PURE__ */ r("span", { children: E(k.hero.ctaLabel, K) || "Begin Exhibition" }),
                            /* @__PURE__ */ r(Jt, { className: "w-4 h-4", "aria-hidden": "true" })
                          ]
                        }
                      ),
                      re > 0 && /* @__PURE__ */ r(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            L(!0), M != null && M.id && requestAnimationFrame(() => je(M.id));
                          },
                          className: "inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium backdrop-blur-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300",
                          children: /* @__PURE__ */ u("span", { children: [
                            "Resume Plate ",
                            String(re + 1).padStart(2, "0")
                          ] })
                        }
                      )
                    ] })
                  ] })
                ]
              }
            ),
            R && /* @__PURE__ */ u(
              "button",
              {
                type: "button",
                onClick: () => T(!1),
                className: "absolute top-3 right-3 z-50 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-800 text-white text-xs font-semibold shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400",
                children: [
                  /* @__PURE__ */ r(xt, { className: "w-3.5 h-3.5", "aria-hidden": "true" }),
                  /* @__PURE__ */ r("span", { children: "Exit Presentation (Esc)" })
                ]
              }
            ),
            !R && /* @__PURE__ */ r(
              Ir,
              {
                storyTitle: E(k == null ? void 0 : k.title, K),
                logos: (k == null ? void 0 : k.logos) || [],
                activeBeatIndex: re,
                totalBeats: J.length,
                mode: me,
                isPlaying: Lt,
                showToc: B,
                showAuthorDrawer: A,
                enableAuthoring: i,
                showChronoView: j,
                isFullscreen: I,
                linkCopied: W,
                languages: (k == null ? void 0 : k.languages) || ["en"],
                activeLang: K,
                showReadingSettings: Oe,
                onChangeLang: _t,
                onToggleReadingSettings: () => Ge((b) => !b),
                onOpenCite: () => Je(!0),
                onPrev: ze,
                onNext: ye,
                onTogglePlay: () => Pe((b) => !b),
                onToggleMode: () => me === "freeform" ? De() : _e("freeform", "toolbar"),
                onToggleToc: () => D((b) => !b),
                onToggleAuthorDrawer: () => F((b) => !b),
                onToggleChronoView: () => _((b) => !b),
                onShareBeat: Vt,
                onTogglePresentation: () => T(!0),
                onToggleFullscreen: Kt
              }
            ),
            Oe && /* @__PURE__ */ u(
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
                        onClick: () => Ge(!1),
                        "aria-label": "Close reading settings",
                        className: "p-0.5 rounded text-slate-500 hover:bg-slate-100",
                        children: /* @__PURE__ */ r(be, { className: "w-3.5 h-3.5" })
                      }
                    )
                  ] }),
                  /* @__PURE__ */ u("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ r("span", { className: "text-[11px] font-medium text-slate-600", children: "Text Size" }),
                    /* @__PURE__ */ r("div", { className: "grid grid-cols-3 gap-1", children: [100, 115, 130].map((b) => /* @__PURE__ */ u(
                      "button",
                      {
                        type: "button",
                        onClick: () => It(b),
                        className: `py-1 rounded border font-semibold ${Te === b ? "bg-teal-700 border-teal-700 text-white" : "bg-white border-slate-300 text-slate-700 hover:bg-slate-100"}`,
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
                        checked: Ye,
                        onChange: (b) => zt(b.target.checked),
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
                        checked: We,
                        onChange: (b) => $t(b.target.checked),
                        className: "accent-teal-700"
                      }
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ r(
              ba,
              {
                isOpen: jt,
                story: k,
                activeBeat: M,
                activeLang: K,
                onClose: () => Je(!1)
              }
            ),
            B && k && /* @__PURE__ */ u(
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
                        children: /* @__PURE__ */ r(be, { className: "w-4 h-4", "aria-hidden": "true" })
                      }
                    )
                  ] }),
                  k.chapters.map((b) => /* @__PURE__ */ u("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ r("p", { className: "text-sm font-semibold text-slate-900", children: E(b.title, K) }),
                    /* @__PURE__ */ r("ul", { className: "space-y-1 pl-2 border-l-2 border-slate-200", children: b.beats.map((q) => {
                      const G = q.id === (M == null ? void 0 : M.id);
                      return /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            oe(q.id), D(!1);
                          },
                          className: `w-full text-left px-2 py-1.5 rounded text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${G ? "bg-teal-50 text-teal-900 font-semibold" : "text-slate-700 hover:bg-slate-100"}`,
                          children: E(q.title, K)
                        }
                      ) }, q.id);
                    }) })
                  ] }, b.id))
                ]
              }
            ),
            /* @__PURE__ */ u("main", { className: "flex-1 min-h-0 overflow-hidden relative flex flex-col lg:flex-row", children: [
              j && k ? /* @__PURE__ */ r("div", { className: "w-full h-full relative z-0 isolate", children: /* @__PURE__ */ r(
                Ct,
                {
                  story: k,
                  beat: { id: "story-chrono", title: k.title, viewer: "chrono", src: "", data: null },
                  viewState: {},
                  theme: $e,
                  onInteraction: tt,
                  onManifestHotspots: Xe
                }
              ) }) : /* @__PURE__ */ u(Ce, { children: [
                Rt && /* @__PURE__ */ r("div", { className: "absolute inset-0 z-30 flex items-center justify-center bg-[#faf8f5]/85 dark:bg-[#111113]/85 backdrop-blur-sm text-sm font-medium", children: "Loading story manifest…" }),
                Ze && /* @__PURE__ */ r("div", { className: "absolute inset-0 z-30 flex items-center justify-center p-6 bg-[#faf8f5]/95 dark:bg-[#111113]/95", children: /* @__PURE__ */ u("div", { className: "max-w-md rounded border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 p-5 text-rose-800 dark:text-rose-200 text-sm", children: [
                  /* @__PURE__ */ r("p", { className: "font-semibold", children: "Unable to load story" }),
                  /* @__PURE__ */ r("p", { className: "mt-1 text-xs opacity-90", children: Ze })
                ] }) }),
                Q === "split-left" && /* @__PURE__ */ r("div", { className: "w-full lg:w-[390px] xl:w-[430px] h-[42%] lg:h-full min-h-0 overflow-hidden border-t lg:border-t-0 lg:border-r border-slate-200 dark:border-slate-800 shrink-0 order-2 lg:order-1", children: /* @__PURE__ */ r(
                  Ae,
                  {
                    story: k,
                    beats: J,
                    activeBeatId: M == null ? void 0 : M.id,
                    activeBeatIndex: re,
                    railRef: N,
                    registerCardRef: Ne,
                    onSelectBeat: oe,
                    layout: Q,
                    activeLang: K,
                    onFocusHotspot: xe,
                    activeHotspotId: ke,
                    onClearHotspot: ve,
                    manifestHotspotsByBeat: fe
                  }
                ) }),
                /* @__PURE__ */ u("div", { className: "flex-1 min-h-0 overflow-hidden relative order-1 lg:order-2 flex flex-col lg:block overscroll-contain", children: [
                  /* @__PURE__ */ r("div", { className: "relative z-0 flex-1 min-h-0 lg:w-full lg:h-full isolate", children: /* @__PURE__ */ r(
                    ua,
                    {
                      story: k,
                      beat: M,
                      viewState: Ft,
                      theme: $e,
                      mode: me,
                      layout: Q === "folio" && $ ? "minimal" : Q,
                      activeLang: K,
                      onInteraction: tt,
                      onManifestHotspots: Xe
                    }
                  ) }),
                  Q === "folio" && $ && /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      onClick: () => O(!1),
                      "aria-label": "Show story narrative panel",
                      className: "absolute top-3 left-3 z-40 inline-flex items-center gap-2 px-3.5 py-2 rounded-full border-2 border-teal-700 bg-white hover:bg-teal-50 text-slate-950 text-xs font-semibold shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-teal-500",
                      children: [
                        /* @__PURE__ */ r(gr, { className: "w-4 h-4 text-teal-800" }),
                        /* @__PURE__ */ r("span", { children: "Show story" }),
                        /* @__PURE__ */ u("span", { className: "font-mono text-[10px] text-teal-800 font-bold", children: [
                          String(re + 1).padStart(2, "0"),
                          "/",
                          String(J.length).padStart(2, "0")
                        ] })
                      ]
                    }
                  ),
                  Q === "folio" && !$ && /* @__PURE__ */ u("div", { className: "relative w-full h-[42%] shrink-0 lg:h-full lg:absolute lg:inset-y-0 lg:left-0 lg:w-[440px] xl:w-[480px] z-30 pointer-events-auto border-t lg:border-t-0 border-slate-300 bg-slate-50 lg:bg-transparent lg:bg-gradient-to-r lg:from-slate-900/20 lg:via-slate-900/10 lg:to-transparent overflow-hidden", children: [
                    /* @__PURE__ */ u(
                      "button",
                      {
                        type: "button",
                        onClick: () => O(!0),
                        "aria-label": "Collapse story narrative panel",
                        title: "Collapse story panel",
                        className: "absolute top-2.5 right-3 z-40 inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-slate-300 bg-white hover:border-teal-700 text-slate-900 text-[11px] font-semibold shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500",
                        children: [
                          /* @__PURE__ */ r(mr, { className: "w-3.5 h-3.5 text-teal-800" }),
                          /* @__PURE__ */ r("span", { children: "Hide" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ r(
                      Ae,
                      {
                        story: k,
                        beats: J,
                        activeBeatId: M == null ? void 0 : M.id,
                        activeBeatIndex: re,
                        railRef: N,
                        registerCardRef: Ne,
                        onSelectBeat: oe,
                        layout: Q,
                        activeLang: K,
                        onFocusHotspot: xe,
                        activeHotspotId: ke,
                        onClearHotspot: ve,
                        manifestHotspotsByBeat: fe
                      }
                    )
                  ] }),
                  Q === "overlay" && /* @__PURE__ */ r("div", { className: "w-full h-[42%] shrink-0 lg:h-[52%] lg:absolute lg:bottom-4 lg:left-4 lg:right-auto lg:w-[390px] lg:rounded-lg border-t lg:border-2 border-slate-300 bg-white shadow-2xl overflow-hidden z-30", children: /* @__PURE__ */ r(
                    Ae,
                    {
                      story: k,
                      beats: J,
                      activeBeatId: M == null ? void 0 : M.id,
                      activeBeatIndex: re,
                      railRef: N,
                      registerCardRef: Ne,
                      onSelectBeat: oe,
                      layout: Q,
                      activeLang: K,
                      onFocusHotspot: xe,
                      activeHotspotId: ke,
                      onClearHotspot: ve,
                      manifestHotspotsByBeat: fe
                    }
                  ) })
                ] }),
                Q === "split-right" && /* @__PURE__ */ r("div", { className: "w-full lg:w-[390px] xl:w-[430px] h-[42%] lg:h-full min-h-0 overflow-hidden border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 shrink-0 order-3", children: /* @__PURE__ */ r(
                  Ae,
                  {
                    story: k,
                    beats: J,
                    activeBeatId: M == null ? void 0 : M.id,
                    activeBeatIndex: re,
                    railRef: N,
                    registerCardRef: Ne,
                    onSelectBeat: oe,
                    layout: Q,
                    activeLang: K,
                    onFocusHotspot: xe,
                    activeHotspotId: ke,
                    onClearHotspot: ve,
                    manifestHotspotsByBeat: fe
                  }
                ) })
              ] }),
              !j && J.length > 1 && /* @__PURE__ */ r(
                "nav",
                {
                  "aria-label": "Beat progress",
                  className: "hidden xl:flex flex-col gap-2 absolute right-3 top-1/2 -translate-y-1/2 z-30 p-1.5 rounded-full bg-white border border-slate-300 shadow-lg",
                  children: J.map((b, q) => {
                    const G = q === re;
                    return /* @__PURE__ */ r(
                      "button",
                      {
                        type: "button",
                        onClick: () => oe(b.id),
                        title: `${q + 1}. ${E(b.title, K)}`,
                        "aria-label": `Jump to beat ${q + 1}: ${E(b.title, K)}`,
                        "aria-current": G ? "step" : void 0,
                        className: `w-2.5 h-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${G ? "bg-teal-700 scale-125" : "bg-slate-300 hover:bg-teal-500"}`
                      },
                      b.id
                    );
                  })
                }
              )
            ] }),
            !R && /* @__PURE__ */ r(
              ga,
              {
                audioGuide: k == null ? void 0 : k.audioGuide,
                activeBeat: M,
                onAutoAdvance: ye
              }
            ),
            !R && /* @__PURE__ */ r(
              ha,
              {
                timeline: k == null ? void 0 : k.timeline,
                beats: J,
                activeBeat: M,
                activeLang: K,
                onSelectBeat: oe
              }
            ),
            /* @__PURE__ */ r(
              ma,
              {
                isOpen: A,
                story: k,
                activeBeat: M,
                liveViewState: we,
                onCaptureViewState: x,
                onClose: () => F(!1)
              }
            )
          ]
        }
      )
    }
  );
}
function Ia({ resolvedTheme: e, onToggle: t }) {
  const o = e === "dark";
  return /* @__PURE__ */ r(
    "button",
    {
      type: "button",
      onClick: t,
      "aria-label": o ? "Switch to light theme" : "Switch to dark theme",
      title: o ? "Switch to light theme" : "Switch to dark theme",
      className: "p-2 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500",
      children: o ? /* @__PURE__ */ r(vr, { className: "w-4 h-4 text-amber-400" }) : /* @__PURE__ */ r(ur, { className: "w-4 h-4 text-slate-700" })
    }
  );
}
const mt = '*,:before,:after{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x: 0;--tw-border-spacing-y: 0;--tw-translate-x: 0;--tw-translate-y: 0;--tw-rotate: 0;--tw-skew-x: 0;--tw-skew-y: 0;--tw-scale-x: 1;--tw-scale-y: 1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness: proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width: 0px;--tw-ring-offset-color: #fff;--tw-ring-color: rgb(59 130 246 / .5);--tw-ring-offset-shadow: 0 0 #0000;--tw-ring-shadow: 0 0 #0000;--tw-shadow: 0 0 #0000;--tw-shadow-colored: 0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*,:before,:after{box-sizing:border-box;border-width:0;border-style:solid;border-color:#e5e7eb}:before,:after{--tw-content: ""}html,:host{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:Inter,ui-sans-serif,system-ui,-apple-system,sans-serif;font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:JetBrains Mono,ui-monospace,SFMono-Regular,Menlo,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dl,dd,h1,h2,h3,h4,h5,h6,hr,figure,p,pre{margin:0}fieldset{margin:0;padding:0}legend{padding:0}ol,ul,menu{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}button,[role=button]{cursor:pointer}:disabled{cursor:default}img,svg,video,canvas,audio,iframe,embed,object{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.container{width:100%}@media(min-width:640px){.container{max-width:640px}}@media(min-width:768px){.container{max-width:768px}}@media(min-width:1024px){.container{max-width:1024px}}@media(min-width:1280px){.container{max-width:1280px}}@media(min-width:1536px){.container{max-width:1536px}}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0}.pointer-events-none{pointer-events:none}.pointer-events-auto{pointer-events:auto}.visible{visibility:visible}.static{position:static}.absolute{position:absolute}.relative{position:relative}.sticky{position:sticky}.inset-0{top:0;right:0;bottom:0;left:0}.inset-x-0{left:0;right:0}.inset-y-0{top:0;bottom:0}.bottom-0{bottom:0}.bottom-2{bottom:.5rem}.bottom-3{bottom:.75rem}.bottom-4{bottom:1rem}.bottom-full{bottom:100%}.left-0{left:0}.left-1\\/2{left:50%}.left-3{left:.75rem}.left-4{left:1rem}.right-2{right:.5rem}.right-3{right:.75rem}.right-4{right:1rem}.top-0{top:0}.top-1\\/2{top:50%}.top-14{top:3.5rem}.top-2\\.5{top:.625rem}.top-3{top:.75rem}.top-4{top:1rem}.isolate{isolation:isolate}.z-0{z-index:0}.z-10{z-index:10}.z-20{z-index:20}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.order-1{order:1}.order-2{order:2}.order-3{order:3}.col-span-7{grid-column:span 7 / span 7}.mx-auto{margin-left:auto;margin-right:auto}.my-1\\.5{margin-top:.375rem;margin-bottom:.375rem}.my-2{margin-top:.5rem;margin-bottom:.5rem}.my-3{margin-top:.75rem;margin-bottom:.75rem}.my-auto{margin-top:auto;margin-bottom:auto}.mb-0\\.5{margin-bottom:.125rem}.mb-1{margin-bottom:.25rem}.mb-1\\.5{margin-bottom:.375rem}.ml-0\\.5{margin-left:.125rem}.ml-1{margin-left:.25rem}.ml-2{margin-left:.5rem}.mr-1{margin-right:.25rem}.mr-1\\.5{margin-right:.375rem}.mt-0\\.5{margin-top:.125rem}.mt-1{margin-top:.25rem}.mt-1\\.5{margin-top:.375rem}.mt-2{margin-top:.5rem}.mt-2\\.5{margin-top:.625rem}.mt-3{margin-top:.75rem}.mt-auto{margin-top:auto}.line-clamp-2{overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}.block{display:block}.inline-block{display:inline-block}.inline{display:inline}.flex{display:flex}.inline-flex{display:inline-flex}.table{display:table}.grid{display:grid}.contents{display:contents}.hidden{display:none}.aspect-video{aspect-ratio:16 / 9}.h-1\\.5{height:.375rem}.h-1\\/2{height:50%}.h-10{height:2.5rem}.h-12{height:3rem}.h-14{height:3.5rem}.h-2\\.5{height:.625rem}.h-3{height:.75rem}.h-3\\.5{height:.875rem}.h-32{height:8rem}.h-4{height:1rem}.h-40{height:10rem}.h-5{height:1.25rem}.h-6{height:1.5rem}.h-8{height:2rem}.h-9{height:2.25rem}.h-\\[42\\%\\]{height:42%}.h-auto{height:auto}.h-full{height:100%}.h-screen{height:100vh}.max-h-36{max-height:9rem}.max-h-48{max-height:12rem}.max-h-64{max-height:16rem}.max-h-80{max-height:20rem}.max-h-96{max-height:24rem}.max-h-\\[70\\%\\]{max-height:70%}.max-h-full{max-height:100%}.min-h-0{min-height:0px}.min-h-screen{min-height:100vh}.w-0\\.5{width:.125rem}.w-1{width:.25rem}.w-10{width:2.5rem}.w-2\\.5{width:.625rem}.w-20{width:5rem}.w-3{width:.75rem}.w-3\\.5{width:.875rem}.w-32{width:8rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-60{width:15rem}.w-64{width:16rem}.w-8{width:2rem}.w-80{width:20rem}.w-9{width:2.25rem}.w-\\[calc\\(100\\%-2rem\\)\\]{width:calc(100% - 2rem)}.w-auto{width:auto}.w-full{width:100%}.w-screen{width:100vw}.min-w-0{min-width:0px}.min-w-\\[100px\\]{min-width:100px}.max-w-2xl{max-width:42rem}.max-w-3xl{max-width:48rem}.max-w-5xl{max-width:64rem}.max-w-6xl{max-width:72rem}.max-w-\\[1600px\\]{max-width:1600px}.max-w-\\[180px\\]{max-width:180px}.max-w-\\[240px\\]{max-width:240px}.max-w-\\[75\\%\\]{max-width:75%}.max-w-\\[88px\\]{max-width:88px}.max-w-\\[calc\\(100\\%-2rem\\)\\]{max-width:calc(100% - 2rem)}.max-w-full{max-width:100%}.max-w-lg{max-width:32rem}.max-w-md{max-width:28rem}.max-w-sm{max-width:24rem}.max-w-xl{max-width:36rem}.max-w-xs{max-width:20rem}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.border-collapse{border-collapse:collapse}.-translate-x-1\\/2{--tw-translate-x: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.-translate-y-1\\/2{--tw-translate-y: -50%;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-105{--tw-scale-x: 1.05;--tw-scale-y: 1.05;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-125{--tw-scale-x: 1.25;--tw-scale-y: 1.25;transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skew(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.cursor-col-resize{cursor:col-resize}.cursor-crosshair{cursor:crosshair}.cursor-default{cursor:default}.cursor-ew-resize{cursor:ew-resize}.cursor-grab{cursor:grab}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.select-none{-webkit-user-select:none;-moz-user-select:none;user-select:none}.select-all{-webkit-user-select:all;-moz-user-select:all;user-select:all}.resize{resize:both}.scroll-mt-20{scroll-margin-top:5rem}.list-disc{list-style-type:disc}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-12{grid-template-columns:repeat(12,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-start{align-items:flex-start}.items-end{align-items:flex-end}.items-center{align-items:center}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-0\\.5{gap:.125rem}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-10{gap:2.5rem}.gap-2{gap:.5rem}.gap-2\\.5{gap:.625rem}.gap-3{gap:.75rem}.gap-4{gap:1rem}.gap-5{gap:1.25rem}.gap-6{gap:1.5rem}.gap-8{gap:2rem}.space-y-1>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.25rem * var(--tw-space-y-reverse))}.space-y-1\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.375rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.375rem * var(--tw-space-y-reverse))}.space-y-10>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(2.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(2.5rem * var(--tw-space-y-reverse))}.space-y-2>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.5rem * var(--tw-space-y-reverse))}.space-y-2\\.5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.625rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.625rem * var(--tw-space-y-reverse))}.space-y-3>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(.75rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(.75rem * var(--tw-space-y-reverse))}.space-y-4>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1rem * var(--tw-space-y-reverse))}.space-y-5>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.25rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.25rem * var(--tw-space-y-reverse))}.space-y-6>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(1.5rem * var(--tw-space-y-reverse))}.divide-y>:not([hidden])~:not([hidden]){--tw-divide-y-reverse: 0;border-top-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)));border-bottom-width:calc(1px * var(--tw-divide-y-reverse))}.divide-slate-100>:not([hidden])~:not([hidden]){--tw-divide-opacity: 1;border-color:rgb(241 245 249 / var(--tw-divide-opacity, 1))}.divide-slate-200>:not([hidden])~:not([hidden]){--tw-divide-opacity: 1;border-color:rgb(226 232 240 / var(--tw-divide-opacity, 1))}.justify-self-end{justify-self:end}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-y-auto{overflow-y:auto}.overscroll-contain{overscroll-behavior:contain}.truncate{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.whitespace-nowrap{white-space:nowrap}.whitespace-pre-line{white-space:pre-line}.whitespace-pre-wrap{white-space:pre-wrap}.break-words{overflow-wrap:break-word}.rounded{border-radius:.25rem}.rounded-2xl{border-radius:1rem}.rounded-full{border-radius:9999px}.rounded-lg{border-radius:.5rem}.rounded-md{border-radius:.375rem}.rounded-sm{border-radius:.125rem}.rounded-xl{border-radius:.75rem}.rounded-r-md{border-top-right-radius:.375rem;border-bottom-right-radius:.375rem}.border{border-width:1px}.border-0{border-width:0px}.border-2{border-width:2px}.border-b{border-bottom-width:1px}.border-l-2{border-left-width:2px}.border-l-4{border-left-width:4px}.border-t{border-top-width:1px}.border-dashed{border-style:dashed}.border-amber-200{--tw-border-opacity: 1;border-color:rgb(253 230 138 / var(--tw-border-opacity, 1))}.border-amber-300{--tw-border-opacity: 1;border-color:rgb(252 211 77 / var(--tw-border-opacity, 1))}.border-amber-500{--tw-border-opacity: 1;border-color:rgb(245 158 11 / var(--tw-border-opacity, 1))}.border-amber-500\\/70{border-color:#f59e0bb3}.border-cyan-200{--tw-border-opacity: 1;border-color:rgb(165 243 252 / var(--tw-border-opacity, 1))}.border-cyan-300{--tw-border-opacity: 1;border-color:rgb(103 232 249 / var(--tw-border-opacity, 1))}.border-emerald-200{--tw-border-opacity: 1;border-color:rgb(167 243 208 / var(--tw-border-opacity, 1))}.border-emerald-300{--tw-border-opacity: 1;border-color:rgb(110 231 183 / var(--tw-border-opacity, 1))}.border-emerald-500\\/30{border-color:#10b9814d}.border-fuchsia-200{--tw-border-opacity: 1;border-color:rgb(245 208 254 / var(--tw-border-opacity, 1))}.border-fuchsia-200\\/80{border-color:#f5d0fecc}.border-fuchsia-300{--tw-border-opacity: 1;border-color:rgb(240 171 252 / var(--tw-border-opacity, 1))}.border-indigo-200{--tw-border-opacity: 1;border-color:rgb(199 210 254 / var(--tw-border-opacity, 1))}.border-indigo-300{--tw-border-opacity: 1;border-color:rgb(165 180 252 / var(--tw-border-opacity, 1))}.border-orange-200{--tw-border-opacity: 1;border-color:rgb(254 215 170 / var(--tw-border-opacity, 1))}.border-rose-200{--tw-border-opacity: 1;border-color:rgb(254 205 211 / var(--tw-border-opacity, 1))}.border-rose-300{--tw-border-opacity: 1;border-color:rgb(253 164 175 / var(--tw-border-opacity, 1))}.border-rose-500\\/30{border-color:#f43f5e4d}.border-sky-200{--tw-border-opacity: 1;border-color:rgb(186 230 253 / var(--tw-border-opacity, 1))}.border-sky-200\\/80{border-color:#bae6fdcc}.border-sky-300{--tw-border-opacity: 1;border-color:rgb(125 211 252 / var(--tw-border-opacity, 1))}.border-slate-200{--tw-border-opacity: 1;border-color:rgb(226 232 240 / var(--tw-border-opacity, 1))}.border-slate-300{--tw-border-opacity: 1;border-color:rgb(203 213 225 / var(--tw-border-opacity, 1))}.border-slate-700{--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.border-slate-800{--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.border-slate-900{--tw-border-opacity: 1;border-color:rgb(15 23 42 / var(--tw-border-opacity, 1))}.border-stone-200{--tw-border-opacity: 1;border-color:rgb(231 229 228 / var(--tw-border-opacity, 1))}.border-stone-300{--tw-border-opacity: 1;border-color:rgb(214 211 209 / var(--tw-border-opacity, 1))}.border-teal-200{--tw-border-opacity: 1;border-color:rgb(153 246 228 / var(--tw-border-opacity, 1))}.border-teal-200\\/80{border-color:#99f6e4cc}.border-teal-300{--tw-border-opacity: 1;border-color:rgb(94 234 212 / var(--tw-border-opacity, 1))}.border-teal-400{--tw-border-opacity: 1;border-color:rgb(45 212 191 / var(--tw-border-opacity, 1))}.border-teal-400\\/30{border-color:#2dd4bf4d}.border-teal-400\\/40{border-color:#2dd4bf66}.border-teal-500{--tw-border-opacity: 1;border-color:rgb(20 184 166 / var(--tw-border-opacity, 1))}.border-teal-600{--tw-border-opacity: 1;border-color:rgb(13 148 136 / var(--tw-border-opacity, 1))}.border-teal-700{--tw-border-opacity: 1;border-color:rgb(15 118 110 / var(--tw-border-opacity, 1))}.border-transparent{border-color:transparent}.border-violet-200{--tw-border-opacity: 1;border-color:rgb(221 214 254 / var(--tw-border-opacity, 1))}.border-violet-300{--tw-border-opacity: 1;border-color:rgb(196 181 253 / var(--tw-border-opacity, 1))}.border-white\\/20{border-color:#fff3}.border-white\\/30{border-color:#ffffff4d}.border-l-slate-300{--tw-border-opacity: 1;border-left-color:rgb(203 213 225 / var(--tw-border-opacity, 1))}.border-l-teal-700{--tw-border-opacity: 1;border-left-color:rgb(15 118 110 / var(--tw-border-opacity, 1))}.bg-\\[\\#faf8f5\\]\\/85{background-color:#faf8f5d9}.bg-\\[\\#faf8f5\\]\\/95{background-color:#faf8f5f2}.bg-amber-100{--tw-bg-opacity: 1;background-color:rgb(254 243 199 / var(--tw-bg-opacity, 1))}.bg-amber-400{--tw-bg-opacity: 1;background-color:rgb(251 191 36 / var(--tw-bg-opacity, 1))}.bg-amber-50{--tw-bg-opacity: 1;background-color:rgb(255 251 235 / var(--tw-bg-opacity, 1))}.bg-amber-50\\/70{background-color:#fffbebb3}.bg-amber-500{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.bg-amber-500\\/15{background-color:#f59e0b26}.bg-amber-600{--tw-bg-opacity: 1;background-color:rgb(217 119 6 / var(--tw-bg-opacity, 1))}.bg-amber-700{--tw-bg-opacity: 1;background-color:rgb(180 83 9 / var(--tw-bg-opacity, 1))}.bg-black{--tw-bg-opacity: 1;background-color:rgb(0 0 0 / var(--tw-bg-opacity, 1))}.bg-cyan-50{--tw-bg-opacity: 1;background-color:rgb(236 254 255 / var(--tw-bg-opacity, 1))}.bg-emerald-400{--tw-bg-opacity: 1;background-color:rgb(52 211 153 / var(--tw-bg-opacity, 1))}.bg-emerald-50{--tw-bg-opacity: 1;background-color:rgb(236 253 245 / var(--tw-bg-opacity, 1))}.bg-emerald-500\\/15{background-color:#10b98126}.bg-emerald-600{--tw-bg-opacity: 1;background-color:rgb(5 150 105 / var(--tw-bg-opacity, 1))}.bg-emerald-700{--tw-bg-opacity: 1;background-color:rgb(4 120 87 / var(--tw-bg-opacity, 1))}.bg-fuchsia-50{--tw-bg-opacity: 1;background-color:rgb(253 244 255 / var(--tw-bg-opacity, 1))}.bg-fuchsia-50\\/50{background-color:#fdf4ff80}.bg-indigo-50{--tw-bg-opacity: 1;background-color:rgb(238 242 255 / var(--tw-bg-opacity, 1))}.bg-indigo-50\\/70{background-color:#eef2ffb3}.bg-indigo-800{--tw-bg-opacity: 1;background-color:rgb(55 48 163 / var(--tw-bg-opacity, 1))}.bg-neutral-900{--tw-bg-opacity: 1;background-color:rgb(23 23 23 / var(--tw-bg-opacity, 1))}.bg-orange-50{--tw-bg-opacity: 1;background-color:rgb(255 247 237 / var(--tw-bg-opacity, 1))}.bg-rose-400{--tw-bg-opacity: 1;background-color:rgb(251 113 133 / var(--tw-bg-opacity, 1))}.bg-rose-50{--tw-bg-opacity: 1;background-color:rgb(255 241 242 / var(--tw-bg-opacity, 1))}.bg-rose-500\\/15{background-color:#f43f5e26}.bg-rose-700{--tw-bg-opacity: 1;background-color:rgb(190 18 60 / var(--tw-bg-opacity, 1))}.bg-sky-50{--tw-bg-opacity: 1;background-color:rgb(240 249 255 / var(--tw-bg-opacity, 1))}.bg-sky-50\\/50{background-color:#f0f9ff80}.bg-slate-100{--tw-bg-opacity: 1;background-color:rgb(241 245 249 / var(--tw-bg-opacity, 1))}.bg-slate-200{--tw-bg-opacity: 1;background-color:rgb(226 232 240 / var(--tw-bg-opacity, 1))}.bg-slate-200\\/80{background-color:#e2e8f0cc}.bg-slate-300{--tw-bg-opacity: 1;background-color:rgb(203 213 225 / var(--tw-bg-opacity, 1))}.bg-slate-400\\/80{background-color:#94a3b8cc}.bg-slate-50{--tw-bg-opacity: 1;background-color:rgb(248 250 252 / var(--tw-bg-opacity, 1))}.bg-slate-50\\/70{background-color:#f8fafcb3}.bg-slate-50\\/95{background-color:#f8fafcf2}.bg-slate-800{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.bg-slate-900{--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.bg-slate-900\\/50{background-color:#0f172a80}.bg-slate-900\\/70{background-color:#0f172ab3}.bg-slate-900\\/80{background-color:#0f172acc}.bg-slate-900\\/90{background-color:#0f172ae6}.bg-slate-950{--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.bg-slate-950\\/60{background-color:#02061799}.bg-slate-950\\/90{background-color:#020617e6}.bg-stone-50{--tw-bg-opacity: 1;background-color:rgb(250 250 249 / var(--tw-bg-opacity, 1))}.bg-teal-50{--tw-bg-opacity: 1;background-color:rgb(240 253 250 / var(--tw-bg-opacity, 1))}.bg-teal-50\\/60{background-color:#f0fdfa99}.bg-teal-50\\/80{background-color:#f0fdfacc}.bg-teal-50\\/95{background-color:#f0fdfaf2}.bg-teal-500{--tw-bg-opacity: 1;background-color:rgb(20 184 166 / var(--tw-bg-opacity, 1))}.bg-teal-500\\/15{background-color:#14b8a626}.bg-teal-500\\/20{background-color:#14b8a633}.bg-teal-500\\/25{background-color:#14b8a640}.bg-teal-600{--tw-bg-opacity: 1;background-color:rgb(13 148 136 / var(--tw-bg-opacity, 1))}.bg-teal-700{--tw-bg-opacity: 1;background-color:rgb(15 118 110 / var(--tw-bg-opacity, 1))}.bg-transparent{background-color:transparent}.bg-violet-50{--tw-bg-opacity: 1;background-color:rgb(245 243 255 / var(--tw-bg-opacity, 1))}.bg-white{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.bg-white\\/10{background-color:#ffffff1a}.bg-white\\/90{background-color:#ffffffe6}.bg-white\\/95{background-color:#fffffff2}.bg-gradient-to-br{background-image:linear-gradient(to bottom right,var(--tw-gradient-stops))}.bg-gradient-to-t{background-image:linear-gradient(to top,var(--tw-gradient-stops))}.from-slate-50{--tw-gradient-from: #f8fafc var(--tw-gradient-from-position);--tw-gradient-to: rgb(248 250 252 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.from-slate-900{--tw-gradient-from: #0f172a var(--tw-gradient-from-position);--tw-gradient-to: rgb(15 23 42 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.from-slate-950\\/75{--tw-gradient-from: rgb(2 6 23 / .75) var(--tw-gradient-from-position);--tw-gradient-to: rgb(2 6 23 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.via-slate-50\\/85{--tw-gradient-to: rgb(248 250 252 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), rgb(248 250 252 / .85) var(--tw-gradient-via-position), var(--tw-gradient-to)}.via-slate-900{--tw-gradient-to: rgb(15 23 42 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), #0f172a var(--tw-gradient-via-position), var(--tw-gradient-to)}.via-slate-950\\/25{--tw-gradient-to: rgb(2 6 23 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), rgb(2 6 23 / .25) var(--tw-gradient-via-position), var(--tw-gradient-to)}.to-slate-50\\/60{--tw-gradient-to: rgb(248 250 252 / .6) var(--tw-gradient-to-position)}.to-teal-950{--tw-gradient-to: #042f2e var(--tw-gradient-to-position)}.to-transparent{--tw-gradient-to: transparent var(--tw-gradient-to-position)}.object-contain{-o-object-fit:contain;object-fit:contain}.object-cover{-o-object-fit:cover;object-fit:cover}.p-0{padding:0}.p-0\\.5{padding:.125rem}.p-1{padding:.25rem}.p-1\\.5{padding:.375rem}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-3\\.5{padding:.875rem}.p-4{padding:1rem}.p-5{padding:1.25rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-1\\.5{padding-left:.375rem;padding-right:.375rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-2\\.5{padding-left:.625rem;padding-right:.625rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.px-5{padding-left:1.25rem;padding-right:1.25rem}.px-6{padding-left:1.5rem;padding-right:1.5rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-12{padding-top:3rem;padding-bottom:3rem}.py-14{padding-top:3.5rem;padding-bottom:3.5rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.py-2\\.5{padding-top:.625rem;padding-bottom:.625rem}.py-3{padding-top:.75rem;padding-bottom:.75rem}.py-3\\.5{padding-top:.875rem;padding-bottom:.875rem}.py-4{padding-top:1rem;padding-bottom:1rem}.py-8{padding-top:2rem;padding-bottom:2rem}.pb-1{padding-bottom:.25rem}.pb-12{padding-bottom:3rem}.pb-14{padding-bottom:3.5rem}.pb-2{padding-bottom:.5rem}.pb-3{padding-bottom:.75rem}.pb-4{padding-bottom:1rem}.pl-0\\.5{padding-left:.125rem}.pl-2{padding-left:.5rem}.pl-3{padding-left:.75rem}.pl-4{padding-left:1rem}.pl-5{padding-left:1.25rem}.pr-1\\.5{padding-right:.375rem}.pr-3{padding-right:.75rem}.pt-1{padding-top:.25rem}.pt-2{padding-top:.5rem}.pt-3{padding-top:.75rem}.text-left{text-align:left}.text-center{text-align:center}.text-right{text-align:right}.font-mono{font-family:JetBrains Mono,ui-monospace,SFMono-Regular,Menlo,monospace}.text-2xl{font-size:1.5rem;line-height:2rem}.text-3xl{font-size:1.875rem;line-height:2.25rem}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-\\[9px\\]{font-size:9px}.text-base{font-size:1rem;line-height:1.5rem}.text-lg{font-size:1.125rem;line-height:1.75rem}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xl{font-size:1.25rem;line-height:1.75rem}.text-xs{font-size:.75rem;line-height:1rem}.font-bold{font-weight:700}.font-medium{font-weight:500}.font-semibold{font-weight:600}.uppercase{text-transform:uppercase}.italic{font-style:italic}.leading-\\[1\\.12\\]{line-height:1.12}.leading-loose{line-height:2}.leading-relaxed{line-height:1.625}.leading-snug{line-height:1.375}.leading-tight{line-height:1.25}.tracking-tight{letter-spacing:-.025em}.tracking-wide{letter-spacing:.025em}.tracking-wider{letter-spacing:.05em}.tracking-widest{letter-spacing:.1em}.text-amber-300{--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.text-amber-400{--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.text-amber-500{--tw-text-opacity: 1;color:rgb(245 158 11 / var(--tw-text-opacity, 1))}.text-amber-700{--tw-text-opacity: 1;color:rgb(180 83 9 / var(--tw-text-opacity, 1))}.text-amber-800{--tw-text-opacity: 1;color:rgb(146 64 14 / var(--tw-text-opacity, 1))}.text-amber-900{--tw-text-opacity: 1;color:rgb(120 53 15 / var(--tw-text-opacity, 1))}.text-amber-950{--tw-text-opacity: 1;color:rgb(69 26 3 / var(--tw-text-opacity, 1))}.text-cyan-800{--tw-text-opacity: 1;color:rgb(21 94 117 / var(--tw-text-opacity, 1))}.text-cyan-900{--tw-text-opacity: 1;color:rgb(22 78 99 / var(--tw-text-opacity, 1))}.text-emerald-400{--tw-text-opacity: 1;color:rgb(52 211 153 / var(--tw-text-opacity, 1))}.text-emerald-500{--tw-text-opacity: 1;color:rgb(16 185 129 / var(--tw-text-opacity, 1))}.text-emerald-700{--tw-text-opacity: 1;color:rgb(4 120 87 / var(--tw-text-opacity, 1))}.text-emerald-800{--tw-text-opacity: 1;color:rgb(6 95 70 / var(--tw-text-opacity, 1))}.text-emerald-900{--tw-text-opacity: 1;color:rgb(6 78 59 / var(--tw-text-opacity, 1))}.text-fuchsia-700{--tw-text-opacity: 1;color:rgb(162 28 175 / var(--tw-text-opacity, 1))}.text-fuchsia-800{--tw-text-opacity: 1;color:rgb(134 25 143 / var(--tw-text-opacity, 1))}.text-fuchsia-900{--tw-text-opacity: 1;color:rgb(112 26 117 / var(--tw-text-opacity, 1))}.text-indigo-700{--tw-text-opacity: 1;color:rgb(67 56 202 / var(--tw-text-opacity, 1))}.text-indigo-800{--tw-text-opacity: 1;color:rgb(55 48 163 / var(--tw-text-opacity, 1))}.text-indigo-900{--tw-text-opacity: 1;color:rgb(49 46 129 / var(--tw-text-opacity, 1))}.text-orange-800{--tw-text-opacity: 1;color:rgb(154 52 18 / var(--tw-text-opacity, 1))}.text-rose-600{--tw-text-opacity: 1;color:rgb(225 29 72 / var(--tw-text-opacity, 1))}.text-rose-700{--tw-text-opacity: 1;color:rgb(190 18 60 / var(--tw-text-opacity, 1))}.text-rose-800{--tw-text-opacity: 1;color:rgb(159 18 57 / var(--tw-text-opacity, 1))}.text-rose-900{--tw-text-opacity: 1;color:rgb(136 19 55 / var(--tw-text-opacity, 1))}.text-sky-700{--tw-text-opacity: 1;color:rgb(3 105 161 / var(--tw-text-opacity, 1))}.text-sky-800{--tw-text-opacity: 1;color:rgb(7 89 133 / var(--tw-text-opacity, 1))}.text-sky-900{--tw-text-opacity: 1;color:rgb(12 74 110 / var(--tw-text-opacity, 1))}.text-slate-100{--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.text-slate-200{--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.text-slate-300{--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.text-slate-400{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.text-slate-500{--tw-text-opacity: 1;color:rgb(100 116 139 / var(--tw-text-opacity, 1))}.text-slate-600{--tw-text-opacity: 1;color:rgb(71 85 105 / var(--tw-text-opacity, 1))}.text-slate-700{--tw-text-opacity: 1;color:rgb(51 65 85 / var(--tw-text-opacity, 1))}.text-slate-800{--tw-text-opacity: 1;color:rgb(30 41 59 / var(--tw-text-opacity, 1))}.text-slate-900{--tw-text-opacity: 1;color:rgb(15 23 42 / var(--tw-text-opacity, 1))}.text-slate-950{--tw-text-opacity: 1;color:rgb(2 6 23 / var(--tw-text-opacity, 1))}.text-stone-500{--tw-text-opacity: 1;color:rgb(120 113 108 / var(--tw-text-opacity, 1))}.text-stone-600{--tw-text-opacity: 1;color:rgb(87 83 78 / var(--tw-text-opacity, 1))}.text-stone-700{--tw-text-opacity: 1;color:rgb(68 64 60 / var(--tw-text-opacity, 1))}.text-teal-100{--tw-text-opacity: 1;color:rgb(204 251 241 / var(--tw-text-opacity, 1))}.text-teal-200{--tw-text-opacity: 1;color:rgb(153 246 228 / var(--tw-text-opacity, 1))}.text-teal-300{--tw-text-opacity: 1;color:rgb(94 234 212 / var(--tw-text-opacity, 1))}.text-teal-400{--tw-text-opacity: 1;color:rgb(45 212 191 / var(--tw-text-opacity, 1))}.text-teal-700{--tw-text-opacity: 1;color:rgb(15 118 110 / var(--tw-text-opacity, 1))}.text-teal-800{--tw-text-opacity: 1;color:rgb(17 94 89 / var(--tw-text-opacity, 1))}.text-teal-900{--tw-text-opacity: 1;color:rgb(19 78 74 / var(--tw-text-opacity, 1))}.text-teal-950{--tw-text-opacity: 1;color:rgb(4 47 46 / var(--tw-text-opacity, 1))}.text-violet-800{--tw-text-opacity: 1;color:rgb(91 33 182 / var(--tw-text-opacity, 1))}.text-violet-900{--tw-text-opacity: 1;color:rgb(76 29 149 / var(--tw-text-opacity, 1))}.text-white{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.underline{text-decoration-line:underline}.decoration-amber-500\\/50{text-decoration-color:#f59e0b80}.decoration-teal-600{text-decoration-color:#0d9488}.decoration-teal-600\\/50{text-decoration-color:#0d948880}.decoration-dotted{text-decoration-style:dotted}.underline-offset-2{text-underline-offset:2px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.accent-fuchsia-700{accent-color:#a21caf}.accent-teal-700{accent-color:#0f766e}.opacity-0{opacity:0}.opacity-20{opacity:.2}.opacity-50{opacity:.5}.opacity-75{opacity:.75}.opacity-90{opacity:.9}.opacity-\\[0\\.35\\]{opacity:.35}.shadow{--tw-shadow: 0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1);--tw-shadow-colored: 0 1px 3px 0 var(--tw-shadow-color), 0 1px 2px -1px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow: 0 25px 50px -12px rgb(0 0 0 / .25);--tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-\\[0_0_8px_rgba\\(0\\,0\\,0\\,0\\.6\\)\\]{--tw-shadow: 0 0 8px rgba(0,0,0,.6);--tw-shadow-colored: 0 0 8px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-lg{--tw-shadow: 0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1);--tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-md{--tw-shadow: 0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1);--tw-shadow-colored: 0 4px 6px -1px var(--tw-shadow-color), 0 2px 4px -2px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow: 0 1px 2px 0 rgb(0 0 0 / .05);--tw-shadow-colored: 0 1px 2px 0 var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.shadow-xl{--tw-shadow: 0 20px 25px -5px rgb(0 0 0 / .1), 0 8px 10px -6px rgb(0 0 0 / .1);--tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow, 0 0 #0000),var(--tw-ring-shadow, 0 0 #0000),var(--tw-shadow)}.ring-1{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-2{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.ring-teal-700\\/20{--tw-ring-color: rgb(15 118 110 / .2)}.ring-teal-700\\/25{--tw-ring-color: rgb(15 118 110 / .25)}.ring-white\\/40{--tw-ring-color: rgb(255 255 255 / .4)}.blur{--tw-blur: blur(8px);filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.contrast-125{--tw-contrast: contrast(1.25);filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.backdrop-blur-md{--tw-backdrop-blur: blur(12px);-webkit-backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.backdrop-blur-sm{--tw-backdrop-blur: blur(4px);-webkit-backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.backdrop-filter{-webkit-backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);backdrop-filter:var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia)}.transition{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-colors{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-opacity{transition-property:opacity;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-300{transition-duration:.3s}:host{display:block;width:100%;height:100%;font-family:Inter,ui-sans-serif,system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;color-scheme:light dark;overscroll-behavior:contain}.story-scroll{overscroll-behavior:contain}.story-scroll::-webkit-scrollbar{width:5px;height:5px}.story-scroll::-webkit-scrollbar-track{background:transparent}.story-scroll::-webkit-scrollbar-thumb{background:#a8a29e59;border-radius:9999px}.story-scroll::-webkit-scrollbar-thumb:hover{background:#d9770699}.story-scale-115 .text-xs{font-size:.8625rem!important;line-height:1.35!important}.story-scale-115 .text-sm{font-size:1.00625rem!important;line-height:1.55!important}.story-scale-115 .text-base{font-size:1.15rem!important;line-height:1.6!important}.story-scale-115 .text-lg{font-size:1.29375rem!important;line-height:1.45!important}.story-scale-115 .text-xl{font-size:1.4375rem!important}.story-scale-115 .text-2xl{font-size:1.725rem!important}.story-scale-130 .text-xs{font-size:.975rem!important;line-height:1.4!important}.story-scale-130 .text-sm{font-size:1.1375rem!important;line-height:1.6!important}.story-scale-130 .text-base{font-size:1.3rem!important;line-height:1.65!important}.story-scale-130 .text-lg{font-size:1.4625rem!important;line-height:1.5!important}.story-scale-130 .text-xl{font-size:1.625rem!important}.story-scale-130 .text-2xl{font-size:1.95rem!important}.story-accent-indigo{--sv-accent: #3730a3;--sv-accent-hover: #312e81;--sv-accent-ink: #312e81;--sv-accent-soft: #eef2ff}.story-accent-amber{--sv-accent: #b45309;--sv-accent-hover: #92400e;--sv-accent-ink: #92400e;--sv-accent-soft: #fffbeb}.story-accent-emerald{--sv-accent: #047857;--sv-accent-hover: #065f46;--sv-accent-ink: #065f46;--sv-accent-soft: #ecfdf5}.story-accent-rose{--sv-accent: #be123c;--sv-accent-hover: #9f1239;--sv-accent-ink: #9f1239;--sv-accent-soft: #fff1f2}.story-font-inter{font-family:var(--sv-font-body, "Inter", ui-sans-serif, system-ui, -apple-system, sans-serif)}.story-font-editorial{font-family:var(--sv-font-body, "Plus Jakarta Sans", "Avenir Next", ui-sans-serif, system-ui, sans-serif)}.story-font-humanist{font-family:var(--sv-font-body, "Source Sans 3", "Gill Sans", "Trebuchet MS", ui-sans-serif, sans-serif)}.story-font-geometric{font-family:var(--sv-font-body, "DM Sans", "Avenir", "Century Gothic", ui-sans-serif, sans-serif)}.story-font-accessible{font-family:var(--sv-font-body, "Atkinson Hyperlegible", "Verdana", ui-sans-serif, system-ui, sans-serif);letter-spacing:.01em}.story-root{background-color:var(--sv-bg, #f8fafc);color:var(--sv-text, #0f172a);border-color:var(--sv-border, #e2e8f0);border-radius:var(--sv-radius, .5rem)}.story-root h1,.story-root h2,.story-root h3{font-family:var(--sv-font-heading, inherit)}.story-root .font-mono,.story-root code{font-family:var(--sv-font-mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace)}.story-root [part~=toolbar],.story-root [part~=timeline],.story-root [part~=audio-guide],.story-root [part~=card]{background-color:var(--sv-surface, #ffffff);border-color:var(--sv-border, #cbd5e1)}.story-root [part~=card]{border-radius:var(--sv-radius, .5rem)}.story-root .bg-teal-700,.story-root .bg-teal-600{background-color:var(--sv-accent, #0f766e);color:var(--sv-accent-contrast, #ffffff)}.story-root .hover\\:bg-teal-800:hover,.story-root .hover\\:bg-teal-500:hover{background-color:var(--sv-accent-hover, var(--sv-accent, #115e59))}.story-root .text-teal-700,.story-root .text-teal-800,.story-root .text-teal-900{color:var(--sv-accent-ink, var(--sv-accent, #115e59))}.story-root .border-teal-700,.story-root .border-teal-600,.story-root .border-l-teal-700{border-color:var(--sv-accent, #0f766e)}.story-root .bg-teal-50{background-color:var(--sv-accent-soft, #f0fdfa)}.story-root .text-slate-500,.story-root .text-slate-600{color:var(--sv-text-muted, #475569)}.hover\\:border-slate-400:hover{--tw-border-opacity: 1;border-color:rgb(148 163 184 / var(--tw-border-opacity, 1))}.hover\\:border-teal-300:hover{--tw-border-opacity: 1;border-color:rgb(94 234 212 / var(--tw-border-opacity, 1))}.hover\\:border-teal-600:hover{--tw-border-opacity: 1;border-color:rgb(13 148 136 / var(--tw-border-opacity, 1))}.hover\\:border-teal-700:hover{--tw-border-opacity: 1;border-color:rgb(15 118 110 / var(--tw-border-opacity, 1))}.hover\\:border-l-slate-500:hover{--tw-border-opacity: 1;border-left-color:rgb(100 116 139 / var(--tw-border-opacity, 1))}.hover\\:bg-amber-100:hover{--tw-bg-opacity: 1;background-color:rgb(254 243 199 / var(--tw-bg-opacity, 1))}.hover\\:bg-amber-400:hover{--tw-bg-opacity: 1;background-color:rgb(251 191 36 / var(--tw-bg-opacity, 1))}.hover\\:bg-amber-500:hover{--tw-bg-opacity: 1;background-color:rgb(245 158 11 / var(--tw-bg-opacity, 1))}.hover\\:bg-amber-500\\/15:hover{background-color:#f59e0b26}.hover\\:bg-emerald-700:hover{--tw-bg-opacity: 1;background-color:rgb(4 120 87 / var(--tw-bg-opacity, 1))}.hover\\:bg-indigo-100\\/70:hover{background-color:#e0e7ffb3}.hover\\:bg-slate-100:hover{--tw-bg-opacity: 1;background-color:rgb(241 245 249 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-200:hover{--tw-bg-opacity: 1;background-color:rgb(226 232 240 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-50:hover{--tw-bg-opacity: 1;background-color:rgb(248 250 252 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-700:hover{--tw-bg-opacity: 1;background-color:rgb(51 65 85 / var(--tw-bg-opacity, 1))}.hover\\:bg-slate-800:hover{--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.hover\\:bg-stone-200:hover{--tw-bg-opacity: 1;background-color:rgb(231 229 228 / var(--tw-bg-opacity, 1))}.hover\\:bg-teal-100:hover{--tw-bg-opacity: 1;background-color:rgb(204 251 241 / var(--tw-bg-opacity, 1))}.hover\\:bg-teal-400:hover{--tw-bg-opacity: 1;background-color:rgb(45 212 191 / var(--tw-bg-opacity, 1))}.hover\\:bg-teal-50:hover{--tw-bg-opacity: 1;background-color:rgb(240 253 250 / var(--tw-bg-opacity, 1))}.hover\\:bg-teal-50\\/40:hover{background-color:#f0fdfa66}.hover\\:bg-teal-500:hover{--tw-bg-opacity: 1;background-color:rgb(20 184 166 / var(--tw-bg-opacity, 1))}.hover\\:bg-teal-500\\/15:hover{background-color:#14b8a626}.hover\\:bg-teal-700:hover{--tw-bg-opacity: 1;background-color:rgb(15 118 110 / var(--tw-bg-opacity, 1))}.hover\\:bg-teal-800:hover{--tw-bg-opacity: 1;background-color:rgb(17 94 89 / var(--tw-bg-opacity, 1))}.hover\\:bg-white:hover{--tw-bg-opacity: 1;background-color:rgb(255 255 255 / var(--tw-bg-opacity, 1))}.hover\\:bg-white\\/20:hover{background-color:#fff3}.hover\\:text-amber-600:hover{--tw-text-opacity: 1;color:rgb(217 119 6 / var(--tw-text-opacity, 1))}.hover\\:text-rose-500:hover{--tw-text-opacity: 1;color:rgb(244 63 94 / var(--tw-text-opacity, 1))}.hover\\:text-rose-600:hover{--tw-text-opacity: 1;color:rgb(225 29 72 / var(--tw-text-opacity, 1))}.hover\\:text-rose-700:hover{--tw-text-opacity: 1;color:rgb(190 18 60 / var(--tw-text-opacity, 1))}.hover\\:text-slate-950:hover{--tw-text-opacity: 1;color:rgb(2 6 23 / var(--tw-text-opacity, 1))}.hover\\:text-teal-800:hover{--tw-text-opacity: 1;color:rgb(17 94 89 / var(--tw-text-opacity, 1))}.hover\\:text-teal-900:hover{--tw-text-opacity: 1;color:rgb(19 78 74 / var(--tw-text-opacity, 1))}.hover\\:text-teal-950:hover{--tw-text-opacity: 1;color:rgb(4 47 46 / var(--tw-text-opacity, 1))}.hover\\:text-white:hover{--tw-text-opacity: 1;color:rgb(255 255 255 / var(--tw-text-opacity, 1))}.hover\\:underline:hover{text-decoration-line:underline}.focus\\:outline-none:focus{outline:2px solid transparent;outline-offset:2px}.focus\\:ring-2:focus{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus\\:ring-amber-400:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(251 191 36 / var(--tw-ring-opacity, 1))}.focus\\:ring-amber-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(245 158 11 / var(--tw-ring-opacity, 1))}.focus\\:ring-teal-500:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(20 184 166 / var(--tw-ring-opacity, 1))}.focus\\:ring-teal-600:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(13 148 136 / var(--tw-ring-opacity, 1))}.focus\\:ring-teal-700:focus{--tw-ring-opacity: 1;--tw-ring-color: rgb(15 118 110 / var(--tw-ring-opacity, 1))}.focus-visible\\:outline-none:focus-visible{outline:2px solid transparent;outline-offset:2px}.focus-visible\\:ring-2:focus-visible{--tw-ring-offset-shadow: var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow: var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow, 0 0 #0000)}.focus-visible\\:ring-inset:focus-visible{--tw-ring-inset: inset}.focus-visible\\:ring-teal-300:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: rgb(94 234 212 / var(--tw-ring-opacity, 1))}.focus-visible\\:ring-teal-400:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: rgb(45 212 191 / var(--tw-ring-opacity, 1))}.focus-visible\\:ring-teal-600:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: rgb(13 148 136 / var(--tw-ring-opacity, 1))}.focus-visible\\:ring-teal-700:focus-visible{--tw-ring-opacity: 1;--tw-ring-color: rgb(15 118 110 / var(--tw-ring-opacity, 1))}.focus-visible\\:ring-offset-1:focus-visible{--tw-ring-offset-width: 1px}.active\\:cursor-grabbing:active{cursor:grabbing}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:bg-slate-200:disabled{--tw-bg-opacity: 1;background-color:rgb(226 232 240 / var(--tw-bg-opacity, 1))}.disabled\\:text-slate-400:disabled{--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.disabled\\:opacity-30:disabled{opacity:.3}.disabled\\:opacity-40:disabled{opacity:.4}.disabled\\:opacity-50:disabled{opacity:.5}.group:hover .group-hover\\:bg-teal-700{--tw-bg-opacity: 1;background-color:rgb(15 118 110 / var(--tw-bg-opacity, 1))}.group:hover .group-hover\\:text-teal-800{--tw-text-opacity: 1;color:rgb(17 94 89 / var(--tw-text-opacity, 1))}.dark\\:divide-slate-800:is(.dark *)>:not([hidden])~:not([hidden]){--tw-divide-opacity: 1;border-color:rgb(30 41 59 / var(--tw-divide-opacity, 1))}.dark\\:border-neutral-700:is(.dark *){--tw-border-opacity: 1;border-color:rgb(64 64 64 / var(--tw-border-opacity, 1))}.dark\\:border-neutral-800:is(.dark *){--tw-border-opacity: 1;border-color:rgb(38 38 38 / var(--tw-border-opacity, 1))}.dark\\:border-rose-800:is(.dark *){--tw-border-opacity: 1;border-color:rgb(159 18 57 / var(--tw-border-opacity, 1))}.dark\\:border-slate-700:is(.dark *){--tw-border-opacity: 1;border-color:rgb(51 65 85 / var(--tw-border-opacity, 1))}.dark\\:border-slate-800:is(.dark *){--tw-border-opacity: 1;border-color:rgb(30 41 59 / var(--tw-border-opacity, 1))}.dark\\:bg-\\[\\#111113\\]\\/85:is(.dark *){background-color:#111113d9}.dark\\:bg-\\[\\#111113\\]\\/95:is(.dark *){background-color:#111113f2}.dark\\:bg-amber-900\\/40:is(.dark *){background-color:#78350f66}.dark\\:bg-neutral-950:is(.dark *){--tw-bg-opacity: 1;background-color:rgb(10 10 10 / var(--tw-bg-opacity, 1))}.dark\\:bg-rose-950\\/40:is(.dark *){background-color:#4c051966}.dark\\:bg-slate-800:is(.dark *){--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}.dark\\:bg-slate-900:is(.dark *){--tw-bg-opacity: 1;background-color:rgb(15 23 42 / var(--tw-bg-opacity, 1))}.dark\\:bg-slate-950:is(.dark *){--tw-bg-opacity: 1;background-color:rgb(2 6 23 / var(--tw-bg-opacity, 1))}.dark\\:text-amber-300:is(.dark *){--tw-text-opacity: 1;color:rgb(252 211 77 / var(--tw-text-opacity, 1))}.dark\\:text-amber-400:is(.dark *){--tw-text-opacity: 1;color:rgb(251 191 36 / var(--tw-text-opacity, 1))}.dark\\:text-rose-200:is(.dark *){--tw-text-opacity: 1;color:rgb(254 205 211 / var(--tw-text-opacity, 1))}.dark\\:text-slate-100:is(.dark *){--tw-text-opacity: 1;color:rgb(241 245 249 / var(--tw-text-opacity, 1))}.dark\\:text-slate-200:is(.dark *){--tw-text-opacity: 1;color:rgb(226 232 240 / var(--tw-text-opacity, 1))}.dark\\:text-slate-300:is(.dark *){--tw-text-opacity: 1;color:rgb(203 213 225 / var(--tw-text-opacity, 1))}.dark\\:text-slate-400:is(.dark *){--tw-text-opacity: 1;color:rgb(148 163 184 / var(--tw-text-opacity, 1))}.dark\\:text-stone-200:is(.dark *){--tw-text-opacity: 1;color:rgb(231 229 228 / var(--tw-text-opacity, 1))}.dark\\:text-stone-400:is(.dark *){--tw-text-opacity: 1;color:rgb(168 162 158 / var(--tw-text-opacity, 1))}.dark\\:hover\\:bg-neutral-800:hover:is(.dark *){--tw-bg-opacity: 1;background-color:rgb(38 38 38 / var(--tw-bg-opacity, 1))}.dark\\:hover\\:bg-slate-800:hover:is(.dark *){--tw-bg-opacity: 1;background-color:rgb(30 41 59 / var(--tw-bg-opacity, 1))}@media(min-width:640px){.sm\\:bottom-6{bottom:1.5rem}.sm\\:left-6{left:1.5rem}.sm\\:right-6{right:1.5rem}.sm\\:top-6{top:1.5rem}.sm\\:col-span-1{grid-column:span 1 / span 1}.sm\\:col-span-2{grid-column:span 2 / span 2}.sm\\:col-span-3{grid-column:span 3 / span 3}.sm\\:col-span-4{grid-column:span 4 / span 4}.sm\\:col-span-5{grid-column:span 5 / span 5}.sm\\:col-span-8{grid-column:span 8 / span 8}.sm\\:inline{display:inline}.sm\\:inline-flex{display:inline-flex}.sm\\:w-auto{width:auto}.sm\\:max-w-\\[240px\\]{max-width:240px}.sm\\:max-w-sm{max-width:24rem}.sm\\:grid-cols-12{grid-template-columns:repeat(12,minmax(0,1fr))}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:gap-1\\.5{gap:.375rem}.sm\\:gap-3{gap:.75rem}.sm\\:p-10{padding:2.5rem}.sm\\:p-2{padding:.5rem}.sm\\:p-4{padding:1rem}.sm\\:p-5{padding:1.25rem}.sm\\:p-6{padding:1.5rem}.sm\\:p-8{padding:2rem}.sm\\:px-2{padding-left:.5rem;padding-right:.5rem}.sm\\:px-4{padding-left:1rem;padding-right:1rem}.sm\\:px-6{padding-left:1.5rem;padding-right:1.5rem}.sm\\:py-20{padding-top:5rem;padding-bottom:5rem}.sm\\:text-2xl{font-size:1.5rem;line-height:2rem}.sm\\:text-3xl{font-size:1.875rem;line-height:2.25rem}.sm\\:text-5xl{font-size:3rem;line-height:1}.sm\\:text-base{font-size:1rem;line-height:1.5rem}.sm\\:text-lg{font-size:1.125rem;line-height:1.75rem}.sm\\:text-sm{font-size:.875rem;line-height:1.25rem}}@media(min-width:768px){.md\\:inline{display:inline}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(min-width:1024px){.lg\\:absolute{position:absolute}.lg\\:sticky{position:sticky}.lg\\:inset-y-0{top:0;bottom:0}.lg\\:bottom-4{bottom:1rem}.lg\\:left-0{left:0}.lg\\:left-4{left:1rem}.lg\\:right-auto{right:auto}.lg\\:top-20{top:5rem}.lg\\:order-1{order:1}.lg\\:order-2{order:2}.lg\\:col-span-12{grid-column:span 12 / span 12}.lg\\:col-span-3{grid-column:span 3 / span 3}.lg\\:col-span-4{grid-column:span 4 / span 4}.lg\\:col-span-5{grid-column:span 5 / span 5}.lg\\:col-span-7{grid-column:span 7 / span 7}.lg\\:col-span-8{grid-column:span 8 / span 8}.lg\\:col-span-9{grid-column:span 9 / span 9}.lg\\:block{display:block}.lg\\:inline{display:inline}.lg\\:flex{display:flex}.lg\\:inline-flex{display:inline-flex}.lg\\:h-\\[52\\%\\]{height:52%}.lg\\:h-full{height:100%}.lg\\:w-\\[390px\\]{width:390px}.lg\\:w-\\[440px\\]{width:440px}.lg\\:w-full{width:100%}.lg\\:grid-cols-12{grid-template-columns:repeat(12,minmax(0,1fr))}.lg\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.lg\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.lg\\:flex-row{flex-direction:row}.lg\\:items-center{align-items:center}.lg\\:space-y-\\[26vh\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(26vh * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(26vh * var(--tw-space-y-reverse))}.lg\\:space-y-\\[28vh\\]>:not([hidden])~:not([hidden]){--tw-space-y-reverse: 0;margin-top:calc(28vh * calc(1 - var(--tw-space-y-reverse)));margin-bottom:calc(28vh * var(--tw-space-y-reverse))}.lg\\:rounded-lg{border-radius:.5rem}.lg\\:border-2{border-width:2px}.lg\\:border-l{border-left-width:1px}.lg\\:border-r{border-right-width:1px}.lg\\:border-t-0{border-top-width:0px}.lg\\:bg-transparent{background-color:transparent}.lg\\:bg-gradient-to-r{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.lg\\:from-slate-900\\/20{--tw-gradient-from: rgb(15 23 42 / .2) var(--tw-gradient-from-position);--tw-gradient-to: rgb(15 23 42 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to)}.lg\\:via-slate-900\\/10{--tw-gradient-to: rgb(15 23 42 / 0) var(--tw-gradient-to-position);--tw-gradient-stops: var(--tw-gradient-from), rgb(15 23 42 / .1) var(--tw-gradient-via-position), var(--tw-gradient-to)}.lg\\:to-transparent{--tw-gradient-to: transparent var(--tw-gradient-to-position)}.lg\\:py-10{padding-top:2.5rem;padding-bottom:2.5rem}.lg\\:py-8{padding-top:2rem;padding-bottom:2rem}.lg\\:pb-\\[36vh\\]{padding-bottom:36vh}.lg\\:pl-\\[440px\\]{padding-left:440px}}@media(min-width:1280px){.xl\\:flex{display:flex}.xl\\:w-\\[430px\\]{width:430px}.xl\\:w-\\[480px\\]{width:480px}.xl\\:pl-\\[480px\\]{padding-left:480px}}';
let Ee = null;
function wa(e) {
  if (typeof CSSStyleSheet < "u" && "adoptedStyleSheets" in e && typeof e.adoptedStyleSheets < "u")
    Ee || (Ee = new CSSStyleSheet(), Ee.replaceSync(mt)), e.adoptedStyleSheets = [Ee];
  else {
    const t = document.createElement("style");
    t.textContent = mt, e.appendChild(t);
  }
}
class Ke extends HTMLElement {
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
    this._mountPoint || (wa(this._shadow), this._mountPoint = document.createElement("div"), this._mountPoint.style.width = "100%", this._mountPoint.style.height = "100%", this._mountPoint.style.display = "block", this._shadow.appendChild(this._mountPoint)), this._syncFromAttributes(), this._root || (this._root = bt(this._mountPoint)), this._render();
  }
  disconnectedCallback() {
    queueMicrotask(() => {
      !this.isConnected && this._root && (this._root.unmount(), this._root = null);
    });
  }
  attributeChangedCallback(t, o, s) {
    o !== s && (this._syncAttrToProp(t, s), this._render());
  }
  _syncFromAttributes() {
    for (const t of Ke.observedAttributes)
      this.hasAttribute(t) && this._syncAttrToProp(t, this.getAttribute(t));
  }
  _syncAttrToProp(t, o) {
    switch (t) {
      case "src":
        this._props.src = o || "";
        break;
      case "theme":
        this._props.theme = o || "auto";
        break;
      case "layout":
        this._props.layout = o || "split-left";
        break;
      case "mode":
        this._props.mode = o || "guided";
        break;
      case "initial-beat":
        this._props.initialBeat = o || "";
        break;
      case "enable-authoring":
        this._props.enableAuthoring = o === "true" || o === "";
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
    const o = { ...this._props.themeVars || {} };
    for (const [s, l] of Object.entries(t))
      l == null || l === "" ? delete o[s] : o[s] = String(l);
    this._props.themeVars = Object.keys(o).length > 0 ? o : null, this._render();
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
  _emit(t, o) {
    this.dispatchEvent(
      new CustomEvent(t, {
        detail: o,
        bubbles: !0,
        composed: !0
      })
    );
  }
  _render() {
    this._root && this._root.render(
      Z.createElement(fa, {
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
function ya(e = "micropasts-story-viewer") {
  typeof customElements < "u" && !customElements.get(e) && customElements.define(e, Ke);
}
ya();
export {
  ga as AudioGuideBar,
  ma as BeatAuthorDrawer,
  ba as CitationModal,
  _r as DEMO_STORY,
  Nt as LAYOUT_MODES,
  Ke as MicroPastsStoryViewerElement,
  _a as ModeBanner,
  Ae as NarrativeRail,
  Aa as STORY_MODES,
  ua as StageHost,
  fa as StoryViewer,
  At as THEME_MODES,
  Ea as THEME_VAR_KEYS,
  Ia as ThemeToggle,
  ha as TimelineStrip,
  Ir as Toolbar,
  Na as VIEWER_TYPES,
  Or as chronoAdapter,
  ra as compareAdapter,
  Yr as dicomAdapter,
  Se as flattenBeats,
  Pt as getAdapter,
  Ca as getLangText,
  qr as glbAdapter,
  Ta as hasAdapter,
  Rr as iiifAdapter,
  oa as imageAdapter,
  Vr as linkedArtAdapter,
  Pa as listAdapters,
  E as localize,
  ea as narrativeAdapter,
  it as normalizeStoryManifest,
  Fe as normalizeThemeVars,
  ie as normalizeViewState,
  Ur as provenanceAdapter,
  te as registerAdapter,
  Ma as registerPackageLoader,
  ya as registerStoryViewer,
  Jr as rtiAdapter,
  Sa as setLangText,
  na as splatAdapter,
  se as tryLoadPackage,
  sa as useAudioCue,
  Pr as useScrollSync,
  Tr as useStoryEngine,
  Sr as validateStoryManifest
};
//# sourceMappingURL=story-viewer.js.map
