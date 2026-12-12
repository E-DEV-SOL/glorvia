(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/node_modules/framer-motion/dist/es/render/dom/viewport/index.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "inView",
    ()=>inView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$resolve$2d$elements$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/motion-dom/dist/es/utils/resolve-elements.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$scope$2f$active$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/motion-dom/dist/es/scope/active.mjs [app-client] (ecmascript)");
;
const thresholds = {
    some: 0,
    all: 1
};
function inView(elementOrSelector, onStart, { root, margin: rootMargin, amount = "some" } = {}) {
    const elements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$utils$2f$resolve$2d$elements$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resolveElements"])(elementOrSelector);
    onStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$scope$2f$active$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["bindToScope"])(onStart);
    const activeIntersections = new WeakMap();
    const onIntersectionChange = (entries)=>{
        entries.forEach((entry)=>{
            const onEnd = activeIntersections.get(entry.target);
            /**
             * If there's no change to the intersection, we don't need to
             * do anything here.
             */ if (entry.isIntersecting === Boolean(onEnd)) return;
            if (entry.isIntersecting) {
                const newOnEnd = onStart(entry.target, entry);
                if (typeof newOnEnd === "function") {
                    activeIntersections.set(entry.target, newOnEnd);
                } else {
                    observer.unobserve(entry.target);
                }
            } else if (typeof onEnd === "function") {
                onEnd(entry);
                activeIntersections.delete(entry.target);
            }
        });
    };
    const observer = new IntersectionObserver(onIntersectionChange, {
        root,
        rootMargin,
        threshold: typeof amount === "number" ? amount : thresholds[amount]
    });
    elements.forEach((element)=>observer.observe(element));
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2d$dom$2f$dist$2f$es$2f$scope$2f$active$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addToScope"])(()=>observer.disconnect());
}
;
}),
"[project]/node_modules/framer-motion/dist/es/utils/use-in-view.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useInView",
    ()=>useInView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$dom$2f$viewport$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/dom/viewport/index.mjs [app-client] (ecmascript)");
"use client";
;
;
function useInView(ref, { root, margin, amount, once = false, initial = false } = {}) {
    const [isInView, setInView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initial);
    /**
     * Holds the element the observer was last set up with. Replacing the
     * object (rather than using a ref) re-runs the observer effect.
     */ const [observed, observe] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useInView.useEffect": ()=>{
            const element = observed.current = ref.current;
            if (!element || once && isInView) return;
            const onEnter = {
                "useInView.useEffect.onEnter": ()=>{
                    setInView(true);
                    return once ? undefined : ({
                        "useInView.useEffect.onEnter": ()=>setInView(false)
                    })["useInView.useEffect.onEnter"];
                }
            }["useInView.useEffect.onEnter"];
            const options = {
                root: root && root.current || undefined,
                margin,
                amount
            };
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$dom$2f$viewport$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inView"])(element, onEnter, options);
        }
    }["useInView.useEffect"], [
        root,
        ref,
        margin,
        once,
        amount,
        observed
    ]);
    /**
     * The ref object never changes, so if the element is attached, swapped
     * or removed after mount (e.g. conditional rendering) the effect above
     * won't re-run by itself. Check after every commit and re-observe,
     * resetting to false as the new element (if any) hasn't been seen yet.
     */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useInView.useEffect": ()=>{
            if (ref.current !== observed.current) {
                once || setInView(false);
                observe({});
            }
        }
    }["useInView.useEffect"]);
    return isInView;
}
;
}),
"[project]/src/components/motion/text-reveal.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TextReveal",
    ()=>TextReveal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
