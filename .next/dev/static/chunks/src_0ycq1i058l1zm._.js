(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/layout/AppPageTransition.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AppPageTransition",
    ()=>AppPageTransition
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$app$2d$navigation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/app-navigation.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function AppPageTransition() {
    _s();
    const [transitioning, setTransitioning] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"](false);
    const prefersReducedMotion = !!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const timersRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"]([]);
    const clearTimers = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "AppPageTransition.useCallback[clearTimers]": ()=>{
            timersRef.current.forEach({
                "AppPageTransition.useCallback[clearTimers]": (timer)=>window.clearTimeout(timer)
            }["AppPageTransition.useCallback[clearTimers]"]);
            timersRef.current = [];
        }
    }["AppPageTransition.useCallback[clearTimers]"], []);
    const performSwitch = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "AppPageTransition.useCallback[performSwitch]": (targetId)=>{
            const target = document.getElementById(targetId);
            if (!target) return;
            const isMobile = window.matchMedia("(max-width: 1023px)").matches;
            const targetTop = Math.max(0, target.getBoundingClientRect().top + window.scrollY);
            const distance = Math.abs(window.scrollY - targetTop);
            if (!isMobile || prefersReducedMotion || distance < 48) {
                window.scrollTo({
                    top: targetTop,
                    behavior: prefersReducedMotion ? "auto" : "smooth"
                });
                window.history.replaceState(null, "", `#${targetId}`);
                return;
            }
            clearTimers();
            setTransitioning(true);
            const jumpTimer = window.setTimeout({
                "AppPageTransition.useCallback[performSwitch].jumpTimer": ()=>{
                    window.scrollTo({
                        top: targetTop,
                        behavior: "instant"
                    });
                    window.history.replaceState(null, "", `#${targetId}`);
                    const revealTimer = window.setTimeout({
                        "AppPageTransition.useCallback[performSwitch].jumpTimer.revealTimer": ()=>{
                            setTransitioning(false);
                        }
                    }["AppPageTransition.useCallback[performSwitch].jumpTimer.revealTimer"], 40);
                    timersRef.current.push(revealTimer);
                }
            }["AppPageTransition.useCallback[performSwitch].jumpTimer"], 150);
            timersRef.current.push(jumpTimer);
        }
    }["AppPageTransition.useCallback[performSwitch]"], [
        clearTimers,
        prefersReducedMotion
    ]);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "AppPageTransition.useEffect": ()=>{
            const onNavigate = {
                "AppPageTransition.useEffect.onNavigate": (event)=>{
                    const customEvent = event;
                    const targetId = customEvent.detail?.id;
                    if (targetId) {
                        performSwitch(targetId);
                    }
                }
            }["AppPageTransition.useEffect.onNavigate"];
            const onDocumentClick = {
                "AppPageTransition.useEffect.onDocumentClick": (event)=>{
                    if (!window.matchMedia("(max-width: 1023px)").matches) {
                        return;
                    }
                    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
                        return;
                    }
                    const target = event.target;
                    const anchor = target?.closest('a[href^="#"]');
                    if (!anchor) return;
                    const href = anchor.getAttribute("href");
                    if (!href || href === "#") return;
                    const id = href.slice(1);
                    if (!document.getElementById(id)) return;
                    event.preventDefault();
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$app$2d$navigation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["navigateToSection"])(id);
                }
            }["AppPageTransition.useEffect.onDocumentClick"];
            window.addEventListener(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$app$2d$navigation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_NAVIGATE_EVENT"], onNavigate);
            document.addEventListener("click", onDocumentClick);
            return ({
                "AppPageTransition.useEffect": ()=>{
                    clearTimers();
                    window.removeEventListener(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$app$2d$navigation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_NAVIGATE_EVENT"], onNavigate);
                    document.removeEventListener("click", onDocumentClick);
                }
            })["AppPageTransition.useEffect"];
        }
    }["AppPageTransition.useEffect"], [
        clearTimers,
        performSwitch
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
        children: transitioning ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
            "aria-hidden": "true",
            initial: {
                opacity: 0
            },
            animate: {
                opacity: 1
            },
            exit: {
                opacity: 0
            },
            transition: {
                duration: 0.16,
                ease: [
                    0.22,
                    1,
                    0.36,
                    1
                ]
            },
            className: "pointer-events-none fixed inset-0 z-30 bg-background/95 backdrop-blur-xs"
        }, "app-page-switch", false, {
            fileName: "[project]/src/components/layout/AppPageTransition.tsx",
            lineNumber: 109,
            columnNumber: 9
        }, this) : null
    }, void 0, false, {
        fileName: "[project]/src/components/layout/AppPageTransition.tsx",
        lineNumber: 107,
        columnNumber: 5
    }, this);
}
_s(AppPageTransition, "+uS2dfiDjG9fuWQrlKVAw4AIOpQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c = AppPageTransition;
var _c;
__turbopack_context__.k.register(_c, "AppPageTransition");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/layout/MobileAppNav.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MobileAppNav",
    ()=>MobileAppNav
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$compass$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Compass$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/compass.mjs [app-client] (ecmascript) <export default as Compass>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/house.mjs [app-client] (ecmascript) <export default as Home>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.mjs [app-client] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/send.mjs [app-client] (ecmascript) <export default as Send>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.mjs [app-client] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$app$2d$navigation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/app-navigation.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
const APP_TABS = [
    {
        id: "hero",
        label: "Accueil",
        href: "#hero",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"]
    },
    {
        id: "services",
        label: "Services",
        href: "#services",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"]
    },
    {
        id: "process",
        label: "Méthode",
        href: "#process",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"]
    },
    {
        id: "about",
        label: "À propos",
        href: "#about",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$compass$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Compass$3e$__["Compass"]
    },
    {
        id: "contact",
        label: "Contact",
        href: "#contact",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"]
    }
];
function MobileAppNav() {
    _s();
    const [activeId, setActiveId] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"]("hero");
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "MobileAppNav.useEffect": ()=>{
            const sections = APP_TABS.map({
                "MobileAppNav.useEffect.sections": (tab)=>document.getElementById(tab.id)
            }["MobileAppNav.useEffect.sections"]).filter({
                "MobileAppNav.useEffect.sections": (el)=>el !== null
            }["MobileAppNav.useEffect.sections"]);
            if (!sections.length) return;
            const observer = new IntersectionObserver({
                "MobileAppNav.useEffect": (entries)=>{
                    const visible = entries.filter({
                        "MobileAppNav.useEffect": (entry)=>entry.isIntersecting
                    }["MobileAppNav.useEffect"]).sort({
                        "MobileAppNav.useEffect": (a, b)=>b.intersectionRatio - a.intersectionRatio
                    }["MobileAppNav.useEffect"])[0];
                    if (visible?.target?.id) {
                        setActiveId(visible.target.id);
                    }
                }
            }["MobileAppNav.useEffect"], {
                rootMargin: "-30% 0px -45% 0px",
                threshold: [
                    0.1,
                    0.3,
                    0.6
                ]
            });
            sections.forEach({
                "MobileAppNav.useEffect": (section)=>observer.observe(section)
            }["MobileAppNav.useEffect"]);
            const onNavigate = {
                "MobileAppNav.useEffect.onNavigate": (event)=>{
                    const targetId = event.detail?.id;
                    if (targetId && APP_TABS.some({
                        "MobileAppNav.useEffect.onNavigate": (tab)=>tab.id === targetId
                    }["MobileAppNav.useEffect.onNavigate"])) {
                        setActiveId(targetId);
                    }
                }
            }["MobileAppNav.useEffect.onNavigate"];
            window.addEventListener(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$app$2d$navigation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_NAVIGATE_EVENT"], onNavigate);
            return ({
                "MobileAppNav.useEffect": ()=>{
                    observer.disconnect();
                    window.removeEventListener(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$app$2d$navigation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["APP_NAVIGATE_EVENT"], onNavigate);
                }
            })["MobileAppNav.useEffect"];
        }
    }["MobileAppNav.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        "aria-label": "Navigation mobile rapide",
        className: "fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto max-w-md rounded-2xl border border-border/80 bg-background/85 p-1.5 shadow-lg backdrop-blur-xl backdrop-saturate-150 lg:hidden",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
            className: "grid grid-cols-5 items-center gap-1",
            children: APP_TABS.map((tab)=>{
                const Icon = tab.icon;
                const active = activeId === tab.id;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: tab.href,
                        onClick: ()=>setActiveId(tab.id),
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative flex flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-[10px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", active ? "text-primary" : "text-muted-foreground hover:text-foreground"),
                        children: [
                            active ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].span, {
                                layoutId: "mobile-app-nav-pill",
                                transition: {
                                    type: "spring",
                                    stiffness: 420,
                                    damping: 32
                                },
                                className: "absolute inset-0 rounded-xl bg-primary/10"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/MobileAppNav.tsx",
                                lineNumber: 83,
                                columnNumber: 19
                            }, this) : null,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                className: "relative z-10 h-4 w-4 shrink-0"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/MobileAppNav.tsx",
                                lineNumber: 93,
                                columnNumber: 17
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "relative z-10 font-display tracking-tight",
                                children: tab.label
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/MobileAppNav.tsx",
                                lineNumber: 94,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/MobileAppNav.tsx",
                        lineNumber: 72,
                        columnNumber: 15
                    }, this)
                }, tab.id, false, {
                    fileName: "[project]/src/components/layout/MobileAppNav.tsx",
                    lineNumber: 71,
                    columnNumber: 13
                }, this);
            })
        }, void 0, false, {
            fileName: "[project]/src/components/layout/MobileAppNav.tsx",
            lineNumber: 65,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/layout/MobileAppNav.tsx",
        lineNumber: 61,
        columnNumber: 5
    }, this);
}
_s(MobileAppNav, "mWoiCcd98McEWqBiCsk0ofEfPNA=");
_c = MobileAppNav;
var _c;
__turbopack_context__.k.register(_c, "MobileAppNav");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/layout/Navbar.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Navbar",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/site-content.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
function Navbar() {
    _s();
    const [scrolled, setScrolled] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"](false);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "Navbar.useEffect": ()=>{
            const handleScroll = {
                "Navbar.useEffect.handleScroll": ()=>setScrolled(window.scrollY > 24)
            }["Navbar.useEffect.handleScroll"];
            handleScroll();
            window.addEventListener("scroll", handleScroll, {
                passive: true
            });
            return ({
                "Navbar.useEffect": ()=>window.removeEventListener("scroll", handleScroll)
            })["Navbar.useEffect"];
        }
    }["Navbar.useEffect"], []);
    const desktopNavItems = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NAV_ITEMS"].filter((item)=>item.href !== "#contact");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("fixed inset-x-0 top-0 z-40 w-full transition-all duration-300", scrolled ? "border-b border-border/80 bg-background/85 shadow-xs backdrop-blur-xl backdrop-saturate-150" : "border-b border-transparent bg-transparent"),
        children: [
            !scrolled ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                className: "pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background/85 via-background/45 to-transparent backdrop-blur-md [mask-image:linear-gradient(to_bottom,black_45%,transparent_100%)]"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.tsx",
                lineNumber: 33,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-16 lg:px-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": "Navigation principale",
                        className: "hidden items-center gap-1 lg:flex",
                        children: desktopNavItems.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                variant: "ghost",
                                size: "sm",
                                asChild: true,
                                className: "px-3 text-sm font-medium text-foreground/80 transition-colors duration-200 hover:bg-transparent hover:text-foreground",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: item.href,
                                    children: item.label
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Navbar.tsx",
                                    lineNumber: 52,
                                    columnNumber: 15
                                }, this)
                            }, item.href, false, {
                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                lineNumber: 45,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.tsx",
                        lineNumber: 40,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/",
                        className: "absolute left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                        "aria-label": `${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND_INFO"].name} — Accueil`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                src: "/images/Logos/glorvia-mark.png",
                                alt: "",
                                "aria-hidden": "true",
                                width: 897,
                                height: 1196,
                                priority: true,
                                sizes: "28px",
                                className: "h-6 w-auto object-contain sm:h-7"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                lineNumber: 62,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                src: "/images/Logos/glorvia-wordmark.png",
                                alt: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND_INFO"].logoAlt,
                                width: 1206,
                                height: 272,
                                priority: true,
                                sizes: "120px",
                                className: "h-[19px] w-auto object-contain sm:h-[22px]"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Navbar.tsx",
                                lineNumber: 72,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/Navbar.tsx",
                        lineNumber: 57,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                        variant: "nav",
                        size: "sm",
                        className: "hidden px-4 text-sm font-medium lg:inline-flex",
                        asChild: true,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "#contact",
                            children: "Contact"
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/Navbar.tsx",
                            lineNumber: 89,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.tsx",
                        lineNumber: 83,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Navbar.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/Navbar.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
_s(Navbar, "tQtW9FyKD+Ut/6k+f0BCbABprL4=");
_c = Navbar;
var _c;
__turbopack_context__.k.register(_c, "Navbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/button.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button,
    "buttonVariants",
    ()=>buttonVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-slot/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-display text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 active:scale-[0.98]",
            destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
            outline: "border border-border bg-card text-foreground shadow-xs hover:bg-secondary hover:text-secondary-foreground",
            secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
            ghost: "hover:bg-secondary hover:text-secondary-foreground",
            link: "text-primary underline-offset-4 hover:underline",
            editorial: "rounded-full border border-foreground/15 bg-background/70 text-xs font-semibold tracking-[0.12em] text-foreground uppercase backdrop-blur-sm hover:border-primary hover:bg-card hover:text-primary active:scale-[0.98]",
            nav: "border border-foreground/25 bg-transparent text-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground active:scale-[0.98]"
        },
        size: {
            default: "h-10 px-5 py-2",
            sm: "h-9 rounded-md px-3.5 text-xs",
            lg: "h-12 rounded-xl px-7 text-base",
            icon: "h-10 w-10"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
});
const Button = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = ({ className, variant, size, asChild = false, ...props }, ref)=>{
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Slot"] : "button";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(buttonVariants({
            variant,
            size,
            className
        })),
        ref: ref,
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/button.tsx",
        lineNumber: 50,
        columnNumber: 7
    }, ("TURBOPACK compile-time value", void 0));
});
_c1 = Button;
Button.displayName = "Button";
;
var _c, _c1;
__turbopack_context__.k.register(_c, "Button$React.forwardRef");
__turbopack_context__.k.register(_c1, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/data/site-content.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ABOUT_CONTENT",
    ()=>ABOUT_CONTENT,
    "BRANDS_BANNER_CONTENT",
    ()=>BRANDS_BANNER_CONTENT,
    "BRAND_INFO",
    ()=>BRAND_INFO,
    "CONTACT_CONTENT",
    ()=>CONTACT_CONTENT,
    "FOOTER_CONTENT",
    ()=>FOOTER_CONTENT,
    "HERO_CONTENT",
    ()=>HERO_CONTENT,
    "LEAD_NEED_OPTIONS",
    ()=>LEAD_NEED_OPTIONS,
    "NAV_ITEMS",
    ()=>NAV_ITEMS,
    "PORTFOLIO_CONTENT",
    ()=>PORTFOLIO_CONTENT,
    "PORTFOLIO_FILTERS",
    ()=>PORTFOLIO_FILTERS,
    "PROCESS_CONTENT",
    ()=>PROCESS_CONTENT,
    "PROCESS_STEPS",
    ()=>PROCESS_STEPS,
    "PROJECTS",
    ()=>PROJECTS,
    "SCHEMA_ORG_METADATA",
    ()=>SCHEMA_ORG_METADATA,
    "SEO_METADATA",
    ()=>SEO_METADATA,
    "SERVICES",
    ()=>SERVICES,
    "SERVICES_CONTENT",
    ()=>SERVICES_CONTENT,
    "SOCIAL_LINKS",
    ()=>SOCIAL_LINKS,
    "STATS_CONTENT",
    ()=>STATS_CONTENT,
    "default",
    ()=>__TURBOPACK__default__export__,
    "siteContent",
    ()=>siteContent
]);
const BRAND_INFO = {
    name: 'Glorvia Media',
    handle: '@glorviamedia',
    tagline: 'Agence créative de content marketing — Stratégie de contenu, production média & branding',
    logoAlt: 'Logo Glorvia Media'
};
const NAV_ITEMS = [
    {
        label: 'Services',
        href: '#services'
    },
    {
        label: 'Processus',
        href: '#process'
    },
    {
        label: 'À propos',
        href: '#about'
    },
    {
        label: 'Contact',
        href: '#contact'
    }
];
const SOCIAL_LINKS = [
    {
        id: 'instagram',
        platform: 'Instagram',
        label: 'Instagram',
        handle: '@glorviamedia',
        url: 'https://www.instagram.com/glorviamedia/',
        isPlaceholder: false
    },
    {
        id: 'whatsapp',
        platform: 'WhatsApp',
        label: 'WhatsApp Business',
        handle: '+212 718-574655',
        url: 'https://wa.me/212718574655',
        isPlaceholder: false
    },
    {
        id: 'tiktok',
        platform: 'TikTok',
        label: 'TikTok',
        handle: '[À COMPLÉTER — @glorviamedia]',
        url: '#contact',
        isPlaceholder: true
    },
    {
        id: 'linkedin',
        platform: 'LinkedIn',
        label: 'LinkedIn',
        handle: '[À COMPLÉTER — Page LinkedIn]',
        url: '#contact',
        isPlaceholder: true
    }
];
const HERO_CONTENT = {
    badge: 'Content Marketing Créatif',
    headline: 'Sortez',
    headlineAccent: 'du lot.',
    subheadline: 'Stratégie de contenu, production créative et storytelling social conçus pour capter l’attention et convertir.',
    primaryCta: {
        label: 'Démarrer un projet',
        href: '#contact'
    },
    secondaryCta: {
        label: 'Voir nos réalisations',
        href: '#portfolio'
    },
    highlights: [
        'Production Reels 9:16 & Campagnes 16:9',
        'Direction Artistique & Branding',
        'Stratégie Social Media'
    ]
};
const BRANDS_BANNER_CONTENT = {
    eyebrow: 'Marques locales et internationales',
    title: 'Ils nous font confiance.',
    items: [
        {
            id: 'brand-1',
            name: 'Partenaire local 01',
            logoUrl: '/images/Brands/Local/1.png',
            group: 'local',
            isPlaceholder: false
        },
        {
            id: 'brand-2',
            name: 'Partenaire local 02',
            logoUrl: '/images/Brands/Local/2.png',
            group: 'local',
            isPlaceholder: false
        },
        {
            id: 'brand-3',
            name: 'Partenaire local 03',
            logoUrl: '/images/Brands/Local/3.png',
            group: 'local',
            isPlaceholder: false
        },
        {
            id: 'brand-4',
            name: 'Partenaire local 04',
            logoUrl: '/images/Brands/Local/4.png',
            group: 'local',
            isPlaceholder: false
        },
        {
            id: 'brand-5',
            name: 'Partenaire local 05',
            logoUrl: '/images/Brands/Local/5.png',
            group: 'local',
            isPlaceholder: false
        },
        {
            id: 'brand-6',
            name: 'Partenaire local 06',
            logoUrl: '/images/Brands/Local/6.png',
            group: 'local',
            isPlaceholder: false
        },
        {
            id: 'brand-7',
            name: 'Partenaire local 07',
            logoUrl: '/images/Brands/Local/7.png',
            group: 'local',
            isPlaceholder: false
        },
        {
            id: 'brand-8',
            name: 'Partenaire local 08',
            logoUrl: '/images/Brands/Local/8.png',
            group: 'local',
            isPlaceholder: false
        },
        {
            id: 'brand-9',
            name: 'Partenaire local 09',
            logoUrl: '/images/Brands/Local/9.png',
            group: 'local',
            isPlaceholder: false
        },
        {
            id: 'brand-10',
            name: 'Partenaire local 10',
            logoUrl: '/images/Brands/Local/10.png',
            group: 'local',
            isPlaceholder: false
        },
        {
            id: 'brand-11',
            name: 'Partenaire local 11',
            logoUrl: '/images/Brands/Local/11.png',
            group: 'local',
            isPlaceholder: false
        },
        {
            id: 'brand-12',
            name: 'Partenaire local 12',
            logoUrl: '/images/Brands/Local/12.png',
            group: 'local',
            isPlaceholder: false
        },
        {
            id: 'brand-13',
            name: 'Partenaire local 13',
            logoUrl: '/images/Brands/Local/13.png',
            group: 'local',
            isPlaceholder: false
        },
        {
            id: 'brand-14',
            name: 'Partenaire international 14',
            logoUrl: '/images/Brands/International/14.png',
            group: 'international',
            isPlaceholder: false
        },
        {
            id: 'brand-15',
            name: 'Partenaire international 15',
            logoUrl: '/images/Brands/International/15.png',
            group: 'international',
            isPlaceholder: false
        },
        {
            id: 'brand-16',
            name: 'Partenaire international 16',
            logoUrl: '/images/Brands/International/16.png',
            group: 'international',
            isPlaceholder: false
        },
        {
            id: 'brand-17',
            name: 'Partenaire international 17',
            logoUrl: '/images/Brands/International/17.png',
            group: 'international',
            isPlaceholder: false
        },
        {
            id: 'brand-18',
            name: 'Partenaire international 18',
            logoUrl: '/images/Brands/International/18.png',
            group: 'international',
            isPlaceholder: false
        },
        {
            id: 'brand-19',
            name: 'Partenaire international 19',
            logoUrl: '/images/Brands/International/19.png',
            group: 'international',
            isPlaceholder: false
        },
        {
            id: 'brand-20',
            name: 'Partenaire international 20',
            logoUrl: '/images/Brands/International/20.png',
            group: 'international',
            isPlaceholder: false
        }
    ]
};
const STATS_CONTENT = {
    eyebrow: 'Impact & Chiffres Clés',
    title: 'Des productions pensées pour performer.',
    description: 'Chaque stratégie éditoriale et chaque format créatif visent à amplifier la portée organique, l’engagement et la conversion de nos clients.',
    items: [
        {
            id: 'stat-views',
            label: 'Vues générées',
            value: '10M+',
            helperText: 'Portée cumulée sur Instagram Reels, TikTok et campagnes vidéo'
        },
        {
            id: 'stat-brands',
            label: 'Marques accompagnées',
            value: '100+',
            helperText: 'Entreprises, créateurs et marques guidés dans leur contenu'
        },
        {
            id: 'stat-productions',
            label: 'Contenus livrés',
            value: '1k+',
            helperText: 'Formats verticaux 9:16, campagnes 16:9 et shootings photo'
        },
        {
            id: 'stat-retention',
            label: 'Taux de rétention moyen',
            value: '98%',
            helperText: 'Optimisé dès les premières secondes de chaque vidéo'
        }
    ],
    ctaTitle: 'Votre prochain contenu commence ici.',
    ctaDescription: 'Stratégie éditoriale, production créative et lancement.',
    ctaAction: {
        label: 'Lancer un brief',
        href: '#contact'
    },
    secondaryAction: {
        label: 'Voir nos réalisations',
        href: '#portfolio'
    }
};
const SERVICES = [
    {
        id: 'service-personal-branding',
        number: '01',
        title: 'L’atelier de l’identité',
        category: 'Personal Branding',
        shortDescription: 'Positionnement, image de marque personnelle et prise de parole signature pour dirigeants et créateurs.',
        description: 'Nous façonnons votre identité personnelle afin que votre expertise devienne immédiatement identifiable, crédible et mémorable auprès de votre audience.',
        deliverables: [
            'Positionnement & ligne éditoriale personnelle',
            'Direction visuelle & charte d’image',
            'Formats de prise de parole signature'
        ],
        iconName: 'Sparkles',
        highlight: 'Personal Branding'
    },
    {
        id: 'service-content-strategy',
        number: '02',
        title: 'La fabrique à contenu',
        category: 'Stratégie de Contenu',
        shortDescription: 'Piliers éditoriaux, concepts de séries et scripts conçus pour capter l’attention durablement.',
        description: 'Avant de produire, nous structurons votre voix, vos angles éditoriaux et votre calendrier pour transformer chaque publication en actif de marque.',
        deliverables: [
            'Audit éditorial & piliers de contenu',
            'Concepts de séries & scripts d’accroche',
            'Calendrier de production multi-formats'
        ],
        iconName: 'Camera',
        highlight: 'Stratégie de Contenu'
    },
    {
        id: 'service-social-media',
        number: '03',
        title: 'Le cœur de la communauté',
        category: 'Social Media',
        shortDescription: 'Pilotage quotidien, animation d’audience et croissance organique sur vos réseaux prioritaires.',
        description: 'Nous transformons vos réseaux sociaux en véritables lieux d’échange qui fidélisent votre audience et génèrent des opportunités concrètes.',
        deliverables: [
            'Gestion éditoriale Instagram, TikTok & LinkedIn',
            'Copywriting, publication & modération active',
            'Suivi des performances & optimisation mensuelle'
        ],
        iconName: 'Share2',
        highlight: 'Social Media'
    },
    {
        id: 'service-web-seo',
        number: '04',
        title: 'La vitrine numérique',
        category: 'Site Web & SEO',
        shortDescription: 'Sites vitrines sur mesure, expérience rapide et référencement naturel orientés conversion.',
        description: 'Nous concevons des plateformes digitales rapides et structurées pour le SEO afin de refléter votre standing et convertir vos visiteurs en prospects.',
        deliverables: [
            'Design UI/UX & développement sur mesure',
            'Architecture SEO technique & sémantique',
            'Parcours de prise de contact optimisé'
        ],
        iconName: 'Globe',
        highlight: 'Site Web & SEO'
    },
    {
        id: 'service-media-buying',
        number: '05',
        title: 'L’accélérateur de visibilité',
        category: 'Media Buying',
        shortDescription: 'Campagnes Meta, TikTok et Google Ads pilotées pour amplifier vos meilleurs contenus et vos leads.',
        description: 'Nous propulsons vos créations auprès des audiences les plus qualifiées grâce à une gestion média rigoureuse, orientée acquisition et rentabilité.',
        deliverables: [
            'Stratégie d’acquisition Meta, TikTok & Google Ads',
            'Tests créatifs A/B & ciblage d’audiences',
            'Suivi des conversions & pilotage ROI'
        ],
        iconName: 'TrendingUp',
        highlight: 'Media Buying'
    },
    {
        id: 'service-filmmaking',
        number: '06',
        title: 'Vidéographie & Filmmaking',
        category: 'Production & Réalisation',
        shortDescription: 'Tournage cinéma, Reels 9:16 et films de marque réalisés avec exigence visuelle et sonore.',
        description: 'De la mise en scène au montage final, nous produisons des vidéos immersives — formats courts 9:16 et campagnes 16:9 — pensées pour marquer les esprits.',
        deliverables: [
            'Tournage cinéma, lumière & direction de plateau',
            'Reels verticaux 9:16 & films de campagne 16:9',
            'Montage rythmé, étalonnage & sound design'
        ],
        iconName: 'Video',
        highlight: 'Reels & Films 16:9'
    }
];
const SERVICES_CONTENT = {
    eyebrow: 'Nos Expertises',
    title: 'Du contenu pensé pour attirer, engager et convertir.',
    description: 'Identité, stratégie éditoriale, social media, web & SEO, media buying et filmmaking réunis pour propulser votre marque.',
    items: SERVICES
};
const PORTFOLIO_FILTERS = [
    'Tous',
    'Production Vidéo',
    'Branding',
    'Social Media',
    'Photographie'
];
const PROJECTS = [
    {
        id: 'project-1',
        slug: 'campagne-lancement-reel-vertical',
        title: 'Campagne de Lancement — Reel Signature',
        client: '[À COMPLÉTER — Nom du client]',
        category: 'Production Vidéo',
        format: '9:16',
        posterUrl: '/images/portfolio-1.svg',
        posterAlt: 'Aperçu du projet vidéo vertical 9:16 Campagne de Lancement par Glorvia Media',
        width: 1080,
        height: 1920,
        duration: '[À COMPLÉTER]',
        summary: 'Capsule verticale 9:16 rythmée avec hook visuel dès les deux premières secondes.',
        brief: '[À COMPLÉTER — Contexte du lancement, objectifs de visibilité et cibles visées sur Instagram Reels.]',
        deliverables: [
            'Reel principal 9:16',
            'Déclinaisons stories immersives',
            'Sound design & étalonnage'
        ],
        results: '[À COMPLÉTER — Vues, portée organique et retombées réelles]',
        year: '[À COMPLÉTER]',
        featured: true
    },
    {
        id: 'project-2',
        slug: 'film-de-marque-campagne-16-9',
        title: 'Film de Marque — Manifeste Digital',
        client: '[À COMPLÉTER — Nom du client]',
        category: 'Production Vidéo',
        format: '16:9',
        posterUrl: '/images/portfolio-2.svg',
        posterAlt: 'Aperçu du film de marque au format 16:9 réalisé par Glorvia Media',
        width: 1920,
        height: 1080,
        duration: '[À COMPLÉTER]',
        summary: 'Production cinématographique 16:9 mettant en scène l’univers et le savoir-faire de la marque.',
        brief: '[À COMPLÉTER — Présentation du positionnement de la marque et du message clé du film manifeste.]',
        deliverables: [
            'Film master 16:9 HD/4K',
            'Teasers courts multi-plateformes',
            'Captation son & voix off'
        ],
        results: '[À COMPLÉTER — Métriques de campagne et retours client]',
        year: '[À COMPLÉTER]',
        featured: true
    },
    {
        id: 'project-3',
        slug: 'serie-social-media-reels-storytelling',
        title: 'Série Éditoriale — Storytelling Social Media',
        client: '[À COMPLÉTER — Nom du client]',
        category: 'Social Media',
        format: '9:16',
        posterUrl: '/images/portfolio-3.svg',
        posterAlt: 'Aperçu de la série éditoriale 9:16 Social Media conçue par Glorvia Media',
        width: 1080,
        height: 1920,
        duration: '[À COMPLÉTER]',
        summary: 'Série récurrente de formats courts conçue pour ancrer la prise de parole sur Instagram et TikTok.',
        brief: '[À COMPLÉTER — Objectifs de régularité éditoriale, de notoriété et de génération de messages privés.]',
        deliverables: [
            'Concept de série mensuelle 9:16',
            'Scripts & accroches optimisées',
            'Habillage typographique natif'
        ],
        results: '[À COMPLÉTER — Croissance d’audience et taux d’engagement réels]',
        year: '[À COMPLÉTER]',
        featured: true
    },
    {
        id: 'project-4',
        slug: 'identite-visuelle-direction-artistique',
        title: 'Identité Visuelle & Territoire de Marque',
        client: '[À COMPLÉTER — Nom du client]',
        category: 'Branding',
        format: '16:9',
        posterUrl: '/images/portfolio-4.svg',
        posterAlt: 'Présentation du système d’identité visuelle et branding 16:9 par Glorvia Media',
        width: 1920,
        height: 1080,
        summary: 'Refonte graphique complète incluant logotype, palette éditoriale et déclinaisons social media.',
        brief: '[À COMPLÉTER — Enjeux de repositionnement et besoins d’harmonisation sur les canaux digitaux.]',
        deliverables: [
            'Charte graphique complète',
            'Kit de templates Instagram',
            'Direction artistique des supports'
        ],
        results: '[À COMPLÉTER — Impact sur l’image de marque et déploiement]',
        year: '[À COMPLÉTER]',
        featured: false
    },
    {
        id: 'project-5',
        slug: 'shooting-editorial-mobile-first',
        title: 'Shooting Éditorial — Direction Produit',
        client: '[À COMPLÉTER — Nom du client]',
        category: 'Photographie',
        format: '9:16',
        posterUrl: '/images/portfolio-5.svg',
        posterAlt: 'Visuel vertical 9:16 issu d’un shooting éditorial produit par Glorvia Media',
        width: 1080,
        height: 1920,
        summary: 'Série photographique verticale pensée pour les stories, carrousels et campagnes sponsorisées.',
        brief: '[À COMPLÉTER — Cahier des charges créatif, stylisme et mise en valeur de la gamme.]',
        deliverables: [
            'Série photo retouchée 9:16',
            'Packshots & mises en situation',
            'Exports optimisés WebP'
        ],
        results: '[À COMPLÉTER — Utilisation en campagne et performances]',
        year: '[À COMPLÉTER]',
        featured: false
    },
    {
        id: 'project-6',
        slug: 'activation-campagne-social-multi-formats',
        title: 'Activation Digitale — Campagne Multi-Formats',
        client: '[À COMPLÉTER — Nom du client]',
        category: 'Social Media',
        format: '16:9',
        posterUrl: '/images/portfolio-6.svg',
        posterAlt: 'Visuel de campagne social media multi-formats 16:9 signé Glorvia Media',
        width: 1920,
        height: 1080,
        summary: 'Dispositif social media complet combinant visuels panoramiques, carrousels et déclinaisons ads.',
        brief: '[À COMPLÉTER — Description de la campagne saisonnière et du tunnel de conversion visé.]',
        deliverables: [
            'Kit campagne 16:9 & déclinaisons',
            'Calendrier de publication',
            'Assets optimisés pour la conversion'
        ],
        results: '[À COMPLÉTER — Trafic généré et demandes entrantes]',
        year: '[À COMPLÉTER]',
        featured: false
    }
];
const PORTFOLIO_CONTENT = {
    eyebrow: 'Portfolio Sélectionné',
    title: 'Des productions pensées pour les écrans d’aujourd’hui.',
    description: 'Explorez un aperçu de nos formats verticaux 9:16 conçus pour Instagram et TikTok ainsi que nos campagnes 16:9. Cliquez sur un projet pour consulter son brief.',
    filters: PORTFOLIO_FILTERS,
    items: PROJECTS
};
const PROCESS_STEPS = [
    {
        id: 'step-1',
        stepNumber: '01',
        title: 'Immersion & Stratégie Éditoriale',
        description: 'Nous analysons votre positionnement, votre audience et vos concurrents pour définir les angles éditoriaux et formats qui captent l’attention.',
        deliverable: 'Audit de marque & feuille de route éditoriale'
    },
    {
        id: 'step-2',
        stepNumber: '02',
        title: 'Direction Artistique & Scripting',
        description: 'Conception des hooks visuels, des scripts, des moodboards et du calendrier de production pour une identité cohérente sur chaque canal.',
        deliverable: 'Scripts, concepts créatifs & direction visuelle'
    },
    {
        id: 'step-3',
        stepNumber: '03',
        title: 'Production & Création Multi-Formats',
        description: 'Tournage agile, création de Reels 9:16, shootings et design de carrousels exécutés avec exigence pour stopper le scroll.',
        deliverable: 'Assets natifs prêts pour vos réseaux sociaux'
    },
    {
        id: 'step-4',
        stepNumber: '04',
        title: 'Diffusion, Analyse & Croissance',
        description: 'Publication optimisée, suivi des signaux d’engagement et itérations continues sur les formats les plus performants.',
        deliverable: 'Reporting mensuel & optimisation continue'
    }
];
const PROCESS_CONTENT = {
    eyebrow: 'Notre Méthode',
    title: 'De l’idée éditoriale à l’impact mesurable.',
    description: 'Une méthodologie claire en quatre temps pour transformer votre prise de parole en contenu régulier, créatif et rentable.',
    steps: PROCESS_STEPS
};
const ABOUT_CONTENT = {
    eyebrow: 'À Propos de Glorvia Media',
    title: 'Une vision éditoriale taillée pour capter l’attention et convertir.',
    lead: 'Glorvia Media est une agence de content marketing créatif dédiée aux marques qui veulent transformer leur présence digitale en actif durable.',
    paragraphs: [
        'Nous réunissons stratégie éditoriale, production de formats courts et direction artistique pour bâtir des prises de parole cohérentes, mémorables et orientées acquisition.'
    ],
    metrics: [
        {
            id: 'metric-projects',
            label: 'Projets produits',
            value: '100+'
        },
        {
            id: 'metric-clients',
            label: 'Marques accompagnées',
            value: '15'
        },
        {
            id: 'metric-views',
            label: 'Vues générées',
            value: '300'
        }
    ],
    values: [
        {
            id: 'value-media-first',
            title: 'Stratégie avant Production',
            description: 'Chaque contenu répond à un objectif précis : positionner votre marque, retenir l’attention dès la première seconde et nourrir votre pipeline commercial.'
        },
        {
            id: 'value-quality',
            title: 'Exigence Éditoriale',
            description: 'Du hook visuel au sound design, chaque détail typographique et esthétique est pensé pour élever la perception de votre entreprise.'
        },
        {
            id: 'value-conversion',
            title: 'Impact Mesurable',
            description: 'Nous optimisons continuellement vos formats selon les signaux réels d’engagement afin de convertir votre audience en clients.'
        }
    ]
};
const LEAD_NEED_OPTIONS = [
    {
        id: 'need-content',
        value: 'creation-contenu',
        label: 'Stratégie & Contenu',
        description: 'Positionnement éditorial, piliers de contenu et séries mensuelles.'
    },
    {
        id: 'need-video',
        value: 'production-video',
        label: 'Reels & Vidéo Courte',
        description: 'Scripts orientés hook, tournage agile et montage 9:16.'
    },
    {
        id: 'need-social',
        value: 'gestion-reseaux-sociaux',
        label: 'Social Media & Croissance',
        description: 'Pilotage éditorial, diffusion et conversion sur Instagram, TikTok et LinkedIn.'
    },
    {
        id: 'need-branding',
        value: 'identite-visuelle',
        label: 'Direction Artistique',
        description: 'Système visuel, carrousels éditoriaux et shootings de campagne.'
    },
    {
        id: 'need-other',
        value: 'autre',
        label: 'Sur mesure',
        description: 'Accompagnement hybride adapté à vos objectifs.'
    }
];
const CONTACT_CONTENT = {
    eyebrow: 'Parlons de votre projet',
    title: 'Construisons votre prochaine prise de parole.',
    description: 'Sélectionnez votre besoin et partagez l’essentiel de votre brief pour cadrer ensemble une stratégie de contenu adaptée.',
    responsePromise: '[À COMPLÉTER — Délai de réponse habituel, ex. sous 24h/48h ouvrées]',
    email: 'Contactglorvia@gmail.com',
    phone: '+212 718-574655',
    location: '[À COMPLÉTER — Ville / Zone d’intervention]',
    whatsappUrl: 'https://wa.me/212718574655',
    instagramUrl: 'https://www.instagram.com/glorviamedia/',
    channels: [
        {
            id: 'channel-instagram',
            label: 'DM Instagram',
            value: '@glorviamedia',
            href: 'https://www.instagram.com/glorviamedia/',
            helperText: 'Échange direct via notre profil officiel',
            isPlaceholder: false
        },
        {
            id: 'channel-whatsapp',
            label: 'Téléphone / WhatsApp',
            value: '+212 718-574655',
            href: 'tel:+212718574655',
            helperText: 'Appel direct ou message WhatsApp',
            isPlaceholder: false
        },
        {
            id: 'channel-email',
            label: 'Email Professionnel',
            value: 'Contactglorvia@gmail.com',
            href: 'mailto:Contactglorvia@gmail.com',
            helperText: 'Réponse directe par email',
            isPlaceholder: false
        },
        {
            id: 'channel-location',
            label: 'Localisation',
            value: '[À COMPLÉTER — Ville / Pays]',
            href: '#contact',
            helperText: 'Zone de tournage et d’accompagnement',
            isPlaceholder: true
        }
    ],
    needOptions: LEAD_NEED_OPTIONS,
    budgetOptions: [
        '[À COMPLÉTER — Tranche budget 1]',
        '[À COMPLÉTER — Tranche budget 2]',
        '[À COMPLÉTER — Tranche budget 3]',
        'À définir ensemble'
    ],
    submitLabel: 'Envoyer mon brief projet',
    successTitle: 'Brief prêt à être transmis',
    successDescription: 'Merci pour votre demande ! Connectez ce formulaire à votre service d’envoi ou poursuivez directement l’échange sur Instagram (@glorviamedia).'
};
const FOOTER_CONTENT = {
    description: 'Glorvia Media — Agence de content marketing créatif, stratégie éditoriale et formats sociaux orientés conversion.',
    ctaTitle: 'Faisons de votre contenu votre meilleur actif.',
    ctaDescription: 'Retrouvez nos coulisses, études de cas et formats créatifs en direct sur Instagram.',
    ctaAction: {
        label: 'Suivre @glorviamedia',
        href: 'https://www.instagram.com/glorviamedia/'
    },
    quickLinksTitle: 'Navigation',
    socialsTitle: 'Réseaux',
    copyright: '© Glorvia Media. Tous droits réservés.'
};
const SCHEMA_ORG_METADATA = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Glorvia Media',
    alternateName: [
        '@glorviamedia',
        'جلورفيا ميديا'
    ],
    description: 'Agence créative internationale (Maroc, MENA, Europe) spécialisée en content marketing, production vidéo, Reels 9:16, personal branding, social media, sites web SEO et media buying.',
    url: 'https://glorviamedia.com',
    logo: '/images/Logos/glorvia-mark.png',
    image: '/images/hero-standout.jpg',
    sameAs: [
        'https://www.instagram.com/glorviamedia/',
        'https://wa.me/212718574655'
    ],
    knowsLanguage: [
        'fr',
        'en',
        'ar'
    ],
    areaServed: [
        'MA',
        'FR',
        'AE',
        'Europe',
        'MENA',
        'Worldwide'
    ],
    address: {
        '@type': 'PostalAddress',
        addressCountry: 'MA'
    },
    contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        email: 'Contactglorvia@gmail.com',
        telephone: '+212 718-574655',
        availableLanguage: [
            'French',
            'English',
            'Arabic'
        ],
        areaServed: [
            'MA',
            'FR',
            'AE',
            'Worldwide'
        ]
    },
    serviceType: [
        'Personal Branding',
        'Stratégie de Contenu / Content Marketing Strategy',
        'Gestion Social Media / Social Media Management',
        'Site Web & SEO / Web Design & SEO',
        'Media Buying / Paid Social Advertising',
        'Vidéographie & Filmmaking / Video Production & Reels 9:16',
        'صناعة المحتوى والتسويق الرقمي والهوية البصرية'
    ]
};
const SEO_METADATA = {
    title: 'Glorvia Media (@glorviamedia) — Agence Content Marketing, Vidéo & Branding',
    titleTemplate: '%s | Glorvia Media',
    description: 'Agence créative de content marketing au Maroc et à l’international (FR / EN / AR) : Personal Branding, Reels 9:16, Social Media, Sites Web & SEO, Media Buying et Filmmaking.',
    keywords: [
        // Brand & French (National & Francophone)
        'Glorvia Media',
        'glorviamedia',
        'agence créative Maroc',
        'agence content marketing',
        'agence de production vidéo',
        'Reels 9:16 Instagram TikTok',
        'stratégie de contenu',
        'gestion réseaux sociaux',
        'personal branding',
        'création site web SEO',
        'media buying',
        'vidéographie et filmmaking',
        'direction artistique',
        // English (International)
        'creative media agency',
        'content marketing agency Morocco',
        'video production studio',
        'short-form video agency',
        'social media marketing agency',
        'personal branding agency',
        'brand identity and web SEO',
        'paid media buying',
        'filmmaking agency',
        // Arabic (National & MENA)
        'جلورفيا ميديا',
        'وكالة إبداعية',
        'التسويق بالمحتوى',
        'إنتاج الفيديو',
        'صناعة المحتوى الرقمي',
        'إدارة حسابات التواصل الاجتماعي',
        'الهوية البصرية',
        'تصميم المواقع وتحسين محركات البحث',
        'إعلانات ممولة'
    ],
    siteUrl: 'https://glorviamedia.com',
    openGraph: {
        type: 'website',
        locale: 'fr_FR',
        alternateLocales: [
            'fr_MA',
            'en_US',
            'en_GB',
            'ar_MA',
            'ar_AE'
        ],
        siteName: 'Glorvia Media',
        title: 'Glorvia Media (@glorviamedia) — Content Marketing, Filmmaking & Branding',
        description: 'Stratégie éditoriale, production vidéo 9:16 & 16:9, social media, sites web SEO et media buying au Maroc et à l’international.',
        imageUrl: '/images/hero-standout.jpg',
        imageWidth: 2752,
        imageHeight: 1536,
        imageAlt: 'Glorvia Media — Agence créative de content marketing et production média'
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Glorvia Media (@glorviamedia) — Agence Créative & Content Marketing',
        description: 'Personal Branding, Reels 9:16, Social Media, Sites Web & SEO, Media Buying et Filmmaking — Maroc & International.',
        creator: '@glorviamedia',
        imageUrl: '/images/hero-standout.jpg'
    },
    schemaOrg: SCHEMA_ORG_METADATA
};
const siteContent = {
    brand: BRAND_INFO,
    navigation: NAV_ITEMS,
    socialLinks: SOCIAL_LINKS,
    hero: HERO_CONTENT,
    brandsBanner: BRANDS_BANNER_CONTENT,
    stats: STATS_CONTENT,
    services: SERVICES_CONTENT,
    portfolio: PORTFOLIO_CONTENT,
    process: PROCESS_CONTENT,
    about: ABOUT_CONTENT,
    contact: CONTACT_CONTENT,
    footer: FOOTER_CONTENT,
    seo: SEO_METADATA
};
const __TURBOPACK__default__export__ = siteContent;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/app-navigation.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "APP_NAVIGATE_EVENT",
    ()=>APP_NAVIGATE_EVENT,
    "navigateToSection",
    ()=>navigateToSection
]);
const APP_NAVIGATE_EVENT = "glorvia:navigate";
function navigateToSection(id) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const cleanId = id.replace(/^#/, "");
    if (!cleanId) return;
    window.dispatchEvent(new CustomEvent(APP_NAVIGATE_EVENT, {
        detail: {
            id: cleanId
        }
    }));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_0ycq1i058l1zm._.js.map