// beui.dev/components/motion/text-animation/reveal
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$use$2d$in$2d$view$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/use-in-view.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/ease.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
// Slower and heavier than the UI springs on purpose: a headline reveal should
// drift in over a beat, not snap like a control. `spring` overrides it.
const DEFAULT_SPRING = {
    stiffness: 140,
    damping: 26,
    mass: 1.2
};
/**
 * One tokenizer for both modes: a line becomes the words it is made of, each
 * carrying the whitespace that follows it. Word mode animates a group at a
 * time, char mode the characters inside one - so the two can't drift apart on
 * what counts as a word or where a space belongs. Runs of whitespace and tabs
 * survive as their own group rather than collapsing.
 */ function toWordGroups(line) {
    const chunks = line.match(/\S+\s*|\s+/g) ?? [];
    return chunks.map((chunk)=>{
        const text = chunk.replace(/\s+$/, "");
        return {
            text,
            trailing: chunk.slice(text.length)
        };
    });
}
function TextReveal({ text, as: Comp = "span", className, split = "word", stagger = 0.09, delay = 0, blur = 12, yOffset = "40%", spring, once = true, whileInView = false, children }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const inView = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$use$2d$in$2d$view$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"])(ref, {
        once,
        amount: 0.4
    });
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const shouldAnimate = whileInView ? inView : true;
    const lines = Array.isArray(text) ? text : [
        text
    ];
    const s = {
        ...DEFAULT_SPRING,
        ...spring
    };
    let unitIndex = 0;
    const lineCounts = new Map();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("block", className),
        children: [
            lines.map((line)=>{
                const lineCount = lineCounts.get(line) ?? 0;
                lineCounts.set(line, lineCount + 1);
                const lineKey = `${line}-${lineCount}`;
                const unitCounts = new Map();
                const renderUnit = (unit)=>{
                    const d = delay + unitIndex * stagger;
                    unitIndex += 1;
                    const unitCount = unitCounts.get(unit) ?? 0;
                    unitCounts.set(unit, unitCount + 1);
                    const unitKey = `${unit}-${unitCount}`;
                    const initial = reduce ? {
                        opacity: 0
                    } : {
                        y: yOffset,
                        opacity: 0,
                        filter: `blur(${blur}px)`
                    };
                    const animate = shouldAnimate ? reduce ? {
                        opacity: 1
                    } : {
                        y: 0,
                        opacity: 1,
                        filter: "blur(0px)"
                    } : initial;
                    const transition = reduce ? {
                        opacity: {
                            duration: 0.25,
                            ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE_OUT"],
                            delay: d * 0.3
                        }
                    } : {
                        y: {
                            type: "spring",
                            ...s,
                            delay: d
                        },
                        opacity: {
                            duration: 0.7,
                            ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE_OUT"],
                            delay: d
                        },
                        filter: {
                            duration: 0.9,
                            ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE_OUT"],
                            delay: d
                        }
                    };
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].span, {
                        initial: initial,
                        animate: animate,
                        transition: transition,
                        // `whitespace-pre` is load-bearing: a unit's trailing space is
                        // inside an inline-block and would otherwise collapse to zero
                        // width, running every word together.
                        className: "inline-block whitespace-pre will-change-transform",
                        children: unit
                    }, unitKey, false, {
                        fileName: "[project]/src/components/motion/text-reveal.tsx",
                        lineNumber: 113,
                        columnNumber: 13
                    }, this);
                };
                const groups = toWordGroups(line);
                const groupCounts = new Map();
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "block",
                    children: groups.map((group)=>{
                        const whole = group.text + group.trailing;
                        // Characters animate one at a time, but each word (plus the
                        // space that follows it) sits in its own inline-block so a long
                        // line wraps between words instead of mid-word.
                        if (split !== "char") return renderUnit(whole);
                        const groupCount = groupCounts.get(whole) ?? 0;
                        groupCounts.set(whole, groupCount + 1);
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "inline-block whitespace-pre",
                            children: Array.from(whole).map((char)=>renderUnit(char))
                        }, `${whole}-${groupCount}`, false, {
                            fileName: "[project]/src/components/motion/text-reveal.tsx",
                            lineNumber: 143,
                            columnNumber: 17
                        }, this);
                    })
                }, lineKey, false, {
                    fileName: "[project]/src/components/motion/text-reveal.tsx",
                    lineNumber: 132,
                    columnNumber: 11
                }, this);
            }),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/motion/text-reveal.tsx",
        lineNumber: 84,
        columnNumber: 5
    }, this);
}
_s(TextReveal, "WNhwUQSqXajiRjsqEuMzu0VWAgs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$use$2d$in$2d$view$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c = TextReveal;
var _c;
__turbopack_context__.k.register(_c, "TextReveal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/ease.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EASE_DRAWER",
    ()=>EASE_DRAWER,
    "EASE_IN",
    ()=>EASE_IN,
    "EASE_IN_OUT",
    ()=>EASE_IN_OUT,
    "EASE_OUT",
    ()=>EASE_OUT,
    "EASE_OUT_CSS",
    ()=>EASE_OUT_CSS,
    "SPRING_GLIDE",
    ()=>SPRING_GLIDE,
    "SPRING_LAYOUT",
    ()=>SPRING_LAYOUT,
    "SPRING_MORPH",
    ()=>SPRING_MORPH,
    "SPRING_MOUSE",
    ()=>SPRING_MOUSE,
    "SPRING_PANEL",
    ()=>SPRING_PANEL,
    "SPRING_PRESS",
    ()=>SPRING_PRESS,
    "SPRING_SWAP",
    ()=>SPRING_SWAP
]);
const EASE_OUT = [
    0.16,
    1,
    0.3,
    1
];
const EASE_IN = [
    0.55,
    0,
    1,
    0.45
];
const EASE_IN_OUT = [
    0.77,
    0,
    0.175,
    1
];
const EASE_DRAWER = [
    0.32,
    0.72,
    0,
    1
];
const EASE_OUT_CSS = "cubic-bezier(0.16, 1, 0.3, 1)";
const SPRING_PRESS = {
    type: "spring",
    stiffness: 500,
    damping: 30,
    mass: 0.6
};
const SPRING_SWAP = {
    type: "spring",
    stiffness: 460,
    damping: 30,
    mass: 0.55
};
const SPRING_PANEL = {
    type: "spring",
    stiffness: 420,
    damping: 40,
    mass: 0.5
};
const SPRING_LAYOUT = {
    type: "spring",
    stiffness: 360,
    damping: 32,
    mass: 0.6
};
const SPRING_MOUSE = {
    stiffness: 200,
    damping: 15,
    mass: 0.3
};
const SPRING_GLIDE = {
    stiffness: 700,
    damping: 50,
    mass: 0.5
};
const SPRING_MORPH = {
    type: "spring",
    duration: 0.5,
    bounce: 0.22
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_1ki4ug9466w2g._.js.map