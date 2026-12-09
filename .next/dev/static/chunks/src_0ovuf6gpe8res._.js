(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/LogoLoop.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LogoLoop",
    ()=>LogoLoop,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const useIsomorphicLayoutEffect = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"];
const cx = (...parts)=>parts.filter(Boolean).join(' ');
const SMOOTH_TAU = 0.25;
const GLIDE_TAU = 0.8;
const DRAG_THRESHOLD = 6;
const MAX_FLING = 4000;
const INTRO_TIME = 0.7;
const INTRO_STAGGER = 0.45;
const HALF_SQRT_PI = Math.sqrt(Math.PI) / 2;
const clamp = (value, min, max)=>Math.min(max, Math.max(min, value));
const toCssLength = (value)=>typeof value === 'number' ? `${value}px` : value ?? undefined;
const erf = (x)=>{
    const a = Math.abs(x);
    const t = 1 / (1 + 0.3275911 * a);
    const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a);
    return x < 0 ? -y : y;
};
const easeInOut = (t)=>t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOut = (t)=>1 - Math.pow(1 - t, 3);
const smootherstep = (t)=>t * t * t * (t * (t * 6 - 15) + 10);
const fadeMask = (size, vertical)=>{
    const span = clamp(size, 0, 0.5) * 100;
    if (span <= 0) return undefined;
    const stops = [];
    for(let i = 0; i <= 12; i++){
        stops.push(`rgba(0,0,0,${smootherstep(i / 12).toFixed(4)}) ${(span * i / 12).toFixed(3)}%`);
    }
    for(let i = 12; i >= 0; i--){
        stops.push(`rgba(0,0,0,${smootherstep(i / 12).toFixed(4)}) ${(100 - span * i / 12).toFixed(3)}%`);
    }
    return `linear-gradient(${vertical ? 'to bottom' : 'to right'}, ${stops.join(', ')})`;
};
const rotationMatrix = (degX, degY)=>{
    const a = degX * Math.PI / 180;
    const b = degY * Math.PI / 180;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const cb = Math.cos(b);
    const sb = Math.sin(b);
    return [
        cb,
        0,
        sb,
        sa * sb,
        ca,
        -sa * cb,
        -ca * sb,
        sa,
        ca * cb
    ];
};
const unproject = (m, depth, sx, sy)=>{
    const den = m[8] * depth - m[2] * sx - m[5] * sy;
    if (den <= 1e-6) return null;
    const t = m[8] * depth / den;
    if (t <= 0) return null;
    const qx = t * sx;
    const qy = t * sy;
    const qz = depth * (1 - t);
    return [
        m[0] * qx + m[3] * qy + m[6] * qz,
        m[1] * qx + m[4] * qy + m[7] * qz
    ];
};
const project = (m, depth, px, py)=>{
    const k = depth / (depth - (m[6] * px + m[7] * py));
    return [
        (m[0] * px + m[1] * py) * k,
        (m[3] * px + m[4] * py) * k
    ];
};
const createEngine = (root, track, config, setLayout)=>{
    const query = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    const st = {
        offset: 0,
        velocity: 0,
        period: 0,
        length: 0,
        box: [
            0,
            0
        ],
        items: [],
        snaps: [],
        pitch: 0,
        crossMax: 0,
        sizeMax: 0,
        tipMax: 0,
        geo: null,
        layout: {
            copies: 2,
            primary: 0
        },
        hovered: false,
        focused: false,
        pointer: null,
        pointerInside: false,
        mag: 0,
        magU: 0,
        magReady: false,
        drag: null,
        glide: false,
        suppressUntil: 0,
        pressedAt: -1e9,
        move: null,
        hold: 0,
        seek: null,
        scrollVel: 0,
        scrollY: window.scrollY,
        scrollT: 0,
        visible: typeof IntersectionObserver === 'undefined',
        introStart: -1,
        introDone: !config.current.intro,
        itemMode: false,
        active: null,
        raf: 0,
        last: 0,
        reduced: !!query?.matches,
        destroyed: false
    };
    const collect = ()=>{
        const items = [];
        Array.from(track.children).forEach((list, copy)=>{
            Array.from(list.children).forEach((el, index)=>{
                items.push({
                    el: el,
                    copy,
                    index,
                    content: el.children[0] || null,
                    tip: el.children[1] || null,
                    center: 0,
                    size: 0,
                    cross: 0,
                    t: '',
                    o: '',
                    v: '',
                    z: '',
                    s: '',
                    p: ''
                });
            });
        });
        st.items = items;
        st.active = null;
    };
    const clearItems = ()=>{
        for (const it of st.items){
            it.el.style.transform = '';
            it.el.style.opacity = '';
            it.el.style.visibility = '';
            it.el.style.zIndex = '';
            if (it.content) it.content.style.transform = '';
            if (it.tip) it.tip.style.transform = '';
            it.t = it.o = it.v = it.z = it.s = it.p = '';
        }
    };
    const geometry = ()=>{
        const cfg = config.current;
        const L = st.length;
        const P = st.period;
        const hc = st.crossMax;
        const w = st.sizeMax;
        const bend = clamp(cfg.bend, -1, 1);
        const geo = {
            mode: cfg.layout,
            shift: 0,
            uMin: -L / 2 - w,
            uMax: L / 2 + w,
            lead: 0,
            focus: clamp(cfg.focus, 0, 1) * 0.9,
            focusSigma: Math.max(40, L * 0.18),
            magnify: clamp(cfg.magnify, 0, 1),
            magSigma: Math.max(hc * 1.4, st.pitch * 1.1),
            amp: 0,
            k: 0,
            R: 0,
            sign: 1,
            limit: 0,
            C: 0,
            alpha: 0,
            depth: 0,
            pf: 1,
            tilted: false,
            tiltX: 0,
            tiltY: 0,
            m: [
                1,
                0,
                0,
                0,
                1,
                0,
                0,
                0,
                1
            ],
            persp: 0
        };
        let pad = cfg.scaleOnHover ? hc * 0.1 : 0;
        const lens = (1 + geo.focus) * (1 + geo.magnify) - 1;
        if (geo.mode === 'wave') {
            geo.amp = bend * (hc * 0.6 + L * 0.035);
            geo.k = 2 * Math.PI / Math.max(1, L / 1.25);
            pad += Math.abs(geo.amp) + lens * hc / 2 + hc * 0.08;
        } else if (geo.mode === 'arc' && Math.abs(bend) > 0.005) {
            const edge = Math.abs(bend) * (Math.PI / 4);
            const R = L / 2 / Math.sin(edge);
            const sag = R * (1 - Math.cos(edge));
            geo.R = R;
            geo.sign = Math.sign(bend);
            geo.shift = sag / 2;
            geo.limit = Math.PI * 0.6;
            const reach = R * Math.min(Math.PI / 2, Math.asin(Math.min(1, (L / 2 + w) / R))) + w;
            geo.uMin = -reach;
            geo.uMax = reach;
            pad += sag / 2 + w / 2 * Math.sin(edge) + lens * hc / 2;
        } else if (geo.mode === 'orbit') {
            const R = Math.max(40, L * 0.43 - w * 0.2);
            const k = Math.max(1, Math.round(2 * Math.PI * R / P));
            const alpha = Math.sign(bend) * Math.atan2(Math.abs(bend) * Math.max(hc * 2, R * 0.36), R);
            const depth = R * 5;
            const pf = depth / (depth - R * Math.cos(alpha));
            const pb = depth / (depth + R * Math.cos(alpha));
            const yf = R * Math.sin(alpha) * pf;
            const yb = -R * Math.sin(alpha) * pb;
            const grow = (1 + lens) * (cfg.scaleOnHover ? 1.2 : 1);
            const lo = Math.min(yf - hc * pf * grow / 2, yb - hc * pb / 2);
            const hi = Math.max(yf + hc * pf * grow / 2, yb + hc * pb / 2);
            geo.R = R;
            geo.C = k * P;
            geo.alpha = alpha;
            geo.depth = depth;
            geo.pf = pf;
            geo.shift = (lo + hi) / 2;
            geo.uMin = -geo.C / 2;
            geo.uMax = geo.C / 2;
            pad = Math.max(0, (hi - lo) / 2 - hc / 2);
        } else {
            pad += lens * hc / 2;
        }
        if (cfg.labels === 'hover') pad += cfg.vertical ? st.tipMax : hc * 0.2 + Math.max(11, hc * 0.26) * 1.3;
        const tx = clamp(cfg.tiltX, -60, 60);
        const ty = clamp(cfg.tiltY, -60, 60);
        if (Math.abs(tx) > 0.01 || Math.abs(ty) > 0.01) {
            geo.tilted = true;
            geo.tiltX = tx;
            geo.tiltY = ty;
            geo.m = rotationMatrix(tx, ty);
            geo.persp = Math.max(L, 480) * 1.3;
            const edge = L / 2 + w;
            const along = (s)=>{
                const p = cfg.vertical ? unproject(geo.m, geo.persp, 0, s) : unproject(geo.m, geo.persp, s, 0);
                if (!p) return Math.sign(s) * L * 4;
                return clamp(cfg.vertical ? p[1] : p[0], -L * 4, L * 4);
            };
            const a = along(-edge);
            const b = along(edge);
            geo.uMin = Math.min(geo.uMin, a, b) - w;
            geo.uMax = Math.max(geo.uMax, a, b) + w;
            const band = hc / 2 + pad;
            let reach = band;
            for (const u of [
                a,
                b,
                0
            ]){
                for (const v of [
                    -band,
                    band
                ]){
                    const q = cfg.vertical ? project(geo.m, geo.persp, v, u) : project(geo.m, geo.persp, u, v);
                    reach = Math.max(reach, Math.abs(cfg.vertical ? q[0] : q[1]));
                }
            }
            pad = reach - hc / 2;
        }
        const extra = cfg.links ? 2 : 0;
        geo.lead = (Math.max(0, Math.ceil((-geo.uMin - L / 2) / P)) + extra) * P;
        const copies = Math.max(2, Math.ceil((geo.uMax + L / 2 + geo.lead) / P) + 2 + (extra ? 1 : 0));
        const primary = Math.min(copies - 1, Math.floor((geo.lead + L / 2) / P));
        st.geo = geo;
        root.style.setProperty('--logoloop-pad', `${Math.ceil(pad)}px`);
        root.style.perspective = geo.tilted ? `${geo.persp}px` : '';
        track.style.transformOrigin = geo.tilted ? cfg.vertical ? `50% ${L / 2}px` : `${L / 2}px 50%` : '';
        if (copies !== st.layout.copies || primary !== st.layout.primary) {
            st.layout = {
                copies,
                primary
            };
            setLayout(st.layout);
        }
    };
    const measure = ()=>{
        const cfg = config.current;
        const lists = track.children;
        if (!lists.length || !st.items.length) {
            st.period = 0;
            return;
        }
        if (cfg.vertical) {
            const parentHeight = root.parentElement?.clientHeight ?? 0;
            if (parentHeight > 0 && root.style.height !== `${Math.ceil(parentHeight)}px`) {
                root.style.height = `${Math.ceil(parentHeight)}px`;
            }
        } else if (root.style.height) {
            root.style.height = '';
        }
        track.style.transform = 'none';
        clearItems();
        const rootRect = root.getBoundingClientRect();
        const k = root.offsetWidth ? rootRect.width / root.offsetWidth || 1 : 1;
        const trackRect = track.getBoundingClientRect();
        const origin = cfg.vertical ? trackRect.top : trackRect.left;
        let crossMax = 0;
        let sizeMax = 0;
        let tipMax = 0;
        for (const it of st.items){
            const r = it.el.getBoundingClientRect();
            it.center = ((cfg.vertical ? r.top + r.height / 2 : r.left + r.width / 2) - origin) / k;
            it.size = (cfg.vertical ? r.height : r.width) / k;
            it.cross = (cfg.vertical ? r.width : r.height) / k;
            crossMax = Math.max(crossMax, it.cross);
            sizeMax = Math.max(sizeMax, it.size);
            if (it.tip && it.copy === 0) tipMax = Math.max(tipMax, it.tip.offsetWidth);
        }
        const a = lists[0].getBoundingClientRect();
        const b = lists[1] ? lists[1].getBoundingClientRect() : null;
        st.period = (b ? cfg.vertical ? b.top - a.top : b.left - a.left : cfg.vertical ? a.height : a.width) / k;
        const cs = getComputedStyle(root);
        st.box = [
            root.offsetWidth,
            root.offsetHeight
        ];
        st.length = cfg.vertical ? root.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) : root.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        st.crossMax = crossMax;
        st.sizeMax = sizeMax;
        st.tipMax = tipMax + crossMax * 0.25;
        const first = st.items.filter((it)=>it.copy === 0);
        st.pitch = first.length ? st.period / first.length : st.period;
        st.snaps = first.map((it)=>it.center);
        st.itemMode = false;
        if (st.period <= 0) return;
        geometry();
    };
    const pointerU = ()=>{
        const geo = st.geo;
        if (!st.pointer || !geo) return null;
        const cfg = config.current;
        let sx = st.pointer[0] - st.box[0] / 2;
        let sy = st.pointer[1] - st.box[1] / 2;
        if (geo.tilted) {
            const p = unproject(geo.m, geo.persp, sx, sy);
            if (!p) return null;
            sx = p[0];
            sy = p[1];
        }
        const s = cfg.vertical ? sy : sx;
        if (geo.mode === 'arc' && geo.R) return geo.R * Math.asin(clamp(s / geo.R, -1, 1));
        if (geo.mode === 'orbit') return Math.asin(clamp(s / (geo.R * geo.pf), -1, 1));
        return s;
    };
    const snapTarget = (from, dir)=>{
        const P = st.period;
        const base = st.length / 2 + (st.geo?.lead ?? 0);
        let best = null;
        for (const c of st.snaps){
            const s = c - base;
            const candidate = dir > 0 ? s + P * Math.ceil((from + 0.5 - s) / P) : s + P * Math.floor((from - 0.5 - s) / P);
            if (best === null || (dir > 0 ? candidate < best : candidate > best)) best = candidate;
        }
        return best ?? from;
    };
    const nearestSnap = (value)=>{
        const P = st.period;
        const base = st.length / 2 + (st.geo?.lead ?? 0);
        let best = value;
        let dist = Infinity;
        for (const c of st.snaps){
            const s = c - base;
            const candidate = s + P * Math.round((value - s) / P);
            if (Math.abs(candidate - value) < dist) {
                dist = Math.abs(candidate - value);
                best = candidate;
            }
        }
        return best;
    };
    const startMove = (target, duration)=>{
        st.move = {
            from: st.offset,
            delta: target - st.offset,
            t: 0,
            dur: duration
        };
    };
    const stepTiming = (speed)=>{
        const cycle = st.pitch / Math.max(1, Math.abs(speed));
        const move = clamp(cycle * 0.55, 0.35, 0.9);
        return {
            move,
            hold: Math.max(0.35, cycle - move)
        };
    };
    const write = (it, key, prop, value, target)=>{
        if (it[key] !== value) {
            it[key] = value;
            target.style[prop] = value;
        }
    };
    const render = (now)=>{
        const cfg = config.current;
        const geo = st.geo;
        const L = st.length;
        const half = L / 2;
        const T = -st.offset - geo.lead;
        const lineT = cfg.vertical ? `translate3d(0px, ${T.toFixed(2)}px, 0px)` : `translate3d(${T.toFixed(2)}px, 0px, 0px)`;
        track.style.transform = geo.tilted ? `rotateX(${geo.tiltX}deg) rotateY(${geo.tiltY}deg) ${lineT}` : lineT;
        const introRunning = st.introStart >= 0;
        const elapsed = introRunning ? (now - st.introStart) / 1000 : 0;
        const lensFocus = geo.mode === 'orbit' ? clamp(cfg.focus, 0, 1) * 0.9 : geo.focus;
        const lensMag = geo.magnify * st.mag;
        const cursorActive = lensMag > 0 && st.mag > 0.5 && geo.mode !== 'orbit';
        const wantsActive = cfg.focus > 0 || cfg.step || cursorActive;
        const needItems = geo.mode !== 'line' || lensFocus > 0 || lensMag > 0.0005 || introRunning;
        if (!needItems && st.itemMode) clearItems();
        st.itemMode = needItems;
        if (!needItems && !wantsActive) {
            if (st.active) {
                st.active.el.removeAttribute('data-active');
                st.active = null;
            }
            return;
        }
        let best = null;
        let bestDist = Infinity;
        for (const it of st.items){
            const u = T + it.center - half;
            let x = u;
            let y = 0;
            let rot = 0;
            let scale = 1;
            let opacity = 1;
            let z = '';
            let hidden = false;
            let dist = Math.abs(u);
            if (geo.mode === 'orbit') {
                if (u < -geo.C / 2 || u >= geo.C / 2) {
                    hidden = true;
                } else {
                    const th = 2 * Math.PI * u / geo.C;
                    const Z = geo.R * Math.cos(th);
                    const p = geo.depth / (geo.depth - Z * Math.cos(geo.alpha));
                    x = geo.R * Math.sin(th) * p;
                    y = Z * Math.sin(geo.alpha) * p - geo.shift;
                    scale = p;
                    if (lensFocus > 0) scale *= 1 + lensFocus * Math.exp(-((th / 0.55) ** 2));
                    if (lensMag > 0) {
                        const span = geo.magSigma * 2 * Math.PI / geo.C;
                        scale *= 1 + lensMag * Math.max(0, Math.cos(th)) * Math.exp(-(((th - st.magU) / span) ** 2));
                    }
                    const facing = (Math.cos(th) + 1) / 2;
                    opacity = 0.25 + 0.75 * facing * facing;
                    z = String(Math.round(facing * 1000));
                    dist = Math.cos(th) > 0 ? Math.abs(th) * geo.R : Infinity;
                }
            } else {
                let w = u;
                if (lensFocus > 0) {
                    const kf = w / geo.focusSigma;
                    scale *= 1 + lensFocus * Math.exp(-kf * kf);
                    opacity *= 1 - 0.45 * lensFocus * (1 - Math.exp(-((u / (geo.focusSigma * 1.8)) ** 2)));
                    w += lensFocus * geo.focusSigma * HALF_SQRT_PI * erf(kf);
                }
                const near = Math.abs(w - st.magU);
                if (lensMag > 0) {
                    const km = (w - st.magU) / geo.magSigma;
                    scale *= 1 + lensMag * Math.exp(-km * km);
                    w += lensMag * geo.magSigma * HALF_SQRT_PI * erf(km);
                }
                x = w;
                if (geo.mode === 'wave') {
                    y = geo.amp * Math.sin(geo.k * w);
                    rot = Math.atan(geo.amp * geo.k * Math.cos(geo.k * w)) * 90 / Math.PI;
                } else if (geo.mode === 'arc' && geo.R) {
                    const phi = w / geo.R;
                    if (Math.abs(phi) > geo.limit) hidden = true;
                    x = geo.R * Math.sin(phi);
                    y = geo.sign * (geo.R * (1 - Math.cos(phi)) - geo.shift);
                    rot = geo.sign * phi * 180 / Math.PI;
                }
                dist = cursorActive ? near : Math.abs(x);
            }
            if (introRunning && !hidden) {
                const pos = clamp((x + half) / Math.max(1, L), 0, 1);
                const e = easeOut(clamp((elapsed - pos * INTRO_STAGGER) / INTRO_TIME, 0, 1));
                opacity *= e;
                y += (1 - e) * 14;
            }
            if (wantsActive && !hidden && dist < bestDist) {
                bestDist = dist;
                best = it;
            }
            if (!needItems) continue;
            const along = x - u;
            const t = hidden ? '' : `${cfg.vertical ? `translate3d(${y.toFixed(2)}px, ${along.toFixed(2)}px, 0px)` : `translate3d(${along.toFixed(2)}px, ${y.toFixed(2)}px, 0px)`}${rot ? ` rotate(${(cfg.vertical ? -rot : rot).toFixed(2)}deg)` : ''}`;
            write(it, 't', 'transform', t, it.el);
            write(it, 'o', 'opacity', hidden ? '0' : opacity > 0.999 ? '' : opacity.toFixed(3), it.el);
            write(it, 'v', 'visibility', hidden ? 'hidden' : '', it.el);
            write(it, 'z', 'zIndex', z, it.el);
            if (it.content) write(it, 's', 'transform', Math.abs(scale - 1) < 0.0005 ? '' : `scale(${scale.toFixed(4)})`, it.content);
            if (it.tip) {
                const lift = (scale - 1) * it.cross / 2;
                write(it, 'p', 'transform', Math.abs(lift) < 0.05 ? '' : cfg.vertical ? `translateX(${lift.toFixed(2)}px)` : `translateY(${lift.toFixed(2)}px)`, it.tip);
            }
        }
        const active = best && bestDist < Math.max(best.size, st.pitch) / 2 + 1 ? best : null;
        if (active !== st.active) {
            st.active?.el.removeAttribute('data-active');
            active?.el.setAttribute('data-active', '');
            st.active = active;
        }
    };
    const frame = (now)=>{
        st.raf = 0;
        if (st.destroyed || !st.geo || st.period <= 0) return;
        const cfg = config.current;
        const dt = st.last ? clamp((now - st.last) / 1000, 0, 0.1) : 0;
        st.last = now;
        const P = st.period;
        let busy = false;
        if (st.introStart === -1 && !st.introDone && st.visible) {
            if (cfg.intro && !st.reduced) {
                st.introStart = now;
            } else {
                st.introDone = true;
            }
            root.removeAttribute('data-intro');
        }
        if (st.introStart >= 0) {
            if ((now - st.introStart) / 1000 >= INTRO_TIME + INTRO_STAGGER) {
                st.introStart = -2;
                st.introDone = true;
            } else {
                busy = true;
            }
        }
        const travel = Math.sign(cfg.speed) || 1;
        const paused = st.focused || st.hovered && cfg.hoverValue !== undefined;
        const pausedSpeed = st.focused ? 0 : cfg.hoverValue ?? 0;
        let target = st.reduced ? 0 : paused ? pausedSpeed * travel * cfg.dirSign : cfg.speed * cfg.dirSign;
        if (cfg.scrollBoost > 0 && !st.reduced) {
            st.scrollVel *= Math.exp(-dt / 0.18);
            if (Math.abs(st.scrollVel) > 1) busy = true;
            target += clamp(st.scrollVel * cfg.scrollBoost, -3000, 3000) * travel * cfg.dirSign;
        }
        if (st.drag?.active) {
            busy = true;
        } else if (st.seek) {
            st.seek.t = Math.min(1, st.seek.t + dt / st.seek.dur);
            st.offset = st.seek.from + st.seek.delta * easeInOut(st.seek.t);
            st.velocity = 0;
            if (st.seek.t >= 1) st.seek = null;
            busy = true;
        } else if (st.move) {
            st.move.t = Math.min(1, st.move.t + dt / st.move.dur);
            st.offset = st.move.from + st.move.delta * easeInOut(st.move.t);
            st.velocity = 0;
            busy = true;
            if (st.move.t >= 1) {
                st.move = null;
                st.hold = stepTiming(paused ? pausedSpeed : cfg.speed).hold;
            }
        } else if (cfg.step && !st.reduced) {
            const speed = paused ? pausedSpeed : cfg.speed;
            st.velocity = 0;
            if (speed) {
                busy = true;
                st.hold -= dt;
                if (st.hold <= 0) {
                    const dir = Math.sign(speed) * cfg.dirSign;
                    startMove(snapTarget(st.offset, dir), stepTiming(speed).move);
                }
            }
        } else {
            const tau = st.glide ? GLIDE_TAU : SMOOTH_TAU;
            st.velocity += (target - st.velocity) * (1 - Math.exp(-dt / tau));
            if (st.glide && Math.abs(st.velocity - target) < 2) st.glide = false;
            if (Math.abs(st.velocity - target) < 0.01) st.velocity = target;
            st.offset += st.velocity * dt;
            if (st.velocity !== 0 || target !== 0) busy = true;
        }
        if (!st.focused && !st.seek && !st.drag?.active) {
            const wrapped = (st.offset % P + P) % P;
            if (st.move) st.move.from += wrapped - st.offset;
            st.offset = wrapped;
        }
        const wantMag = cfg.magnify > 0 && st.pointerInside && !st.reduced ? 1 : 0;
        if (st.mag !== wantMag) {
            st.mag += (wantMag - st.mag) * (1 - Math.exp(-dt / (wantMag ? 0.12 : 0.25)));
            if (Math.abs(wantMag - st.mag) < 0.002) st.mag = wantMag;
            busy = true;
        }
        const pu = st.mag > 0 ? pointerU() : null;
        if (pu !== null) {
            if (!st.magReady) {
                st.magU = pu;
                st.magReady = true;
            }
            const next = st.magU + (pu - st.magU) * (1 - Math.exp(-dt / 0.06));
            if (Math.abs(next - pu) > 0.05) busy = true;
            st.magU = Math.abs(next - pu) > 0.05 ? next : pu;
        } else if (st.mag === 0) {
            st.magReady = false;
        }
        render(now);
        if (busy && st.visible && !st.destroyed) st.raf = requestAnimationFrame(frame);
    };
    const wake = ()=>{
        if (st.raf || st.destroyed || !st.visible) return;
        st.last = 0;
        st.raf = requestAnimationFrame(frame);
    };
    const local = (e)=>{
        const r = root.getBoundingClientRect();
        const k = root.offsetWidth ? r.width / root.offsetWidth || 1 : 1;
        return [
            (e.clientX - r.left) / k,
            (e.clientY - r.top) / k
        ];
    };
    const dragScale = ()=>{
        const geo = st.geo;
        if (!geo) return 1;
        if (geo.mode === 'orbit') return geo.C / (2 * Math.PI * geo.R * geo.pf);
        const pu = pointerU();
        if (pu === null || geo.focus <= 0) return 1;
        const kf = pu / geo.focusSigma;
        return 1 / (1 + geo.focus * Math.exp(-kf * kf));
    };
    const onEnter = (e)=>{
        st.hovered = true;
        if (e.pointerType !== 'touch') {
            st.pointerInside = true;
            st.pointer = local(e);
        }
        wake();
    };
    const onLeave = ()=>{
        st.hovered = false;
        st.pointerInside = false;
        wake();
    };
    const onDown = (e)=>{
        st.pressedAt = performance.now();
        if (!config.current.draggable || e.pointerType === 'mouse' && e.button !== 0) return;
        const [x, y] = local(e);
        if (e.pointerType !== 'touch') st.pointer = [
            x,
            y
        ];
        st.drag = {
            id: e.pointerId,
            x,
            y,
            active: false,
            samples: [],
            scale: dragScale(),
            anchor: 0,
            offset: 0
        };
    };
    const onMove = (e)=>{
        const cfg = config.current;
        if (e.pointerType !== 'touch') {
            st.pointer = local(e);
            st.pointerInside = true;
        }
        const d = st.drag;
        if (d && e.pointerId === d.id) {
            const [x, y] = local(e);
            const along = cfg.vertical ? y - d.y : x - d.x;
            const across = cfg.vertical ? x - d.x : y - d.y;
            if (!d.active) {
                if (Math.abs(along) < DRAG_THRESHOLD) return wake();
                if (Math.abs(across) > Math.abs(along)) {
                    st.drag = null;
                    return wake();
                }
                d.active = true;
                d.anchor = along;
                d.offset = st.offset;
                st.move = null;
                st.seek = null;
                st.glide = false;
                st.velocity = 0;
                try {
                    root.setPointerCapture(e.pointerId);
                } catch  {}
                root.setAttribute('data-dragging', '');
            }
            const next = d.offset - (along - d.anchor) * d.scale;
            const P = st.period || 1;
            st.offset = (next % P + P) % P;
            d.offset += st.offset - next;
            const now = performance.now();
            d.samples.push([
                now,
                along
            ]);
            while(d.samples.length > 2 && now - d.samples[0][0] > 100)d.samples.shift();
        }
        wake();
    };
    const endDrag = (e, cancelled)=>{
        const d = st.drag;
        if (!d || e.pointerId !== d.id) return;
        st.drag = null;
        if (!d.active) return;
        root.removeAttribute('data-dragging');
        try {
            root.releasePointerCapture(e.pointerId);
        } catch  {}
        const cfg = config.current;
        const now = performance.now();
        st.suppressUntil = now + 400;
        let v = 0;
        const s = d.samples;
        if (!cancelled && s.length > 1) {
            const [t0, a0] = s[0];
            const [t1, a1] = s[s.length - 1];
            if (t1 > t0 && now - t1 < 80) v = clamp(-(a1 - a0) / (t1 - t0) * 1000 * d.scale, -MAX_FLING, MAX_FLING);
        }
        if (cfg.step && !st.reduced) {
            const target = nearestSnap(st.offset + v * 0.35);
            startMove(target, clamp(0.3 + Math.abs(target - st.offset) / 1800, 0.3, 0.8));
            st.velocity = 0;
        } else {
            st.velocity = v;
            st.glide = Math.abs(v) > 30;
        }
        wake();
    };
    const onUp = (e)=>endDrag(e, false);
    const onCancel = (e)=>endDrag(e, true);
    const onClick = (e)=>{
        if (performance.now() < st.suppressUntil) {
            e.preventDefault();
            e.stopPropagation();
            st.suppressUntil = 0;
        }
    };
    const onDragStart = (e)=>{
        if (config.current.draggable) e.preventDefault();
    };
    const onFocusIn = (e)=>{
        const target = e.target;
        if (performance.now() - st.pressedAt < 800) return;
        st.focused = true;
        const it = st.items.find((item)=>item.el.contains(target));
        if (it && st.geo) {
            const u = -st.offset - st.geo.lead + it.center - st.length / 2;
            const comfortable = st.geo.mode === 'orbit' ? 1 : Math.max(0, st.length / 2 - it.size);
            if (Math.abs(u) > comfortable) {
                st.move = null;
                st.seek = {
                    from: st.offset,
                    delta: u,
                    t: 0,
                    dur: clamp(0.35 + Math.abs(u) / 2000, 0.35, 0.8)
                };
            }
        }
        wake();
    };
    const onFocusOut = (e)=>{
        if (root.contains(e.relatedTarget)) return;
        st.focused = false;
        wake();
    };
    const onRootScroll = ()=>{
        if (root.scrollLeft || root.scrollTop) {
            root.scrollLeft = 0;
            root.scrollTop = 0;
        }
    };
    const onScroll = ()=>{
        const now = performance.now();
        const y = window.scrollY;
        if (st.scrollT && now > st.scrollT) {
            const v = (y - st.scrollY) / (now - st.scrollT) * 1000;
            st.scrollVel += (clamp(v, -6000, 6000) - st.scrollVel) * 0.5;
        }
        st.scrollY = y;
        st.scrollT = now;
        if (config.current.scrollBoost > 0) wake();
    };
    const onMotion = ()=>{
        st.reduced = !!query?.matches;
        wake();
    };
    root.addEventListener('pointerenter', onEnter);
    root.addEventListener('pointerleave', onLeave);
    root.addEventListener('pointerdown', onDown);
    root.addEventListener('pointermove', onMove);
    root.addEventListener('pointerup', onUp);
    root.addEventListener('pointercancel', onCancel);
    root.addEventListener('lostpointercapture', onCancel);
    root.addEventListener('click', onClick, true);
    root.addEventListener('dragstart', onDragStart);
    root.addEventListener('focusin', onFocusIn);
    root.addEventListener('focusout', onFocusOut);
    root.addEventListener('scroll', onRootScroll);
    window.addEventListener('scroll', onScroll, {
        passive: true
    });
    query?.addEventListener?.('change', onMotion);
    let resizeObserver = null;
    const observed = new Set();
    const refresh = ()=>{
        collect();
        measure();
        if (resizeObserver) {
            const first = track.children[0];
            for (const el of [
                root,
                first
            ]){
                if (el && !observed.has(el)) {
                    resizeObserver.observe(el);
                    observed.add(el);
                }
            }
        }
        st.last = 0;
        if (st.raf) cancelAnimationFrame(st.raf);
        st.raf = 0;
        if (st.geo && st.period > 0) frame(performance.now());
    };
    if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(()=>{
            measure();
            if (st.geo && st.period > 0) render(performance.now());
            wake();
        });
    } else {
        window.addEventListener('resize', refresh);
    }
    let intersection = null;
    if (typeof IntersectionObserver !== 'undefined') {
        intersection = new IntersectionObserver((entries)=>{
            const entry = entries[entries.length - 1];
            st.visible = entry.isIntersecting;
            if (st.visible) wake();
        }, {
            threshold: 0.1
        });
        intersection.observe(root);
    }
    const onVisibility = ()=>{
        if (!document.hidden) wake();
    };
    document.addEventListener('visibilitychange', onVisibility);
    const destroy = ()=>{
        st.destroyed = true;
        if (st.raf) cancelAnimationFrame(st.raf);
        root.removeEventListener('pointerenter', onEnter);
        root.removeEventListener('pointerleave', onLeave);
        root.removeEventListener('pointerdown', onDown);
        root.removeEventListener('pointermove', onMove);
        root.removeEventListener('pointerup', onUp);
        root.removeEventListener('pointercancel', onCancel);
        root.removeEventListener('lostpointercapture', onCancel);
        root.removeEventListener('click', onClick, true);
        root.removeEventListener('dragstart', onDragStart);
        root.removeEventListener('focusin', onFocusIn);
        root.removeEventListener('focusout', onFocusOut);
        root.removeEventListener('scroll', onRootScroll);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', refresh);
        document.removeEventListener('visibilitychange', onVisibility);
        query?.removeEventListener?.('change', onMotion);
        resizeObserver?.disconnect();
        intersection?.disconnect();
    };
    return {
        refresh,
        wake,
        destroy,
        state: st
    };
};
const LogoLoop = /*#__PURE__*/ _s((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["memo"])(_c = _s(({ logos, speed = 120, direction = 'left', width = '100%', logoHeight = 28, gap = 32, pauseOnHover, hoverSpeed, fadeOut = true, fadeOutWidth = 0.12, scaleOnHover = false, layout = 'line', bend = 0.5, focus = 0, magnify = 0, tiltX = 0, tiltY = 0, step = false, muted = 0, labels = 'none', draggable = true, scrollBoost = 0, intro = true, renderItem, ariaLabel = 'Partner logos', className, style })=>{
    _s();
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const trackRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const engineRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [{ copies, primary }, setLayout] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        copies: 3,
        primary: 1
    });
    const [introPending] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(intro);
    const vertical = direction === 'up' || direction === 'down';
    const config = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({});
    config.current = {
        speed,
        dirSign: (vertical ? direction === 'up' : direction !== 'right') ? 1 : -1,
        hoverValue: hoverSpeed !== undefined ? hoverSpeed : pauseOnHover === false ? undefined : 0,
        vertical,
        layout,
        bend,
        focus,
        magnify,
        tiltX,
        tiltY,
        step,
        draggable,
        scrollBoost,
        intro,
        scaleOnHover,
        labels,
        links: logos.some((item)=>item.href)
    };
    useIsomorphicLayoutEffect({
        "LogoLoop.useIsomorphicLayoutEffect": ()=>{
            const engine = createEngine(rootRef.current, trackRef.current, config, setLayout);
            engineRef.current = engine;
            return ({
                "LogoLoop.useIsomorphicLayoutEffect": ()=>{
                    engine.destroy();
                    engineRef.current = null;
                }
            })["LogoLoop.useIsomorphicLayoutEffect"];
        }
    }["LogoLoop.useIsomorphicLayoutEffect"], []);
    useIsomorphicLayoutEffect({
        "LogoLoop.useIsomorphicLayoutEffect": ()=>{
            engineRef.current?.refresh();
        }
    }["LogoLoop.useIsomorphicLayoutEffect"], [
        copies,
        primary,
        logos,
        vertical,
        logoHeight,
        gap,
        labels,
        layout,
        bend,
        focus,
        magnify,
        tiltX,
        tiltY,
        scaleOnHover
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LogoLoop.useEffect": ()=>{
            engineRef.current?.wake();
        }
    }["LogoLoop.useEffect"]);
    const amount = clamp(muted, 0, 1);
    const isMuted = amount > 0;
    const lists = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "LogoLoop.useMemo[lists]": ()=>{
            const itemClass = cx('group/item relative flex-none text-[length:var(--logoloop-logoHeight)] leading-none group-data-[intro]/loop:opacity-0', vertical ? 'mb-[var(--logoloop-gap)]' : 'mr-[var(--logoloop-gap)]');
            const contentClass = {
                "LogoLoop.useMemo[lists].contentClass": (item)=>cx('inline-flex items-center rounded text-inherit no-underline transition-[opacity,filter,color] duration-[350ms] ease-[ease] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current motion-reduce:transition-none', labels === 'below' ? 'flex-col gap-[calc(var(--logoloop-logoHeight)*0.22)]' : 'gap-[calc(var(--logoloop-logoHeight)*0.3)]', isMuted && '[filter:grayscale(var(--logoloop-gray))] opacity-[var(--logoloop-dim)] group-hover/item:[filter:none] group-hover/item:opacity-100 group-focus-within/item:[filter:none] group-focus-within/item:opacity-100 group-data-[active]/item:[filter:none] group-data-[active]/item:opacity-100', item.hoverColor && 'group-hover/item:text-[var(--logoloop-item-color)] group-focus-within/item:text-[var(--logoloop-item-color)] group-data-[active]/item:text-[var(--logoloop-item-color)]', !isMuted && !item.hoverColor && !!item.href && 'hover:opacity-80')
            }["LogoLoop.useMemo[lists].contentClass"];
            const zoomClass = cx('transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none', scaleOnHover && 'group-hover/item:scale-120');
            const labelClass = labels === 'below' ? 'whitespace-nowrap text-[length:max(11px,calc(var(--logoloop-logoHeight)*0.26))] font-medium leading-[1.2] opacity-[0.72]' : 'whitespace-nowrap text-[length:max(12px,calc(var(--logoloop-logoHeight)*0.5))] font-semibold leading-[1.2] tracking-[-0.01em]';
            const tipClass = cx('pointer-events-none absolute whitespace-nowrap text-[length:max(11px,calc(var(--logoloop-logoHeight)*0.26))] font-medium leading-[1.2] opacity-0 transition-[opacity,translate] duration-[250ms] ease-[ease] motion-reduce:transition-none group-hover/item:opacity-80 group-focus-within/item:opacity-80 group-data-[active]/item:opacity-80', vertical ? 'left-full top-1/2 ml-[calc(var(--logoloop-logoHeight)*0.25)] [translate:4px_-50%] group-hover/item:[translate:0_-50%] group-focus-within/item:[translate:0_-50%] group-data-[active]/item:[translate:0_-50%]' : 'left-1/2 top-full mt-[calc(var(--logoloop-logoHeight)*0.2)] [translate:-50%_4px] group-hover/item:[translate:-50%_0] group-focus-within/item:[translate:-50%_0] group-data-[active]/item:[translate:-50%_0]');
            return Array.from({
                length: copies
            }, {
                "LogoLoop.useMemo[lists]": (_, copyIndex)=>{
                    const isPrimary = copyIndex === primary;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: cx('m-0 flex list-none items-center p-0', vertical && 'flex-col'),
                        role: "list",
                        "aria-hidden": isPrimary ? undefined : true,
                        children: logos.map({
                            "LogoLoop.useMemo[lists]": (item, itemIndex)=>{
                                const key = `${copyIndex}-${itemIndex}`;
                                const isNode = 'node' in item;
                                const visual = renderItem ? renderItem(item, key) : isNode ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: cx('inline-flex items-center', zoomClass),
                                    "aria-hidden": !!item.href && !item.ariaLabel,
                                    children: item.node
                                }, void 0, false, {
                                    fileName: "[project]/src/components/LogoLoop.tsx",
                                    lineNumber: 1216,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    className: cx('pointer-events-none block h-[var(--logoloop-logoHeight)] w-auto object-contain [-webkit-user-drag:none] [image-rendering:-webkit-optimize-contrast]', zoomClass),
                                    src: item.src,
                                    srcSet: item.srcSet,
                                    sizes: item.sizes,
                                    width: item.width,
                                    height: item.height,
                                    alt: item.alt ?? '',
                                    title: item.title,
                                    loading: "lazy",
                                    decoding: "async",
                                    draggable: false
                                }, void 0, false, {
                                    fileName: "[project]/src/components/LogoLoop.tsx",
                                    lineNumber: 1223,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0));
                                const text = (labels === 'inline' || labels === 'below') && item.title ? item.title : null;
                                const inner = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        visual,
                                        text && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: labelClass,
                                            "aria-hidden": !isNode && !!item.alt,
                                            children: text
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/LogoLoop.tsx",
                                            lineNumber: 1245,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/LogoLoop.tsx",
                                    lineNumber: 1242,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0));
                                const name = isNode ? item.ariaLabel ?? item.title : item.alt ?? item.title;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: itemClass,
                                    role: "listitem",
                                    "data-color": item.hoverColor ? '' : undefined,
                                    style: item.hoverColor ? {
                                        '--logoloop-item-color': item.hoverColor
                                    } : undefined,
                                    children: [
                                        item.href ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            className: contentClass(item),
                                            href: item.href,
                                            "aria-label": name || 'logo link',
                                            target: "_blank",
                                            rel: "noreferrer noopener",
                                            draggable: false,
                                            tabIndex: isPrimary ? undefined : -1,
                                            children: inner
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/LogoLoop.tsx",
                                            lineNumber: 1263,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: contentClass(item),
                                            children: inner
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/LogoLoop.tsx",
                                            lineNumber: 1275,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        labels === 'hover' && item.title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: tipClass,
                                            "aria-hidden": "true",
                                            children: item.title
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/LogoLoop.tsx",
                                            lineNumber: 1278,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, key, true, {
                                    fileName: "[project]/src/components/LogoLoop.tsx",
                                    lineNumber: 1253,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0));
                            }
                        }["LogoLoop.useMemo[lists]"])
                    }, copyIndex, false, {
                        fileName: "[project]/src/components/LogoLoop.tsx",
                        lineNumber: 1204,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0));
                }
            }["LogoLoop.useMemo[lists]"]);
        }
    }["LogoLoop.useMemo[lists]"], [
        copies,
        primary,
        logos,
        renderItem,
        labels,
        vertical,
        scaleOnHover,
        isMuted
    ]);
    const mask = fadeOut ? fadeMask(fadeOutWidth, vertical) : undefined;
    const containerStyle = {
        width: vertical ? toCssLength(width) === '100%' ? undefined : toCssLength(width) : toCssLength(width) ?? '100%',
        '--logoloop-gap': `${gap}px`,
        '--logoloop-logoHeight': `${logoHeight}px`,
        ...amount > 0 && {
            '--logoloop-gray': Math.min(1, amount * 2).toFixed(3),
            '--logoloop-dim': (1 - amount * 0.6).toFixed(3)
        },
        ...mask && {
            WebkitMaskImage: mask,
            maskImage: mask
        },
        ...style
    };
    const rootClassName = cx('group/loop relative overflow-hidden [-webkit-tap-highlight-color:transparent]', vertical ? 'inline-block h-full px-[var(--logoloop-pad)]' : 'py-[var(--logoloop-pad)]', draggable && 'cursor-grab data-[dragging]:cursor-grabbing [&[data-dragging]_*]:cursor-grabbing', draggable && (vertical ? '[touch-action:pan-x_pinch-zoom]' : '[touch-action:pan-y_pinch-zoom]'), className);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: rootRef,
        className: rootClassName,
        style: containerStyle,
        role: "region",
        "aria-label": ariaLabel,
        "data-intro": introPending ? '' : undefined,
        "data-draggable": draggable ? '' : undefined,
        "data-muted": amount > 0 ? '' : undefined,
        "data-labels": labels !== 'none' ? labels : undefined,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: cx('relative z-0 flex select-none will-change-transform [-webkit-user-select:none]', vertical ? 'h-max w-full flex-col' : 'w-max'),
            ref: trackRef,
            children: lists
        }, void 0, false, {
            fileName: "[project]/src/components/LogoLoop.tsx",
            lineNumber: 1328,
            columnNumber: 9
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/LogoLoop.tsx",
        lineNumber: 1317,
        columnNumber: 7
    }, ("TURBOPACK compile-time value", void 0));
}, "FhzUyEr7/o/8RLqDVmLV6grh9Cw=", false, function() {
    return [
        useIsomorphicLayoutEffect,
        useIsomorphicLayoutEffect
    ];
})), "FhzUyEr7/o/8RLqDVmLV6grh9Cw=", false, function() {
    return [
        useIsomorphicLayoutEffect,
        useIsomorphicLayoutEffect
    ];
});
_c1 = LogoLoop;
LogoLoop.displayName = 'LogoLoop';
const __TURBOPACK__default__export__ = LogoLoop;
var _c, _c1;
__turbopack_context__.k.register(_c, "LogoLoop$memo");
__turbopack_context__.k.register(_c1, "LogoLoop");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ScrollStack.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ScrollStackItem",
    ()=>ScrollStackItem,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const resolveOffset = (value, size)=>{
    if (typeof value === 'number') return value;
    const text = String(value).trim();
    if (text.endsWith('%')) return parseFloat(text) / 100 * size;
    return parseFloat(text) || 0;
};
const toLength = (value)=>typeof value === 'number' ? `${value}px` : value;
const scrollsInside = (node, stop, delta)=>{
    for(let element = node; element && element !== stop; element = element.parentElement){
        if (element.scrollHeight <= element.clientHeight + 1) continue;
        const overflow = getComputedStyle(element).overflowY;
        if (overflow !== 'auto' && overflow !== 'scroll') continue;
        if (delta > 0 ? element.scrollTop + element.clientHeight < element.scrollHeight - 1 : element.scrollTop > 0) {
            return true;
        }
    }
    return false;
};
const CARD_SHADOW = [
    '0 0 0 1px light-dark(rgb(0 0 0 / 0.06), rgb(255 255 255 / 0.08))',
    '0 -12px 40px -16px rgb(0 0 0 / 0.35)',
    '0 24px 48px -24px rgb(0 0 0 / 0.4)'
].join(', ');
const ScrollStackItem = ({ children, itemClassName = '', style })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `relative box-border h-80 w-full origin-top rounded-[28px] p-10 [background:light-dark(#ffffff,#18181b)] [color:light-dark(#18181b,#fafafa)] will-change-transform ${itemClassName}`.trim(),
        style: {
            boxShadow: CARD_SHADOW,
            ...style
        },
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                className: "pointer-events-none absolute inset-0 rounded-[inherit] bg-black opacity-[var(--scroll-stack-dim,0)]"
            }, void 0, false, {
                fileName: "[project]/src/components/ScrollStack.tsx",
                lineNumber: 79,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ScrollStack.tsx",
        lineNumber: 74,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
_c = ScrollStackItem;
const ScrollStack = ({ children, className = '', itemDistance = 100, itemStackDistance = 24, stackPosition = '15%', itemScale = 0.05, baseScale = 0.8, dimAmount = 0.2, blurAmount = 0, tiltAmount = 0, rotationAmount = 0, holdDistance = 200, smoothScroll = true, snap = false, useWindowScroll = false, onStackComplete })=>{
    _s();
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const innerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const endRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const settingsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const scheduleRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const items = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Children"].toArray(children);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "ScrollStack.useLayoutEffect": ()=>{
            settingsRef.current = {
                itemDistance,
                itemStackDistance,
                stackPosition,
                itemScale,
                baseScale,
                dimAmount,
                blurAmount,
                tiltAmount,
                rotationAmount,
                holdDistance,
                smoothScroll,
                snap,
                onStackComplete
            };
            scheduleRef.current?.();
        }
    }["ScrollStack.useLayoutEffect"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "ScrollStack.useLayoutEffect": ()=>{
            const root = rootRef.current;
            const inner = innerRef.current;
            const end = endRef.current;
            if (!root || !inner || !end) return undefined;
            const windowed = useWindowScroll;
            const target = windowed ? window : root;
            const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
            const cache = new Map();
            let frame = 0;
            let glide = 0;
            let rest = 0;
            let complete = false;
            let gliding = false;
            let pressed = false;
            let current = 0;
            let goal = 0;
            let written = 0;
            let last = 0;
            let points = [];
            let reach = 0;
            const readScroll = {
                "ScrollStack.useLayoutEffect.readScroll": ()=>windowed ? window.scrollY : root.scrollTop
            }["ScrollStack.useLayoutEffect.readScroll"];
            const maxScroll = {
                "ScrollStack.useLayoutEffect.maxScroll": ()=>windowed ? document.documentElement.scrollHeight - window.innerHeight : root.scrollHeight - root.clientHeight
            }["ScrollStack.useLayoutEffect.maxScroll"];
            const writeScroll = {
                "ScrollStack.useLayoutEffect.writeScroll": (value)=>{
                    written = value;
                    target.scrollTo({
                        top: value,
                        behavior: 'instant'
                    });
                }
            }["ScrollStack.useLayoutEffect.writeScroll"];
            const write = {
                "ScrollStack.useLayoutEffect.write": (key, value, apply)=>{
                    if (cache.get(key) === value) return false;
                    cache.set(key, value);
                    apply(value);
                    return true;
                }
            }["ScrollStack.useLayoutEffect.write"];
            const update = {
                "ScrollStack.useLayoutEffect.update": ()=>{
                    frame = 0;
                    const settings = settingsRef.current;
                    const slots = Array.from(inner.children).filter({
                        "ScrollStack.useLayoutEffect.update.slots": (child)=>child.hasAttribute('data-stack-slot')
                    }["ScrollStack.useLayoutEffect.update.slots"]);
                    if (!settings || !slots.length) return;
                    const viewHeight = windowed ? window.innerHeight : root.clientHeight;
                    const viewTop = windowed ? 0 : root.getBoundingClientRect().top + root.clientTop;
                    const stackTop = resolveOffset(settings.stackPosition, viewHeight);
                    const offset = settings.itemStackDistance;
                    const heights = slots.map({
                        "ScrollStack.useLayoutEffect.update.heights": (slot)=>slot.offsetHeight
                    }["ScrollStack.useLayoutEffect.update.heights"]);
                    const tops = slots.map({
                        "ScrollStack.useLayoutEffect.update.tops": (slot)=>slot.getBoundingClientRect().top
                    }["ScrollStack.useLayoutEffect.update.tops"]);
                    const lastPin = stackTop + (slots.length - 1) * offset;
                    const padTop = windowed ? 0 : stackTop;
                    const endHeight = settings.holdDistance + (windowed ? 0 : Math.max(0, viewHeight - lastPin - heights[heights.length - 1]));
                    let moved = write('padTop', padTop, {
                        "ScrollStack.useLayoutEffect.update.moved": (value)=>{
                            inner.style.paddingTop = `${value}px`;
                        }
                    }["ScrollStack.useLayoutEffect.update.moved"]);
                    moved = write('endHeight', endHeight, {
                        "ScrollStack.useLayoutEffect.update": (value)=>{
                            end.style.height = `${value}px`;
                        }
                    }["ScrollStack.useLayoutEffect.update"]) || moved;
                    let flow = inner.getBoundingClientRect().top - viewTop + readScroll() + padTop;
                    points = heights.map({
                        "ScrollStack.useLayoutEffect.update": (height, i)=>{
                            const point = flow - stackTop - i * offset;
                            flow += height + settings.itemDistance;
                            return point;
                        }
                    }["ScrollStack.useLayoutEffect.update"]);
                    reach = Math.max(40, (heights[0] + settings.itemDistance - offset) / 2);
                    const depths = slots.map({
                        "ScrollStack.useLayoutEffect.update.depths": ()=>0
                    }["ScrollStack.useLayoutEffect.update.depths"]);
                    let lastCover = 0;
                    for(let j = 1; j < slots.length; j++){
                        const pinBefore = viewTop + stackTop + (j - 1) * offset;
                        const start = pinBefore + heights[j - 1];
                        const span = Math.max(1, start - pinBefore - offset);
                        const cover = Math.min(1, Math.max(0, (start - tops[j]) / span));
                        for(let i = 0; i < j; i++)depths[i] += cover;
                        lastCover = cover;
                    }
                    const dimStep = Math.min(Math.max(settings.dimAmount, 0), 1);
                    slots.forEach({
                        "ScrollStack.useLayoutEffect.update": (slot, i)=>{
                            const card = slot.firstElementChild;
                            if (!card) return;
                            const depth = depths[i];
                            const lean = Math.min(depth, 1);
                            const scale = Math.max(Math.min(settings.baseScale, 1), 1 - depth * settings.itemScale);
                            const tilt = -lean * settings.tiltAmount;
                            const turn = lean * settings.rotationAmount * (i % 2 ? -1 : 1);
                            const blur = depth * settings.blurAmount;
                            const dim = 1 - Math.pow(1 - dimStep, depth);
                            const transform = depth < 0.0005 ? '' : `perspective(1200px) rotateX(${tilt.toFixed(2)}deg) rotate(${turn.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
                            write(`transform${i}`, transform, {
                                "ScrollStack.useLayoutEffect.update": (value)=>{
                                    card.style.transform = value;
                                }
                            }["ScrollStack.useLayoutEffect.update"]);
                            write(`filter${i}`, blur > 0.01 ? `blur(${blur.toFixed(2)}px)` : '', {
                                "ScrollStack.useLayoutEffect.update": (value)=>{
                                    card.style.filter = value;
                                }
                            }["ScrollStack.useLayoutEffect.update"]);
                            write(`dim${i}`, dim.toFixed(3), {
                                "ScrollStack.useLayoutEffect.update": (value)=>{
                                    card.style.setProperty('--scroll-stack-dim', value);
                                }
                            }["ScrollStack.useLayoutEffect.update"]);
                        }
                    }["ScrollStack.useLayoutEffect.update"]);
                    const done = slots.length > 1 && lastCover >= 0.999;
                    if (done !== complete) {
                        complete = done;
                        if (done) settings.onStackComplete?.();
                    }
                    if (moved) schedule();
                }
            }["ScrollStack.useLayoutEffect.update"];
            const schedule = {
                "ScrollStack.useLayoutEffect.schedule": ()=>{
                    if (!frame) frame = requestAnimationFrame(update);
                }
            }["ScrollStack.useLayoutEffect.schedule"];
            const step = {
                "ScrollStack.useLayoutEffect.step": (now)=>{
                    const dt = Math.min(0.05, (now - last) / 1000);
                    last = now;
                    if (Math.abs(readScroll() - written) > 2) {
                        gliding = false;
                        glide = 0;
                        settleSoon();
                        return;
                    }
                    current += (goal - current) * (1 - Math.pow(0.9, dt * 60));
                    if (Math.abs(goal - current) < 0.5) current = goal;
                    writeScroll(current);
                    if (current === goal) {
                        gliding = false;
                        glide = 0;
                        settleSoon();
                        return;
                    }
                    glide = requestAnimationFrame(step);
                }
            }["ScrollStack.useLayoutEffect.step"];
            const glideTo = {
                "ScrollStack.useLayoutEffect.glideTo": (value)=>{
                    goal = Math.min(Math.max(value, 0), maxScroll());
                    if (motion.matches) {
                        writeScroll(goal);
                        return;
                    }
                    if (gliding) return;
                    gliding = true;
                    current = readScroll();
                    written = current;
                    last = performance.now();
                    glide = requestAnimationFrame(step);
                }
            }["ScrollStack.useLayoutEffect.glideTo"];
            const settle = {
                "ScrollStack.useLayoutEffect.settle": ()=>{
                    rest = 0;
                    if (!settingsRef.current?.snap || gliding || pressed || !points.length) return;
                    const now = readScroll();
                    const nearest = points.reduce({
                        "ScrollStack.useLayoutEffect.settle.nearest": (best, point)=>Math.abs(point - now) < Math.abs(best - now) ? point : best
                    }["ScrollStack.useLayoutEffect.settle.nearest"]);
                    const gap = Math.abs(nearest - now);
                    if (gap > 1 && gap < reach) glideTo(nearest);
                }
            }["ScrollStack.useLayoutEffect.settle"];
            const settleSoon = {
                "ScrollStack.useLayoutEffect.settleSoon": ()=>{
                    window.clearTimeout(rest);
                    rest = window.setTimeout(settle, 140);
                }
            }["ScrollStack.useLayoutEffect.settleSoon"];
            const onScroll = {
                "ScrollStack.useLayoutEffect.onScroll": ()=>{
                    schedule();
                    if (!gliding) settleSoon();
                }
            }["ScrollStack.useLayoutEffect.onScroll"];
            const onWheel = {
                "ScrollStack.useLayoutEffect.onWheel": (input)=>{
                    const event = input;
                    if (!settingsRef.current?.smoothScroll || motion.matches || event.defaultPrevented || event.ctrlKey) return;
                    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
                    const page = windowed ? window.innerHeight : root.clientHeight;
                    const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? page : 1);
                    if (!delta || scrollsInside(event.target, windowed ? document.body : root, delta)) return;
                    const base = gliding ? goal : readScroll();
                    if (delta < 0 && base <= 0 || delta > 0 && base >= maxScroll() - 0.5) return;
                    event.preventDefault();
                    window.clearTimeout(rest);
                    glideTo(base + delta);
                }
            }["ScrollStack.useLayoutEffect.onWheel"];
            const onPress = {
                "ScrollStack.useLayoutEffect.onPress": ()=>{
                    pressed = true;
                    window.clearTimeout(rest);
                }
            }["ScrollStack.useLayoutEffect.onPress"];
            const onRelease = {
                "ScrollStack.useLayoutEffect.onRelease": ()=>{
                    if (!pressed) return;
                    pressed = false;
                    settleSoon();
                }
            }["ScrollStack.useLayoutEffect.onRelease"];
            const observer = new ResizeObserver(schedule);
            observer.observe(root);
            observer.observe(inner);
            target.addEventListener('scroll', onScroll, {
                passive: true
            });
            target.addEventListener('wheel', onWheel, {
                passive: false
            });
            target.addEventListener('pointerdown', onPress, {
                passive: true
            });
            window.addEventListener('pointerup', onRelease, {
                passive: true
            });
            window.addEventListener('pointercancel', onRelease, {
                passive: true
            });
            window.addEventListener('resize', schedule);
            scheduleRef.current = schedule;
            update();
            return ({
                "ScrollStack.useLayoutEffect": ()=>{
                    cancelAnimationFrame(frame);
                    cancelAnimationFrame(glide);
                    window.clearTimeout(rest);
                    observer.disconnect();
                    target.removeEventListener('scroll', onScroll);
                    target.removeEventListener('wheel', onWheel);
                    target.removeEventListener('pointerdown', onPress);
                    window.removeEventListener('pointerup', onRelease);
                    window.removeEventListener('pointercancel', onRelease);
                    window.removeEventListener('resize', schedule);
                    scheduleRef.current = null;
                }
            })["ScrollStack.useLayoutEffect"];
        }
    }["ScrollStack.useLayoutEffect"], [
        useWindowScroll
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: rootRef,
        className: `relative w-full ${useWindowScroll ? '' : 'h-full overflow-x-hidden overflow-y-auto'} ${className}`.trim(),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: innerRef,
            className: "relative px-[clamp(1rem,6%,5rem)]",
            children: [
                items.map((child, index)=>{
                    const gap = itemDistance - (items.length - index) * itemStackDistance;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            index > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "aria-hidden": "true",
                                style: {
                                    height: Math.max(0, gap),
                                    marginTop: Math.min(0, gap)
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/ScrollStack.tsx",
                                lineNumber: 370,
                                columnNumber: 17
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                "data-stack-slot": "",
                                className: "sticky",
                                style: {
                                    top: `calc(${toLength(stackPosition)} + ${index * itemStackDistance}px)`,
                                    marginBottom: (items.length - 1 - index) * itemStackDistance,
                                    zIndex: index + 1
                                },
                                children: child
                            }, void 0, false, {
                                fileName: "[project]/src/components/ScrollStack.tsx",
                                lineNumber: 372,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isValidElement"])(child) ? child.key ?? index : index, true, {
                        fileName: "[project]/src/components/ScrollStack.tsx",
                        lineNumber: 368,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0));
                }),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    ref: endRef,
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/src/components/ScrollStack.tsx",
                    lineNumber: 386,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/ScrollStack.tsx",
            lineNumber: 364,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/ScrollStack.tsx",
        lineNumber: 360,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(ScrollStack, "4Uof1omff6qX7FkdIqZ12ShFOts=");
_c1 = ScrollStack;
const __TURBOPACK__default__export__ = ScrollStack;
var _c, _c1;
__turbopack_context__.k.register(_c, "ScrollStackItem");
__turbopack_context__.k.register(_c1, "ScrollStack");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/TextLoop.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
const VIEW_W = 1200;
const VIEW_H = 520;
const CX = VIEW_W / 2;
const CY = VIEW_H / 2;
const EDGE_PAD = 6;
const FADE_STEPS = 8;
const MAX_FLING = 2600;
const MAX_BOOST = 1600;
const useIsomorphicLayoutEffect = ("TURBOPACK compile-time truthy", 1) ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"] : "TURBOPACK unreachable";
const smootherstep = (t)=>t * t * t * (t * (t * 6 - 15) + 10);
const clamp = (v, min, max)=>Math.min(max, Math.max(min, v));
const wrap = (v, length)=>(v % length + length) % length;
const circleRadius = (curviness, ribbonWidth)=>Math.min(90 + Math.max(0, curviness) * 0.95, Math.max(20, CY - Math.max(0, ribbonWidth) / 2 - EDGE_PAD));
const buildPath = (shape, curviness, ribbonWidth, mirrored = false)=>{
    const c = Math.max(0, curviness);
    const room = Math.max(20, CY - Math.max(0, ribbonWidth) / 2 - EDGE_PAD);
    const flip = mirrored ? -1 : 1;
    switch(shape){
        case 'circle':
            {
                const r = circleRadius(curviness, ribbonWidth);
                if (mirrored) {
                    const rx = r * 1.22;
                    const ry = r * 0.42;
                    return `M ${CX - rx} ${CY} A ${rx} ${ry} 0 1 1 ${CX + rx} ${CY} A ${rx} ${ry} 0 1 1 ${CX - rx} ${CY} Z`;
                }
                return `M ${CX - r} ${CY} A ${r} ${r} 0 1 1 ${CX + r} ${CY} A ${r} ${r} 0 1 1 ${CX - r} ${CY} Z`;
            }
        case 'infinity':
            {
                const r = 150 + c * 1.4;
                const h = Math.min(60 + c * 0.95, room);
                return [
                    `M ${CX} ${CY}`,
                    `C ${CX + r * 0.55} ${CY - h} ${CX + r} ${CY - h} ${CX + r} ${CY}`,
                    `C ${CX + r} ${CY + h} ${CX + r * 0.55} ${CY + h} ${CX} ${CY}`,
                    `C ${CX - r * 0.55} ${CY - h} ${CX - r} ${CY - h} ${CX - r} ${CY}`,
                    `C ${CX - r} ${CY + h} ${CX - r * 0.55} ${CY + h} ${CX} ${CY}`,
                    'Z'
                ].join(' ');
            }
        case 'arch':
            {
                const rise = Math.min(120 + c * 1.1, room * 2) * flip;
                return `M 120 ${CY + rise / 2} Q ${CX} ${CY - rise * 1.5} ${VIEW_W - 120} ${CY + rise / 2}`;
            }
        case 'line':
            return `M -320 ${CY} L ${VIEW_W + 320} ${CY}`;
        case 'wave':
        default:
            {
                const a = Math.min(c * 2.2, room * 2) * flip;
                return `M -320 ${CY} Q -160 ${CY - a} 0 ${CY} T 320 ${CY} T 640 ${CY} T 960 ${CY} T 1280 ${CY} T ${VIEW_W + 320} ${CY}`;
            }
    }
};
const buildFade = (edgeFade)=>{
    const width = Math.min(1, Math.max(0, edgeFade)) * 0.3;
    if (width <= 0) return [];
    const stops = [];
    for(let i = 0; i <= FADE_STEPS; i++){
        const t = i / FADE_STEPS;
        stops.push({
            offset: t * width,
            opacity: smootherstep(t)
        });
    }
    for(let i = FADE_STEPS; i >= 0; i--){
        const t = i / FADE_STEPS;
        stops.push({
            offset: 1 - t * width,
            opacity: smootherstep(t)
        });
    }
    return stops;
};
const parseHex = (value)=>{
    const match = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(String(value || '').trim());
    if (!match) return null;
    const hex = match[1].length === 3 ? match[1].replace(/./g, (ch)=>ch + ch) : match[1];
    return [
        0,
        2,
        4
    ].map((i)=>parseInt(hex.slice(i, i + 2), 16));
};
const tint = (color, amount)=>{
    const rgb = parseHex(color);
    if (!rgb) return color;
    return `#${rgb.map((v)=>Math.round(v + (255 - v) * amount).toString(16).padStart(2, '0')).join('')}`;
};
const inkOn = (color)=>{
    const rgb = parseHex(color);
    if (!rgb) return '#ffffff';
    const [r, g, b] = rgb.map((v)=>{
        const c = v / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.2 ? '#120f17' : '#ffffff';
};
const TextLoop = ({ text = 'React ✦ Bits', shape = 'wave', path, speed = 90, direction = 'forward', separator = '✦', curviness = 90, tilt = 0, fontSize = 46, fontWeight = 800, letterSpacing = 2, uppercase = true, color, ribbon = true, ribbonColor = '#5227FF', ribbonWidth = 86, edgeFade = 0, pauseOnHover = true, cross = false, crossColor, crossAngle = 16, draggable = false, scrollBoost = 0, outline = false, outlineWidth = 1.5, className = '', style = {} })=>{
    _s();
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const svgRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pathRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const crossPathRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const measureRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const headRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const tailRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const crossHeadRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const crossTailRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const progressRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const [metrics, setMetrics] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        length: 0,
        reps: 1,
        crossLength: 0,
        crossReps: 1
    });
    const rawId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const pathId = `text-loop-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
    const crossId = `${pathId}-cross`;
    const fadeId = `${pathId}-fade`;
    const maskId = `${pathId}-mask`;
    const shadowId = `${pathId}-shadow`;
    const underId = `${pathId}-under`;
    const custom = Boolean(path);
    const d = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TextLoop.useMemo[d]": ()=>path || buildPath(shape, curviness, ribbonWidth)
    }["TextLoop.useMemo[d]"], [
        path,
        shape,
        curviness,
        ribbonWidth
    ]);
    const crossD = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TextLoop.useMemo[crossD]": ()=>{
            if (!cross) return '';
            if (path) return path;
            return buildPath(shape, curviness, ribbonWidth, shape === 'wave' || shape === 'arch' || shape === 'circle');
        }
    }["TextLoop.useMemo[crossD]"], [
        cross,
        path,
        shape,
        curviness,
        ribbonWidth
    ]);
    const fade = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TextLoop.useMemo[fade]": ()=>buildFade(edgeFade)
    }["TextLoop.useMemo[fade]"], [
        edgeFade
    ]);
    const fill = color || (ribbon ? '#ffffff' : 'currentColor');
    const half = cross ? crossAngle / 2 : 0;
    const mainAngle = tilt + half;
    const crossAngleDeg = tilt - half;
    const mainTransform = mainAngle ? `rotate(${mainAngle} ${CX} ${CY})` : undefined;
    const crossTransform = crossAngleDeg ? `rotate(${crossAngleDeg} ${CX} ${CY})` : undefined;
    const crossTape = crossColor || tint(ribbonColor, 0.62);
    const crossFill = ribbon ? inkOn(crossTape) : crossColor || 'currentColor';
    const crossDim = !ribbon && !crossColor ? 0.45 : 1;
    const unit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TextLoop.useMemo[unit]": ()=>{
            const base = uppercase ? String(text).toUpperCase() : String(text);
            const gap = separator ? `\u00A0${separator}\u00A0` : '\u00A0\u00A0\u00A0';
            return `${base}${gap}`;
        }
    }["TextLoop.useMemo[unit]"], [
        text,
        separator,
        uppercase
    ]);
    const textStyle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TextLoop.useMemo[textStyle]": ()=>({
                fontSize: `${fontSize}px`,
                fontWeight,
                letterSpacing: `${letterSpacing}px`
            })
    }["TextLoop.useMemo[textStyle]"], [
        fontSize,
        fontWeight,
        letterSpacing
    ]);
    useIsomorphicLayoutEffect({
        "TextLoop.useIsomorphicLayoutEffect": ()=>{
            const pathEl = pathRef.current;
            const measureEl = measureRef.current;
            if (!pathEl || !measureEl) return undefined;
            let cancelled = false;
            const measure = {
                "TextLoop.useIsomorphicLayoutEffect.measure": ()=>{
                    if (cancelled) return;
                    let length = 0;
                    let unitWidth = 0;
                    let crossLength = 0;
                    try {
                        length = pathEl.getTotalLength();
                        unitWidth = measureEl.getComputedTextLength();
                        crossLength = crossPathRef.current ? crossPathRef.current.getTotalLength() : 0;
                    } catch  {
                        return;
                    }
                    if (!length) return;
                    const repsFor = {
                        "TextLoop.useIsomorphicLayoutEffect.measure.repsFor": (total)=>unitWidth > 0 ? Math.max(1, Math.round(total / unitWidth)) : 1
                    }["TextLoop.useIsomorphicLayoutEffect.measure.repsFor"];
                    const next = {
                        length,
                        reps: repsFor(length),
                        crossLength,
                        crossReps: repsFor(crossLength)
                    };
                    setMetrics({
                        "TextLoop.useIsomorphicLayoutEffect.measure": (prev)=>prev.length === next.length && prev.reps === next.reps && prev.crossLength === next.crossLength && prev.crossReps === next.crossReps ? prev : next
                    }["TextLoop.useIsomorphicLayoutEffect.measure"]);
                }
            }["TextLoop.useIsomorphicLayoutEffect.measure"];
            measure();
            if (typeof document !== 'undefined' && document.fonts?.ready) {
                document.fonts.ready.then(measure).catch({
                    "TextLoop.useIsomorphicLayoutEffect": ()=>{}
                }["TextLoop.useIsomorphicLayoutEffect"]);
            }
            return ({
                "TextLoop.useIsomorphicLayoutEffect": ()=>{
                    cancelled = true;
                }
            })["TextLoop.useIsomorphicLayoutEffect"];
        }
    }["TextLoop.useIsomorphicLayoutEffect"], [
        d,
        crossD,
        unit,
        fontSize,
        fontWeight,
        letterSpacing
    ]);
    useIsomorphicLayoutEffect({
        "TextLoop.useIsomorphicLayoutEffect": ()=>{
            const { length, crossLength } = metrics;
            const head = headRef.current;
            const tail = tailRef.current;
            const root = rootRef.current;
            const svg = svgRef.current;
            if (!head || !tail || !root || !svg || !length) return undefined;
            const crossHead = crossHeadRef.current;
            const crossTail = crossTailRef.current;
            const crossPaths = cross && crossHead && crossTail && crossLength > 0 ? [
                crossHead,
                crossTail
            ] : null;
            let travel = progressRef.current * length;
            const apply = {
                "TextLoop.useIsomorphicLayoutEffect.apply": ()=>{
                    const offset = wrap(travel, length);
                    progressRef.current = offset / length;
                    head.setAttribute('startOffset', String(offset));
                    tail.setAttribute('startOffset', String(offset - length));
                    if (crossPaths) {
                        const crossOffset = wrap(-travel, crossLength);
                        crossPaths[0].setAttribute('startOffset', String(crossOffset));
                        crossPaths[1].setAttribute('startOffset', String(crossOffset - crossLength));
                    }
                }
            }["TextLoop.useIsomorphicLayoutEffect.apply"];
            apply();
            const reduced = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
            const sign = direction === 'reverse' ? -1 : 1;
            const base = reduced ? 0 : Math.max(0, speed) * sign;
            const hover = {
                scale: 1
            };
            const angle = mainAngle * Math.PI / 180;
            const circular = !custom && shape === 'circle';
            const radius = circleRadius(curviness, ribbonWidth);
            const boosting = scrollBoost > 0 && !reduced;
            let fling = 0;
            let boost = 0;
            let scrollVelocity = 0;
            let scrollAt = 0;
            let scrollPos = 0;
            let scrollSource = null;
            let dragging = false;
            let pointerId = null;
            let lastX = 0;
            let lastY = 0;
            let lastT = 0;
            let velocity = 0;
            let center = {
                x: 0,
                y: 0
            };
            let running = false;
            const tick = {
                "TextLoop.useIsomorphicLayoutEffect.tick": (_, deltaMs)=>{
                    if (dragging) return;
                    const dt = Math.min(0.05, deltaMs / 1000);
                    fling *= Math.exp(-dt / 0.55);
                    if (boosting) {
                        if (performance.now() - scrollAt > 90) scrollVelocity *= Math.exp(-dt / 0.12);
                        const target = clamp(scrollVelocity * scrollBoost * 0.35 * sign, -MAX_BOOST, MAX_BOOST);
                        boost += (target - boost) * (1 - Math.exp(-dt / 0.18));
                    }
                    const v = base * hover.scale + fling + boost;
                    if (Math.abs(v) < 0.01) return;
                    travel += v * dt;
                    apply();
                }
            }["TextLoop.useIsomorphicLayoutEffect.tick"];
            const start = {
                "TextLoop.useIsomorphicLayoutEffect.start": ()=>{
                    if (running || reduced) return;
                    running = true;
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].ticker.add(tick);
                }
            }["TextLoop.useIsomorphicLayoutEffect.start"];
            const stop = {
                "TextLoop.useIsomorphicLayoutEffect.stop": ()=>{
                    if (!running) return;
                    running = false;
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].ticker.remove(tick);
                }
            }["TextLoop.useIsomorphicLayoutEffect.stop"];
            const glide = {
                "TextLoop.useIsomorphicLayoutEffect.glide": (hovered)=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].to(hover, {
                        scale: hovered ? 0 : 1,
                        duration: hovered ? 0.6 : 0.9,
                        ease: hovered ? 'power2.out' : 'power2.inOut',
                        overwrite: true
                    })
            }["TextLoop.useIsomorphicLayoutEffect.glide"];
            const onEnter = {
                "TextLoop.useIsomorphicLayoutEffect.onEnter": (event)=>{
                    if (event.pointerType !== 'touch') glide(true);
                }
            }["TextLoop.useIsomorphicLayoutEffect.onEnter"];
            const onLeave = {
                "TextLoop.useIsomorphicLayoutEffect.onLeave": ()=>glide(false)
            }["TextLoop.useIsomorphicLayoutEffect.onLeave"];
            const onDown = {
                "TextLoop.useIsomorphicLayoutEffect.onDown": (event)=>{
                    if (event.pointerType === 'mouse' && event.button !== 0) return;
                    dragging = true;
                    pointerId = event.pointerId;
                    root.setPointerCapture?.(event.pointerId);
                    lastX = event.clientX;
                    lastY = event.clientY;
                    lastT = performance.now();
                    velocity = base * hover.scale + fling + boost;
                    const rect = svg.getBoundingClientRect();
                    center = {
                        x: rect.left + rect.width / 2,
                        y: rect.top + rect.height / 2
                    };
                    root.style.cursor = 'grabbing';
                }
            }["TextLoop.useIsomorphicLayoutEffect.onDown"];
            const onMove = {
                "TextLoop.useIsomorphicLayoutEffect.onMove": (event)=>{
                    if (!dragging || event.pointerId !== pointerId) return;
                    const now = performance.now();
                    let delta;
                    if (circular) {
                        let turn = Math.atan2(event.clientY - center.y, event.clientX - center.x) - Math.atan2(lastY - center.y, lastX - center.x);
                        if (turn > Math.PI) turn -= Math.PI * 2;
                        if (turn < -Math.PI) turn += Math.PI * 2;
                        delta = turn * radius;
                    } else {
                        const scale = VIEW_W / (svg.getBoundingClientRect().width || VIEW_W);
                        delta = ((event.clientX - lastX) * Math.cos(angle) + (event.clientY - lastY) * Math.sin(angle)) * scale;
                    }
                    travel += delta;
                    apply();
                    const dt = Math.max(1, now - lastT) / 1000;
                    velocity = velocity * 0.6 + delta / dt * 0.4;
                    lastX = event.clientX;
                    lastY = event.clientY;
                    lastT = now;
                }
            }["TextLoop.useIsomorphicLayoutEffect.onMove"];
            const onUp = {
                "TextLoop.useIsomorphicLayoutEffect.onUp": (event)=>{
                    if (!dragging || event.pointerId !== pointerId) return;
                    dragging = false;
                    pointerId = null;
                    root.style.cursor = '';
                    if (reduced) return;
                    const release = performance.now() - lastT > 90 ? 0 : clamp(velocity, -MAX_FLING, MAX_FLING);
                    fling = release - (base * hover.scale + boost);
                }
            }["TextLoop.useIsomorphicLayoutEffect.onUp"];
            const onScroll = {
                "TextLoop.useIsomorphicLayoutEffect.onScroll": (event)=>{
                    const source = event.target;
                    const isPage = source === document || source === document.documentElement || source === document.body;
                    if (!isPage && !(source instanceof Node && source.contains(root))) return;
                    const pos = isPage ? window.scrollY : source.scrollTop;
                    const now = performance.now();
                    if (source !== scrollSource || now - scrollAt > 200) {
                        scrollSource = source;
                        scrollPos = pos;
                        scrollAt = now;
                        return;
                    }
                    const instant = (pos - scrollPos) / (Math.max(8, now - scrollAt) / 1000);
                    scrollVelocity = scrollVelocity * 0.5 + instant * 0.5;
                    scrollPos = pos;
                    scrollAt = now;
                }
            }["TextLoop.useIsomorphicLayoutEffect.onScroll"];
            if (pauseOnHover) {
                root.addEventListener('pointerenter', onEnter);
                root.addEventListener('pointerleave', onLeave);
            }
            if (draggable) {
                root.addEventListener('pointerdown', onDown);
                root.addEventListener('pointermove', onMove);
                root.addEventListener('pointerup', onUp);
                root.addEventListener('pointercancel', onUp);
            }
            if (boosting) window.addEventListener('scroll', onScroll, {
                capture: true,
                passive: true
            });
            const observer = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver({
                "TextLoop.useIsomorphicLayoutEffect": ([entry])=>{
                    if (entry.isIntersecting) start();
                    else stop();
                }
            }["TextLoop.useIsomorphicLayoutEffect"]) : null;
            if (observer) observer.observe(root);
            else start();
            return ({
                "TextLoop.useIsomorphicLayoutEffect": ()=>{
                    observer?.disconnect();
                    stop();
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["gsap"].killTweensOf(hover);
                    root.style.cursor = '';
                    root.removeEventListener('pointerenter', onEnter);
                    root.removeEventListener('pointerleave', onLeave);
                    root.removeEventListener('pointerdown', onDown);
                    root.removeEventListener('pointermove', onMove);
                    root.removeEventListener('pointerup', onUp);
                    root.removeEventListener('pointercancel', onUp);
                    window.removeEventListener('scroll', onScroll, {
                        capture: true
                    });
                }
            })["TextLoop.useIsomorphicLayoutEffect"];
        }
    }["TextLoop.useIsomorphicLayoutEffect"], [
        metrics,
        speed,
        direction,
        pauseOnHover,
        draggable,
        scrollBoost,
        cross,
        custom,
        shape,
        mainAngle,
        curviness,
        ribbonWidth
    ]);
    const loopText = unit.repeat(metrics.reps);
    const crossText = unit.repeat(metrics.crossReps);
    const fitLength = metrics.length || undefined;
    const crossFit = metrics.crossLength || undefined;
    const paint = (ink, opacity)=>outline ? {
            fill: 'none',
            stroke: ink,
            strokeOpacity: opacity,
            strokeWidth: outlineWidth,
            strokeLinejoin: 'round'
        } : {
            fill: ink,
            fillOpacity: opacity
        };
    const mainPaint = paint(fill, 1);
    const crossPaint = paint(crossFill, crossDim);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: rootRef,
        className: `relative w-full overflow-hidden ${draggable ? 'cursor-grab touch-pan-y' : ''} ${className}`.trim(),
        style: style,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            ref: svgRef,
            className: "block w-full h-auto",
            viewBox: `0 0 ${VIEW_W} ${VIEW_H}`,
            preserveAspectRatio: "xMidYMid meet",
            role: "img",
            "aria-label": text,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                    children: [
                        fade.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                            id: fadeId,
                            x1: "0",
                            y1: "0",
                            x2: "1",
                            y2: "0",
                            children: fade.map((stop, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                    offset: stop.offset,
                                    stopColor: "#ffffff",
                                    stopOpacity: stop.opacity
                                }, i, false, {
                                    fileName: "[project]/src/components/TextLoop.tsx",
                                    lineNumber: 514,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0)))
                        }, void 0, false, {
                            fileName: "[project]/src/components/TextLoop.tsx",
                            lineNumber: 512,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        fade.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mask", {
                            id: maskId,
                            maskUnits: "userSpaceOnUse",
                            x: "0",
                            y: "0",
                            width: VIEW_W,
                            height: VIEW_H,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                width: VIEW_W,
                                height: VIEW_H,
                                fill: `url(#${fadeId})`
                            }, void 0, false, {
                                fileName: "[project]/src/components/TextLoop.tsx",
                                lineNumber: 520,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/TextLoop.tsx",
                            lineNumber: 519,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        cross && ribbon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("filter", {
                            id: shadowId,
                            filterUnits: "userSpaceOnUse",
                            x: -VIEW_W,
                            y: -VIEW_H,
                            width: VIEW_W * 3,
                            height: VIEW_H * 3,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("feGaussianBlur", {
                                stdDeviation: Math.max(4, ribbonWidth * 0.11)
                            }, void 0, false, {
                                fileName: "[project]/src/components/TextLoop.tsx",
                                lineNumber: 532,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/TextLoop.tsx",
                            lineNumber: 524,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        cross && ribbon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mask", {
                            id: underId,
                            maskUnits: "userSpaceOnUse",
                            x: -VIEW_W,
                            y: -VIEW_H,
                            width: VIEW_W * 3,
                            height: VIEW_H * 3,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                transform: crossTransform,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: crossD,
                                    fill: "none",
                                    stroke: "#ffffff",
                                    strokeWidth: ribbonWidth,
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/TextLoop.tsx",
                                    lineNumber: 545,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/TextLoop.tsx",
                                lineNumber: 544,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/TextLoop.tsx",
                            lineNumber: 536,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/TextLoop.tsx",
                    lineNumber: 510,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                    ref: measureRef,
                    className: "invisible pointer-events-none",
                    style: textStyle,
                    "aria-hidden": "true",
                    children: unit
                }, void 0, false, {
                    fileName: "[project]/src/components/TextLoop.tsx",
                    lineNumber: 558,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                    mask: fade.length > 0 ? `url(#${maskId})` : undefined,
                    children: [
                        cross && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                            transform: crossTransform,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    ref: crossPathRef,
                                    id: crossId,
                                    d: crossD,
                                    fill: "none",
                                    stroke: ribbon ? crossTape : 'none',
                                    strokeWidth: ribbon ? ribbonWidth : 0,
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/TextLoop.tsx",
                                    lineNumber: 565,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                    className: "select-none",
                                    style: textStyle,
                                    ...crossPaint,
                                    dominantBaseline: "central",
                                    "aria-hidden": "true",
                                    textLength: crossFit,
                                    lengthAdjust: "spacing",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textPath", {
                                        ref: crossHeadRef,
                                        href: `#${crossId}`,
                                        startOffset: 0,
                                        children: crossText
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/TextLoop.tsx",
                                        lineNumber: 585,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/TextLoop.tsx",
                                    lineNumber: 576,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                    className: "select-none",
                                    style: textStyle,
                                    ...crossPaint,
                                    dominantBaseline: "central",
                                    "aria-hidden": "true",
                                    textLength: crossFit,
                                    lengthAdjust: "spacing",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textPath", {
                                        ref: crossTailRef,
                                        href: `#${crossId}`,
                                        startOffset: 0,
                                        children: crossText
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/TextLoop.tsx",
                                        lineNumber: 599,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/TextLoop.tsx",
                                    lineNumber: 590,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/TextLoop.tsx",
                            lineNumber: 564,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        cross && ribbon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                            mask: `url(#${underId})`,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                filter: `url(#${shadowId})`,
                                transform: `translate(0 ${Math.max(4, ribbonWidth * 0.08)})`,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                    transform: mainTransform,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: d,
                                        fill: "none",
                                        stroke: "#000000",
                                        strokeOpacity: 0.42,
                                        strokeWidth: ribbonWidth,
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/TextLoop.tsx",
                                        lineNumber: 610,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/TextLoop.tsx",
                                    lineNumber: 609,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/TextLoop.tsx",
                                lineNumber: 608,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/TextLoop.tsx",
                            lineNumber: 607,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                            transform: mainTransform,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    ref: pathRef,
                                    id: pathId,
                                    d: d,
                                    fill: "none",
                                    stroke: ribbon ? ribbonColor : 'none',
                                    strokeWidth: ribbon ? ribbonWidth : 0,
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/TextLoop.tsx",
                                    lineNumber: 625,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                    className: "select-none",
                                    style: textStyle,
                                    ...mainPaint,
                                    dominantBaseline: "central",
                                    "aria-hidden": "true",
                                    textLength: fitLength,
                                    lengthAdjust: "spacing",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textPath", {
                                        ref: headRef,
                                        href: `#${pathId}`,
                                        startOffset: 0,
                                        children: loopText
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/TextLoop.tsx",
                                        lineNumber: 645,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/TextLoop.tsx",
                                    lineNumber: 636,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                    className: "select-none",
                                    style: textStyle,
                                    ...mainPaint,
                                    dominantBaseline: "central",
                                    "aria-hidden": "true",
                                    textLength: fitLength,
                                    lengthAdjust: "spacing",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textPath", {
                                        ref: tailRef,
                                        href: `#${pathId}`,
                                        startOffset: 0,
                                        children: loopText
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/TextLoop.tsx",
                                        lineNumber: 659,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/TextLoop.tsx",
                                    lineNumber: 650,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/TextLoop.tsx",
                            lineNumber: 624,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/TextLoop.tsx",
                    lineNumber: 562,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/TextLoop.tsx",
            lineNumber: 502,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/src/components/TextLoop.tsx",
        lineNumber: 497,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(TextLoop, "Yrf7XXN+fg6lRWhlKhWTZRno84U=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"],
        useIsomorphicLayoutEffect,
        useIsomorphicLayoutEffect
    ];
});
_c = TextLoop;
const __TURBOPACK__default__export__ = TextLoop;
var _c;
__turbopack_context__.k.register(_c, "TextLoop");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/motion/combobox.tsx [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
// beui.dev/components/motion/combobox
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$content$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/combobox/content.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/combobox/context.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$list$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/combobox/list.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$messages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/combobox/messages.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$trigger$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/combobox/trigger.tsx [app-client] (ecmascript)");
"use client";
;
;
;
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/motion/combobox/content.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ComboboxContent",
    ()=>ComboboxContent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/combobox/context.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$listbox$2d$panel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/combobox/listbox-panel.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function ComboboxContent({ children, side = "bottom", align = "start", sideOffset = 6, avoidCollisions = true, className }) {
    _s();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useComboboxContext"])("ComboboxContent");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$listbox$2d$panel$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ListboxPanel"], {
        name: "combobox",
        open: context.open,
        reduce: context.reduce,
        triggerRef: context.triggerRef,
        contentRef: context.contentRef,
        side: side,
        align: align,
        sideOffset: sideOffset,
        avoidCollisions: avoidCollisions,
        className: className,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/motion/combobox/content.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
_s(ComboboxContent, "GRSGe8KA+WawkT555kEmsrpEIpc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useComboboxContext"]
    ];
});
_c = ComboboxContent;
var _c;
__turbopack_context__.k.register(_c, "ComboboxContent");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/motion/combobox/context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Combobox",
    ()=>Combobox,
    "ComboboxContext",
    ()=>ComboboxContext,
    "ComboboxGroupContext",
    ()=>ComboboxGroupContext,
    "useComboboxContext",
    ()=>useComboboxContext
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$hooks$2f$use$2d$dismiss$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/hooks/use-dismiss.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/i18n.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sound$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/sound.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sounds$2f$close$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/sounds/close.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sounds$2f$open$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/sounds/open.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sounds$2f$select$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/sounds/select.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$messages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/combobox/messages.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$use$2d$filtered$2d$options$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/combobox/use-filtered-options.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
;
const ComboboxContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
const ComboboxGroupContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function useComboboxContext(component) {
    _s();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(ComboboxContext);
    if (!context) throw new Error(`${component} must be used within <Combobox>`);
    return context;
}
_s(useComboboxContext, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
function Combobox({ children, value: controlledValue, defaultValue, onValueChange, open: controlledOpen, defaultOpen = false, onOpenChange, query: controlledQuery, defaultQuery = "", onQueryChange, filter = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$use$2d$filtered$2d$options$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defaultOptionFilter"], disabled = false, sound = false, className, labels }) {
    _s1();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMessages"])("combobox", __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$messages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["comboboxMessages"], labels);
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])() ?? false;
    const baseId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const triggerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const contentRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const inputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [internalValue, setInternalValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(defaultValue);
    const [internalOpen, setInternalOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(defaultOpen);
    const [internalQuery, setInternalQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(defaultQuery);
    const valueControlled = controlledValue !== undefined;
    const openControlled = controlledOpen !== undefined;
    const queryControlled = controlledQuery !== undefined;
    const value = valueControlled ? controlledValue : internalValue;
    const open = openControlled ? controlledOpen : internalOpen;
    const query = queryControlled ? controlledQuery : internalQuery;
    const updateQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Combobox.useCallback[updateQuery]": (next)=>{
            if (!queryControlled) setInternalQuery(next);
            onQueryChange?.(next);
        }
    }["Combobox.useCallback[updateQuery]"], [
        onQueryChange,
        queryControlled
    ]);
    const playOpen = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sound$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSound"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sounds$2f$open$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["openSound"], {
        enabled: sound
    });
    const playClose = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sound$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSound"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sounds$2f$close$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["closeSound"], {
        enabled: sound
    });
    const playSelect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sound$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSound"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sounds$2f$select$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["selectSound"], {
        enabled: sound
    });
    // `quiet` skips the close sweep when a pick already made its own sound.
    const updateOpen = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Combobox.useCallback[updateOpen]": (next, restoreFocus = false, quiet = false)=>{
            if (disabled && next) return;
            if (next !== open) {
                if (!quiet) {
                    if (next) playOpen();
                    else playClose();
                }
                if (!openControlled) setInternalOpen(next);
                onOpenChange?.(next);
            }
            if (!next) updateQuery("");
            if (restoreFocus) requestAnimationFrame({
                "Combobox.useCallback[updateOpen]": ()=>inputRef.current?.focus({
                        preventScroll: true
                    })
            }["Combobox.useCallback[updateOpen]"]);
        }
    }["Combobox.useCallback[updateOpen]"], [
        disabled,
        onOpenChange,
        open,
        openControlled,
        updateQuery,
        playOpen,
        playClose
    ]);
    const { items, registerItem, unregisterItem, listQuery, visibleValues, visibleGroupIds, visibleCount, activeValue, setActiveValue, moveActive, activeItemId } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$use$2d$filtered$2d$options$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFilteredOptions"])({
        open,
        query,
        value,
        filter
    });
    const select = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Combobox.useCallback[select]": (next)=>{
            if (items.get(next)?.disabled) return;
            playSelect();
            if (!valueControlled) setInternalValue(next);
            onValueChange?.(next);
            updateOpen(false, true, true);
        }
    }["Combobox.useCallback[select]"], [
        items,
        onValueChange,
        updateOpen,
        valueControlled,
        playSelect
    ]);
    const selectActive = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Combobox.useCallback[selectActive]": ()=>{
            if (activeValue) select(activeValue);
        }
    }["Combobox.useCallback[selectActive]"], [
        activeValue,
        select
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Combobox.useEffect": ()=>{
            if (!open) return;
            const frame = requestAnimationFrame({
                "Combobox.useEffect.frame": ()=>inputRef.current?.focus({
                        preventScroll: true
                    })
            }["Combobox.useEffect.frame"]);
            return ({
                "Combobox.useEffect": ()=>cancelAnimationFrame(frame)
            })["Combobox.useEffect"];
        }
    }["Combobox.useEffect"], [
        open
    ]);
    const insideContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Combobox.useCallback[insideContent]": (target)=>Boolean(contentRef.current?.contains(target))
    }["Combobox.useCallback[insideContent]"], []);
    const dismiss = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Combobox.useCallback[dismiss]": (reason)=>updateOpen(false, reason === "escape")
    }["Combobox.useCallback[dismiss]"], [
        updateOpen
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$hooks$2f$use$2d$dismiss$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDismiss"])(open, dismiss, rootRef, {
        focusOutside: true,
        ignore: insideContent
    });
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Combobox.useMemo[context]": ()=>({
                open,
                setOpen: updateOpen,
                value,
                select,
                query,
                setQuery: updateQuery,
                activeValue,
                setActiveValue,
                moveActive,
                selectActive,
                registerItem,
                unregisterItem,
                labelFor: ({
                    "Combobox.useMemo[context]": (itemValue)=>itemValue === undefined ? undefined : items.get(itemValue)?.label
                })["Combobox.useMemo[context]"],
                isVisible: ({
                    "Combobox.useMemo[context]": (itemValue)=>!listQuery.trim() || visibleValues.has(itemValue)
                })["Combobox.useMemo[context]"],
                hasVisibleItems: ({
                    "Combobox.useMemo[context]": (groupId)=>visibleGroupIds.has(groupId)
                })["Combobox.useMemo[context]"],
                visibleCount,
                activeItemId,
                triggerId: `${baseId}-trigger`,
                listId: `${baseId}-list`,
                inputId: `${baseId}-input`,
                disabled,
                reduce,
                triggerRef,
                contentRef,
                inputRef,
                activeLayoutId: `${baseId}-active`,
                t
            })
    }["Combobox.useMemo[context]"], [
        activeItemId,
        activeValue,
        baseId,
        disabled,
        items,
        listQuery,
        moveActive,
        open,
        query,
        reduce,
        registerItem,
        select,
        selectActive,
        setActiveValue,
        t,
        unregisterItem,
        updateOpen,
        updateQuery,
        value,
        visibleCount,
        visibleGroupIds,
        visibleValues
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ComboboxContext.Provider, {
        value: context,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: rootRef,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative w-full", className),
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/motion/combobox/context.tsx",
            lineNumber: 290,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/motion/combobox/context.tsx",
        lineNumber: 289,
        columnNumber: 5
    }, this);
}
_s1(Combobox, "jHSrzUQFBufOFRITxBSz88+ZwCQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMessages"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sound$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSound"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sound$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSound"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sound$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSound"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$use$2d$filtered$2d$options$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useFilteredOptions"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$hooks$2f$use$2d$dismiss$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDismiss"]
    ];
});
_c = Combobox;
var _c;
__turbopack_context__.k.register(_c, "Combobox");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/motion/combobox/list.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ComboboxEmpty",
    ()=>ComboboxEmpty,
    "ComboboxGroup",
    ()=>ComboboxGroup,
    "ComboboxItem",
    ()=>ComboboxItem,
    "ComboboxLabel",
    ()=>ComboboxLabel,
    "ComboboxList",
    ()=>ComboboxList,
    "ComboboxSeparator",
    ()=>ComboboxSeparator
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.mjs [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/ease.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/combobox/context.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
function ComboboxList({ children, ariaLabel, className }) {
    _s();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useComboboxContext"])("ComboboxList");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        id: context.listId,
        role: "listbox",
        "aria-label": ariaLabel ?? context.t("listLabel"),
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative isolate max-h-64 overflow-y-auto overscroll-contain p-2 [-ms-overflow-style:none] scrollbar-none [&::-webkit-scrollbar]:hidden", className),
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/motion/combobox/list.tsx",
        lineNumber: 32,
        columnNumber: 5
    }, this);
}
_s(ComboboxList, "GRSGe8KA+WawkT555kEmsrpEIpc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useComboboxContext"]
    ];
});
_c = ComboboxList;
function ComboboxGroup({ children, className }) {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useComboboxContext"])("ComboboxGroup");
    const groupId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ComboboxGroupContext"].Provider, {
        value: groupId,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("fieldset", {
            hidden: !context.hasVisibleItems(groupId),
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("m-0 min-w-0 border-0 p-0 py-0.5", className),
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/motion/combobox/list.tsx",
            lineNumber: 56,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/motion/combobox/list.tsx",
        lineNumber: 55,
        columnNumber: 5
    }, this);
}
_s1(ComboboxGroup, "075J+3XqgCsoDeeG6btnbr9l4gk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useComboboxContext"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c1 = ComboboxGroup;
function ComboboxLabel({ children, className }) {
    _s2();
    const groupId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ComboboxGroupContext"]);
    const labelClassName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("w-full px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground", className);
    return groupId ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("legend", {
        className: labelClassName,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/motion/combobox/list.tsx",
        lineNumber: 78,
        columnNumber: 5
    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: labelClassName,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/motion/combobox/list.tsx",
        lineNumber: 80,
        columnNumber: 5
    }, this);
}
_s2(ComboboxLabel, "78EPOL68F9bzcZA7glITBK/EOH8=");
_c2 = ComboboxLabel;
function ComboboxItem({ value, children, textValue, keywords = [], disabled = false, onSelect, className }) {
    _s3();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useComboboxContext"])("ComboboxItem");
    const groupId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ComboboxGroupContext"]);
    const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const itemRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const label = textValue ?? (typeof children === "string" ? children : value);
    const visible = context.isVisible(value);
    const active = context.activeValue === value;
    const selected = context.value === value;
    const keywordKey = keywords.join("\u0000");
    const normalizedKeywords = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ComboboxItem.useMemo[normalizedKeywords]": ()=>keywordKey ? keywordKey.split("\u0000") : []
    }["ComboboxItem.useMemo[normalizedKeywords]"], [
        keywordKey
    ]);
    const { registerItem, unregisterItem } = context;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "ComboboxItem.useLayoutEffect": ()=>{
            registerItem({
                value,
                label,
                keywords: normalizedKeywords,
                disabled,
                groupId,
                id,
                ref: itemRef
            });
            return ({
                "ComboboxItem.useLayoutEffect": ()=>unregisterItem(value)
            })["ComboboxItem.useLayoutEffect"];
        }
    }["ComboboxItem.useLayoutEffect"], [
        disabled,
        groupId,
        id,
        label,
        normalizedKeywords,
        registerItem,
        unregisterItem,
        value
    ]);
    if (!visible) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        ref: itemRef,
        id: id,
        type: "button",
        role: "option",
        "aria-selected": selected,
        disabled: disabled,
        tabIndex: -1,
        "data-combobox-item": "",
        "data-active": active || undefined,
        "data-selected": selected || undefined,
        onPointerMove: ()=>{
            if (!disabled) context.setActiveValue(value);
        },
        onPointerDown: (event)=>event.preventDefault(),
        onClick: ()=>{
            if (disabled) return;
            onSelect?.(value);
            context.select(value);
        },
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-left text-sm outline-none transition-colors duration-150", active ? "text-foreground" : "text-muted-foreground", "disabled:pointer-events-none disabled:opacity-45", className),
        children: [
            active ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].span, {
                "aria-hidden": true,
                layoutId: context.activeLayoutId,
                className: "absolute inset-0 -z-10 rounded-lg bg-muted",
                transition: context.reduce ? {
                    duration: 0
                } : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRING_LAYOUT"]
            }, void 0, false, {
                fileName: "[project]/src/components/motion/combobox/list.tsx",
                lineNumber: 176,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "min-w-0 flex-1",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/motion/combobox/list.tsx",
                lineNumber: 183,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].span, {
                "aria-hidden": true,
                initial: false,
                animate: {
                    opacity: selected ? 1 : 0,
                    transform: selected ? "scale(1)" : "scale(0.82)"
                },
                transition: context.reduce ? {
                    duration: 0
                } : {
                    duration: 0.14,
                    ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE_OUT"]
                },
                className: "grid size-5 shrink-0 place-items-center text-foreground",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                    className: "size-4"
                }, void 0, false, {
                    fileName: "[project]/src/components/motion/combobox/list.tsx",
                    lineNumber: 195,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/motion/combobox/list.tsx",
                lineNumber: 184,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/motion/combobox/list.tsx",
        lineNumber: 149,
        columnNumber: 5
    }, this);
}
_s3(ComboboxItem, "rmZ8KxrNXNLuCZsf/b+4qO4w/3U=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useComboboxContext"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c3 = ComboboxItem;
function ComboboxEmpty({ children, className }) {
    _s4();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useComboboxContext"])("ComboboxEmpty");
    if (context.visibleCount > 0) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "status",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("px-3 py-8 text-center text-sm text-muted-foreground", className),
        children: children ?? context.t("empty")
    }, void 0, false, {
        fileName: "[project]/src/components/motion/combobox/list.tsx",
        lineNumber: 214,
        columnNumber: 5
    }, this);
}
_s4(ComboboxEmpty, "GRSGe8KA+WawkT555kEmsrpEIpc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useComboboxContext"]
    ];
});
_c4 = ComboboxEmpty;
function ComboboxSeparator({ className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": true,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("-mx-1 my-1 h-px bg-border", className)
    }, void 0, false, {
        fileName: "[project]/src/components/motion/combobox/list.tsx",
        lineNumber: 232,
        columnNumber: 5
    }, this);
}
_c5 = ComboboxSeparator;
var _c, _c1, _c2, _c3, _c4, _c5;
__turbopack_context__.k.register(_c, "ComboboxList");
__turbopack_context__.k.register(_c1, "ComboboxGroup");
__turbopack_context__.k.register(_c2, "ComboboxLabel");
__turbopack_context__.k.register(_c3, "ComboboxItem");
__turbopack_context__.k.register(_c4, "ComboboxEmpty");
__turbopack_context__.k.register(_c5, "ComboboxSeparator");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/motion/combobox/listbox-panel.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ListboxPanel",
    ()=>ListboxPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react-dom/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$popover$2d$position$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/popover-position.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/ease.ts [app-client] (ecmascript)");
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
const VIEWPORT_PADDING = 8;
function ListboxPanel({ name, open, reduce, triggerRef, contentRef, children, side = "bottom", align = "start", sideOffset = 6, avoidCollisions = true, className }) {
    _s();
    const measureRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [portalReady, setPortalReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [actualSide, setActualSide] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(side);
    const [morphReady, setMorphReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Fully closed: the close animation has finished, or nothing has opened yet.
    const [settledClosed, setSettledClosed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!open);
    if (open && settledClosed) setSettledClosed(false);
    const layout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$popover$2d$position$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePopoverPortalPosition"])(triggerRef, measureRef, portalReady);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ListboxPanel.useEffect": ()=>setPortalReady(true)
    }["ListboxPanel.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "ListboxPanel.useLayoutEffect": ()=>{
            if (!portalReady) return;
            const readyFrame = requestAnimationFrame({
                "ListboxPanel.useLayoutEffect.readyFrame": ()=>setMorphReady(true)
            }["ListboxPanel.useLayoutEffect.readyFrame"]);
            return ({
                "ListboxPanel.useLayoutEffect": ()=>cancelAnimationFrame(readyFrame)
            })["ListboxPanel.useLayoutEffect"];
        }
    }["ListboxPanel.useLayoutEffect"], [
        portalReady
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "ListboxPanel.useLayoutEffect": ()=>{
            // Preserve the resolved side during exit, so top panels close upward. Once
            // closed it follows the field again, so the next reveal starts from the
            // edge the panel will open on.
            if (!layout || !open && !settledClosed) return;
            if (!avoidCollisions) {
                setActualSide(side);
                return;
            }
            const below = window.innerHeight - (layout.trigger.top + layout.trigger.height);
            const above = layout.trigger.top;
            if (side === "bottom" && below < layout.content.height + sideOffset && above > below) setActualSide("top");
            else if (side === "top" && above < layout.content.height + sideOffset && below > above) setActualSide("bottom");
            else setActualSide(side);
        }
    }["ListboxPanel.useLayoutEffect"], [
        avoidCollisions,
        open,
        settledClosed,
        layout,
        side,
        sideOffset
    ]);
    if (!portalReady) return null;
    const triggerLeft = layout?.trigger.left ?? 0;
    const triggerWidth = layout?.trigger.width ?? 0;
    const contentWidth = layout?.content.width ?? triggerWidth;
    const desiredLeft = align === "end" ? triggerLeft + triggerWidth - contentWidth : align === "center" ? triggerLeft + (triggerWidth - contentWidth) / 2 : triggerLeft;
    const maxLeft = Math.max(VIEWPORT_PADDING, window.innerWidth - contentWidth - VIEWPORT_PADDING);
    const left = Math.min(Math.max(desiredLeft, VIEWPORT_PADDING), maxLeft);
    const transition = reduce || !morphReady ? {
        duration: 0
    } : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRING_MORPH"];
    // Revealed from the field's edge by a clip, so the panel keeps its size and
    // nothing reflows while it opens. Percentages throughout, so motion can
    // interpolate every edge.
    const clipClosed = actualSide === "bottom" ? "inset(0% 0% 100% 0% round 16px)" : "inset(100% 0% 0% 0% round 16px)";
    const clipOpen = "inset(0% 0% 0% 0% round 16px)";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2d$dom$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createPortal"])(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
        ref: contentRef,
        [`data-${name}-content`]: "",
        "data-side": actualSide,
        "aria-hidden": !open,
        inert: !open,
        initial: false,
        animate: {
            clipPath: open ? clipOpen : clipClosed,
            opacity: open ? 1 : 0,
            y: open ? actualSide === "bottom" ? sideOffset : -sideOffset : 0
        },
        transition: transition,
        onAnimationComplete: ()=>{
            if (!open) setSettledClosed(true);
        },
        style: {
            left,
            top: actualSide === "bottom" && layout ? layout.trigger.top + layout.trigger.height : undefined,
            bottom: actualSide === "top" && layout ? window.innerHeight - layout.trigger.top : undefined,
            minWidth: triggerWidth,
            pointerEvents: open ? "auto" : "none",
            transformOrigin: actualSide === "bottom" ? "top" : "bottom",
            visibility: layout ? "visible" : "hidden",
            "--listbox-trigger-width": `${triggerWidth}px`,
            [`--${name}-trigger-width`]: `${triggerWidth}px`
        },
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("fixed z-[9999] w-(--listbox-trigger-width) overflow-hidden rounded-2xl border border-border bg-background text-popover-foreground outline-none will-change-[clip-path,transform]", className),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
            ref: measureRef,
            initial: false,
            animate: {
                opacity: open ? 1 : 0
            },
            transition: transition,
            children: children
        }, void 0, false, {
            fileName: "[project]/src/components/motion/combobox/listbox-panel.tsx",
            lineNumber: 153,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/motion/combobox/listbox-panel.tsx",
        lineNumber: 118,
        columnNumber: 5
    }, this), document.body);
}
_s(ListboxPanel, "dI83RwzPWd3JE0IuC3MhTvTmv/4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$popover$2d$position$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePopoverPortalPosition"]
    ];
});
_c = ListboxPanel;
var _c;
__turbopack_context__.k.register(_c, "ListboxPanel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/motion/combobox/messages.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "comboboxMessages",
    ()=>comboboxMessages
]);
const comboboxMessages = {
    valuePlaceholder: "Select an option",
    inputLabel: "Search options",
    inputPlaceholder: "Search…",
    listLabel: "Options",
    empty: "No options found."
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/motion/combobox/trigger.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ComboboxInput",
    ()=>ComboboxInput,
    "ComboboxTrigger",
    ()=>ComboboxTrigger,
    "ComboboxValue",
    ()=>ComboboxValue
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevrons$2d$up$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronsUpDown$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevrons-up-down.mjs [app-client] (ecmascript) <export default as ChevronsUpDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.mjs [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$hooks$2f$use$2d$touch$2d$capable$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/hooks/use-touch-capable.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$merge$2d$refs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/merge-refs.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/combobox/context.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
function ComboboxTrigger({ children, className }) {
    _s();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useComboboxContext"])("ComboboxTrigger");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: context.triggerRef,
        id: context.triggerId,
        "data-state": context.open ? "open" : "closed",
        onPointerDown: (event)=>{
            if (context.disabled || event.target === context.inputRef.current) return;
            event.preventDefault();
            context.inputRef.current?.focus({
                preventScroll: true
            });
            context.setOpen(true);
        },
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative z-20 flex h-10 w-full min-w-52 cursor-text items-center justify-between gap-3 rounded-full border border-border bg-transparent px-4 text-sm text-foreground transition-[border-color] hover:border-(--color-border-strong)", "focus-within:ring-2 focus-within:ring-foreground/20", context.disabled && "pointer-events-none opacity-50", className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "min-w-0 flex-1 text-left",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/motion/combobox/trigger.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": true,
                className: "shrink-0 text-muted-foreground",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevrons$2d$up$2d$down$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronsUpDown$3e$__["ChevronsUpDown"], {
                    className: "size-4"
                }, void 0, false, {
                    fileName: "[project]/src/components/motion/combobox/trigger.tsx",
                    lineNumber: 45,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/motion/combobox/trigger.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/motion/combobox/trigger.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
_s(ComboboxTrigger, "GRSGe8KA+WawkT555kEmsrpEIpc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useComboboxContext"]
    ];
});
_c = ComboboxTrigger;
function ComboboxValue({ placeholder, children, className }) {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useComboboxContext"])("ComboboxValue");
    const label = context.labelFor(context.value);
    const content = typeof children === "function" ? children(context.value, label) : children ?? label ?? placeholder ?? context.t("valuePlaceholder");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("block truncate", context.value === undefined ? "text-muted-foreground" : "text-foreground", className),
        children: content
    }, void 0, false, {
        fileName: "[project]/src/components/motion/combobox/trigger.tsx",
        lineNumber: 74,
        columnNumber: 5
    }, this);
}
_s1(ComboboxValue, "GRSGe8KA+WawkT555kEmsrpEIpc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useComboboxContext"]
    ];
});
_c1 = ComboboxValue;
function ComboboxInput({ ref, className, wrapperClassName, "aria-label": ariaLabel, onChange, onClick, onFocus, onKeyDown, onPointerDown, placeholder, ...props }) {
    _s2();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useComboboxContext"])("ComboboxInput");
    const { inputRef } = context;
    const mergedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ComboboxInput.useMemo[mergedRef]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$merge$2d$refs$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["mergeRefs"])(ref, inputRef)
    }["ComboboxInput.useMemo[mergedRef]"], [
        ref,
        inputRef
    ]);
    const canTouch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$hooks$2f$use$2d$touch$2d$capable$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTouchCapable"])();
    const selectedLabel = context.labelFor(context.value);
    const handleKeyDown = (event)=>{
        onKeyDown?.(event);
        if (event.defaultPrevented) return;
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            // Opening is the whole action. While closed the list is still filtering
            // by the query the last session left, so a step taken here would be
            // measured against rows the next render replaces - and stamped with a
            // query it no longer has, which discards it. Open onto the selection,
            // and let the next key step through the list the user can see.
            if (!context.open) {
                context.setOpen(true);
                return;
            }
            context.moveActive(event.key === "ArrowDown" ? 1 : -1);
        } else if (event.key === "Home" && context.open) {
            event.preventDefault();
            context.moveActive("first");
        } else if (event.key === "End" && context.open) {
            event.preventDefault();
            context.moveActive("last");
        } else if (event.key === "Enter") {
            if (event.nativeEvent.isComposing || event.keyCode === 229) return;
            event.preventDefault();
            if (context.open) context.selectActive();
            else context.setOpen(true);
        } else if (event.key === "Escape" && context.open) {
            event.preventDefault();
            context.setOpen(false, true);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex min-w-0 flex-1 items-center gap-2", wrapperClassName),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                "aria-hidden": true,
                className: "size-4 shrink-0 text-muted-foreground"
            }, void 0, false, {
                fileName: "[project]/src/components/motion/combobox/trigger.tsx",
                lineNumber: 158,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                ...props,
                ref: mergedRef,
                id: context.inputId,
                role: "combobox",
                "aria-label": ariaLabel ?? context.t("inputLabel"),
                "aria-autocomplete": "list",
                "aria-expanded": context.open,
                "aria-controls": context.listId,
                "aria-activedescendant": context.open ? context.activeItemId : undefined,
                autoComplete: "off",
                disabled: context.disabled,
                value: context.open ? context.query : selectedLabel ?? "",
                placeholder: placeholder ?? context.t("inputPlaceholder"),
                onPointerDown: (event)=>{
                    onPointerDown?.(event);
                    if (event.defaultPrevented || context.open) return;
                    event.preventDefault();
                    context.inputRef.current?.focus({
                        preventScroll: true
                    });
                    context.setOpen(true);
                },
                onFocus: (event)=>{
                    context.setOpen(true);
                    onFocus?.(event);
                },
                onClick: (event)=>{
                    context.setOpen(true);
                    onClick?.(event);
                },
                onChange: (event)=>{
                    context.setOpen(true);
                    context.setQuery(event.target.value);
                    onChange?.(event);
                },
                onKeyDown: handleKeyDown,
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("h-10 min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed", // Keep one font-size utility so caller classes can override it.
                "text-[length:var(--combobox-input-size,--theme(--text-sm,inherit))]/[--theme(--text-sm--line-height,inherit)]", // iOS zooms on focus below 16px, even before hydration. The hook
                // also detects touch on devices that report a fine pointer.
                "any-pointer-coarse:[--combobox-input-size:max(16px,--theme(--text-base,1rem))]", canTouch && "[--combobox-input-size:max(16px,--theme(--text-base,1rem))]", className)
            }, void 0, false, {
                fileName: "[project]/src/components/motion/combobox/trigger.tsx",
                lineNumber: 159,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/motion/combobox/trigger.tsx",
        lineNumber: 152,
        columnNumber: 5
    }, this);
}
_s2(ComboboxInput, "GIlehPxEu806v6ltXYwC5SQc3NU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useComboboxContext"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$hooks$2f$use$2d$touch$2d$capable$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTouchCapable"]
    ];
});
_c2 = ComboboxInput;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "ComboboxTrigger");
__turbopack_context__.k.register(_c1, "ComboboxValue");
__turbopack_context__.k.register(_c2, "ComboboxInput");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/motion/combobox/use-active-option.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useActiveOption",
    ()=>useActiveOption
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
const isEnabled = (enabledItems, candidate)=>candidate !== undefined && enabledItems.some((i)=>i.value === candidate);
/**
 * The cursor's option, or null once the query or the result set it was placed
 * in has changed. A cursor that outlived either would steal Enter from the row
 * the user is aiming at. The result-set half costs something: a live search
 * that blanks its rows while fetching and returns the same ones loses the moved
 * highlight. That is deliberate - a highlight visibly back at the top beats one
 * silently in the wrong place.
 *
 * It is stamped with the query rather than with the identity of the visible
 * list because callers routinely pass an inline `filter`, which makes that list
 * a fresh array on every render.
 */ function liveCursorValue(cursor, options) {
    if (cursor === null || cursor.query !== options.query) return null;
    return isEnabled(options.enabledItems, cursor.value) ? cursor.value : null;
}
/**
 * Where the highlight sits with no live cursor: the selection if it can be
 * selected, otherwise the first option that can. Only enabled options qualify -
 * an active disabled option would point `aria-activedescendant` at a row Enter
 * then refuses to select.
 */ function fallbackActive({ value, enabledItems }) {
    return isEnabled(enabledItems, value) ? value : enabledItems[0]?.value ?? null;
}
/** The active option, from a cursor that may or may not still be live. */ const resolveActive = (cursor, options)=>liveCursorValue(cursor, options) ?? fallbackActive(options);
function useActiveOption({ open, ...options }) {
    _s();
    const { query, value, enabledItems } = options;
    const [cursor, setCursor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const live = liveCursorValue(cursor, options);
    // Cleared rather than ignored: React re-runs this render with the cursor
    // gone, so a value that reappears later cannot revive it.
    if (cursor !== null && live === null) setCursor(null);
    const derived = live ?? fallbackActive(options);
    // Nothing is active until the list has been opened once. After that the
    // resolution above is already stable across a close - the list keeps
    // filtering by the query it was open with - so the highlight holds its row
    // through the exit without being frozen separately.
    const [opened, setOpened] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(open);
    if (open && !opened) setOpened(true);
    const activeValue = opened ? derived : null;
    // Both callbacks keep one identity for the life of the component, and read
    // the list through a ref to do it. A caller will put them in a `useMemo` or
    // an effect's dependencies - the exhaustive-deps rule makes it - and
    // `enabledItems` is a fresh array on every render for any consumer passing an
    // inline `filter`, so a callback keyed to it would be rebuilt every render.
    // Written after commit rather than during render: a render React discards
    // still runs the component body, and a handler reading this in that window
    // would step against a list the committed tree does not have.
    const latest = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        open,
        query,
        value,
        enabledItems
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "useActiveOption.useLayoutEffect": ()=>{
            latest.current = {
                open,
                query,
                value,
                enabledItems
            };
        }
    }["useActiveOption.useLayoutEffect"]);
    const setActiveValue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useActiveOption.useCallback[setActiveValue]": (next)=>{
            setCursor(next === null ? null : {
                value: next,
                query: latest.current.query
            });
        }
    }["useActiveOption.useCallback[setActiveValue]"], []);
    // Steps from the option the cursor really resolves to, inside the update, so
    // that two keys landing in one batch move two rows rather than one.
    const moveActive = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useActiveOption.useCallback[moveActive]": (direction)=>{
            const options = latest.current;
            // While closed the list is still filtering by the query it was open
            // with, so a step taken now would be measured against rows the next
            // render replaces. Opening is the caller's job; stepping waits for it.
            if (!options.open) return;
            const rows = options.enabledItems;
            const last = rows.length - 1;
            if (last < 0) {
                setCursor(null);
                return;
            }
            setCursor({
                "useActiveOption.useCallback[moveActive]": (current)=>{
                    // `resolveActive` always lands on a member of `enabledItems` once the
                    // list is non-empty, which the early return above guarantees, so there
                    // is always a row to step from.
                    const from = resolveActive(current, options);
                    const at = rows.findIndex({
                        "useActiveOption.useCallback[moveActive].at": (item)=>item.value === from
                    }["useActiveOption.useCallback[moveActive].at"]);
                    const index = direction === "first" ? 0 : direction === "last" ? last : (at + direction + rows.length) % rows.length;
                    return {
                        value: rows[index].value,
                        query: options.query
                    };
                }
            }["useActiveOption.useCallback[moveActive]"]);
        }
    }["useActiveOption.useCallback[moveActive]"], []);
    return {
        activeValue,
        setActiveValue,
        moveActive
    };
}
_s(useActiveOption, "RCUl6X2Bg1ZjQ5pifmaMwzDYICE=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/motion/combobox/use-filtered-options.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "defaultOptionFilter",
    ()=>defaultOptionFilter,
    "useFilteredOptions",
    ()=>useFilteredOptions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$use$2d$active$2d$option$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/combobox/use-active-option.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const defaultOptionFilter = (value, query, keywords)=>{
    const needle = query.trim().toLocaleLowerCase();
    if (!needle) return true;
    const haystack = [
        value,
        ...keywords
    ].join(" ").toLocaleLowerCase();
    let queryIndex = 0;
    for (const character of haystack){
        if (character === needle[queryIndex]) queryIndex += 1;
        if (queryIndex === needle.length) return true;
    }
    return false;
};
function useFilteredOptions({ open, query, value, filter }) {
    _s();
    const [items, setItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(new Map());
    const registerItem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useFilteredOptions.useCallback[registerItem]": (item)=>{
            setItems({
                "useFilteredOptions.useCallback[registerItem]": (current)=>{
                    const existing = current.get(item.value);
                    if (existing?.label === item.label && existing.disabled === item.disabled && existing.id === item.id && existing.ref === item.ref && existing.groupId === item.groupId && existing.keywords.join("\u0000") === item.keywords.join("\u0000")) {
                        return current;
                    }
                    const next = new Map(current);
                    next.set(item.value, item);
                    return next;
                }
            }["useFilteredOptions.useCallback[registerItem]"]);
        }
    }["useFilteredOptions.useCallback[registerItem]"], []);
    const unregisterItem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useFilteredOptions.useCallback[unregisterItem]": (itemValue)=>{
            setItems({
                "useFilteredOptions.useCallback[unregisterItem]": (current)=>{
                    if (!current.has(itemValue)) return current;
                    const next = new Map(current);
                    next.delete(itemValue);
                    return next;
                }
            }["useFilteredOptions.useCallback[unregisterItem]"]);
        }
    }["useFilteredOptions.useCallback[unregisterItem]"], []);
    // The query the list filters by. Closing clears `query`, but the panel is
    // still on screen for its exit, so it keeps filtering by the query it was
    // open with rather than repopulating mid-collapse. The input already reads
    // `query` only while open, so nothing the user can see reads the other one.
    const [openQuery, setOpenQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(query);
    if (open && openQuery !== query) setOpenQuery(query);
    const listQuery = open ? query : openQuery;
    const visibleItems = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useFilteredOptions.useMemo[visibleItems]": ()=>Array.from(items.values()).filter({
                "useFilteredOptions.useMemo[visibleItems]": (item)=>filter(item.value, listQuery, [
                        item.label,
                        ...item.keywords
                    ])
            }["useFilteredOptions.useMemo[visibleItems]"])
    }["useFilteredOptions.useMemo[visibleItems]"], [
        filter,
        items,
        listQuery
    ]);
    const enabledVisibleItems = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useFilteredOptions.useMemo[enabledVisibleItems]": ()=>visibleItems.filter({
                "useFilteredOptions.useMemo[enabledVisibleItems]": (item)=>!item.disabled
            }["useFilteredOptions.useMemo[enabledVisibleItems]"])
    }["useFilteredOptions.useMemo[enabledVisibleItems]"], [
        visibleItems
    ]);
    const visibleValues = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useFilteredOptions.useMemo[visibleValues]": ()=>new Set(visibleItems.map({
                "useFilteredOptions.useMemo[visibleValues]": (item)=>item.value
            }["useFilteredOptions.useMemo[visibleValues]"]))
    }["useFilteredOptions.useMemo[visibleValues]"], [
        visibleItems
    ]);
    const visibleGroupIds = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useFilteredOptions.useMemo[visibleGroupIds]": ()=>new Set(visibleItems.map({
                "useFilteredOptions.useMemo[visibleGroupIds]": (item)=>item.groupId
            }["useFilteredOptions.useMemo[visibleGroupIds]"]))
    }["useFilteredOptions.useMemo[visibleGroupIds]"], [
        visibleItems
    ]);
    const { activeValue, setActiveValue, moveActive } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$use$2d$active$2d$option$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useActiveOption"])({
        open,
        query: listQuery,
        value,
        enabledItems: enabledVisibleItems
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useFilteredOptions.useEffect": ()=>{
            if (!activeValue || !open) return;
            const item = items.get(activeValue)?.ref.current;
            const list = item?.closest("[role='listbox']");
            if (!item || !list) return;
            const itemRect = item.getBoundingClientRect();
            const listRect = list.getBoundingClientRect();
            if (itemRect.top < listRect.top) list.scrollTop -= listRect.top - itemRect.top;
            else if (itemRect.bottom > listRect.bottom) list.scrollTop += itemRect.bottom - listRect.bottom;
        }
    }["useFilteredOptions.useEffect"], [
        activeValue,
        items,
        open
    ]);
    return {
        items,
        registerItem,
        unregisterItem,
        listQuery,
        visibleValues,
        visibleGroupIds,
        visibleCount: visibleItems.length,
        activeValue,
        setActiveValue,
        moveActive,
        activeItemId: activeValue ? items.get(activeValue)?.id : undefined
    };
}
_s(useFilteredOptions, "kSOax/RE2bXi05118Qafv/R94qo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$use$2d$active$2d$option$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useActiveOption"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/motion/expanding-arrow-button.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ExpandingArrowButton",
    ()=>ExpandingArrowButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
// beui.dev/components/motion/expanding-arrow-button/expanding-arrow
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/ease.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$hooks$2f$use$2d$hover$2d$capable$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/hooks/use-hover-capable.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const ARROW_OPACITY = [
    1,
    0.78,
    0.54,
    0.32,
    0.16
];
function DottedChevron({ className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 20 28",
        fill: "none",
        "aria-hidden": "true",
        className: className,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "4",
                cy: "4",
                r: "2",
                fill: "currentColor"
            }, void 0, false, {
                fileName: "[project]/src/components/motion/expanding-arrow-button.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "10",
                cy: "9",
                r: "2",
                fill: "currentColor"
            }, void 0, false, {
                fileName: "[project]/src/components/motion/expanding-arrow-button.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "16",
                cy: "14",
                r: "2",
                fill: "currentColor"
            }, void 0, false, {
                fileName: "[project]/src/components/motion/expanding-arrow-button.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "10",
                cy: "19",
                r: "2",
                fill: "currentColor"
            }, void 0, false, {
                fileName: "[project]/src/components/motion/expanding-arrow-button.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "4",
                cy: "24",
                r: "2",
                fill: "currentColor"
            }, void 0, false, {
                fileName: "[project]/src/components/motion/expanding-arrow-button.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/motion/expanding-arrow-button.tsx",
        lineNumber: 35,
        columnNumber: 5
    }, this);
}
_c = DottedChevron;
const ExpandingArrowButton = /*#__PURE__*/ _s((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_c1 = _s(function ExpandingArrowButton({ children, className, accentClassName, labelClassName, disabled, onMouseEnter, onMouseLeave, onFocus, onBlur, ...rest }, ref) {
    _s();
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const canHover = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$hooks$2f$use$2d$hover$2d$capable$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHoverCapable"])();
    const [hovered, setHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [focused, setFocused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const active = !disabled && (canHover && hovered || focused);
    const layoutTransition = reduce ? {
        duration: 0
    } : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRING_LAYOUT"];
    const handleMouseEnter = (event)=>{
        setHovered(true);
        onMouseEnter?.(event);
    };
    const handleMouseLeave = (event)=>{
        setHovered(false);
        onMouseLeave?.(event);
    };
    const handleFocus = (event)=>{
        setFocused(true);
        onFocus?.(event);
    };
    const handleBlur = (event)=>{
        setFocused(false);
        onBlur?.(event);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].button, {
        ref: ref,
        type: "button",
        disabled: disabled,
        onMouseEnter: handleMouseEnter,
        onMouseLeave: handleMouseLeave,
        onFocus: handleFocus,
        onBlur: handleBlur,
        whileTap: reduce || disabled ? undefined : {
            scale: 0.97
        },
        transition: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRING_PRESS"],
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative inline-flex h-16 min-w-72 items-center overflow-hidden rounded-full bg-primary p-1.5 text-primary-foreground select-none", "outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background", "disabled:pointer-events-none disabled:opacity-50", className),
        ...rest,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].span, {
                layout: "size",
                "aria-hidden": "true",
                transition: layoutTransition,
                style: {
                    width: active ? "calc(100% - 12px)" : 52,
                    borderRadius: 26
                },
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("absolute inset-y-1.5 left-1.5 z-10 overflow-hidden bg-primary-foreground text-primary", accentClassName),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].span, {
                        animate: {
                            opacity: active ? 0 : 1
                        },
                        transition: {
                            duration: reduce ? 0 : 0.1,
                            ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE_OUT"]
                        },
                        className: "absolute inset-0 grid place-items-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DottedChevron, {
                            className: "h-7 w-5"
                        }, void 0, false, {
                            fileName: "[project]/src/components/motion/expanding-arrow-button.tsx",
                            lineNumber: 132,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/motion/expanding-arrow-button.tsx",
                        lineNumber: 127,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "absolute inset-0 flex items-center justify-around px-3",
                        children: ARROW_OPACITY.map((opacity, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].span, {
                                animate: {
                                    opacity: active ? 1 : 0,
                                    transform: active && !reduce ? "translateX(0px)" : "translateX(-6px)"
                                },
                                transition: {
                                    duration: reduce ? 0 : 0.18,
                                    delay: active && !reduce ? 0.04 + index * 0.025 : 0,
                                    ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE_OUT"]
                                },
                                style: {
                                    color: `rgb(10 10 10 / ${opacity})`
                                },
                                className: "inline-grid place-items-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DottedChevron, {
                                    className: "h-7 w-5"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/motion/expanding-arrow-button.tsx",
                                    lineNumber: 152,
                                    columnNumber: 15
                                }, this)
                            }, opacity, false, {
                                fileName: "[project]/src/components/motion/expanding-arrow-button.tsx",
                                lineNumber: 137,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/motion/expanding-arrow-button.tsx",
                        lineNumber: 135,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/motion/expanding-arrow-button.tsx",
                lineNumber: 114,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].span, {
                animate: {
                    opacity: active ? 0 : 1,
                    transform: active && !reduce ? "translateX(6px)" : "translateX(0px)"
                },
                transition: {
                    duration: reduce ? 0 : 0.12,
                    ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE_OUT"]
                },
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative z-0 ml-[76px] mr-5 whitespace-nowrap text-lg font-medium tracking-[-0.02em]", labelClassName),
                children: children
            }, void 0, false, {
                fileName: "[project]/src/components/motion/expanding-arrow-button.tsx",
                lineNumber: 158,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/motion/expanding-arrow-button.tsx",
        lineNumber: 96,
        columnNumber: 5
    }, this);
}, "aCaC75L8WRR9cZNBg1gPtoKn/oU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$hooks$2f$use$2d$hover$2d$capable$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHoverCapable"]
    ];
})), "aCaC75L8WRR9cZNBg1gPtoKn/oU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$hooks$2f$use$2d$hover$2d$capable$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHoverCapable"]
    ];
});
_c2 = ExpandingArrowButton;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "DottedChevron");
__turbopack_context__.k.register(_c1, "ExpandingArrowButton$forwardRef");
__turbopack_context__.k.register(_c2, "ExpandingArrowButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/motion/magnetic.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Magnetic",
    ()=>Magnetic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/value/use-motion-value.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/value/use-spring.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/ease.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$hooks$2f$use$2d$hover$2d$capable$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/hooks/use-hover-capable.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function Magnetic({ children, strength = 0.35, className }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const canHover = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$hooks$2f$use$2d$hover$2d$capable$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHoverCapable"])();
    // Decorative cursor-follow: skip on touch (phantom hover) and reduced motion.
    const enabled = !reduce && canHover;
    const x = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"])(0);
    const y = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"])(0);
    const sx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"])(x, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRING_MOUSE"]);
    const sy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"])(y, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRING_MOUSE"]);
    const onMove = (e)=>{
        const el = ref.current;
        if (!el || !enabled) return;
        const rect = el.getBoundingClientRect();
        x.set((e.clientX - rect.left - rect.width / 2) * strength);
        y.set((e.clientY - rect.top - rect.height / 2) * strength);
    };
    const onLeave = ()=>{
        x.set(0);
        y.set(0);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
        ref: ref,
        onMouseMove: onMove,
        onMouseLeave: onLeave,
        style: {
            x: sx,
            y: sy
        },
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("inline-block", className),
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/motion/magnetic.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
_s(Magnetic, "JE7z0PHmlLaoPqAIqJNos+ZBI94=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$hooks$2f$use$2d$hover$2d$capable$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useHoverCapable"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$spring$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSpring"]
    ];
});
_c = Magnetic;
var _c;
__turbopack_context__.k.register(_c, "Magnetic");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/motion/number-ticker.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "NumberTicker",
    ()=>NumberTicker
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
// beui.dev/components/motion/number/ticker
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/animation/animate/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$use$2d$in$2d$view$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/use-in-view.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/ease.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/i18n.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const DIGIT_HEIGHT_EM = 1.1;
const DIGITS = Array.from({
    length: 10
}, (_, n)=>n);
function NumberTicker({ value, pad, decimals = 0, duration = 0.9, stagger = 0.04, startOnView = true, prefix, suffix, blur = false, className, digitClassName, locale, format }) {
    _s();
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const inView = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$use$2d$in$2d$view$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"])(containerRef, {
        once: true,
        amount: 0.6
    });
    const [armed, setArmed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(!startOnView);
    const { locale: contextLocale } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocale"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NumberTicker.useEffect": ()=>{
            if (startOnView && inView) setArmed(true);
        }
    }["NumberTicker.useEffect"], [
        startOnView,
        inView
    ]);
    const text = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "NumberTicker.useMemo[text]": ()=>{
            const places = Math.max(0, Math.floor(decimals));
            const factor = 10 ** places;
            const rounded = Math.round(value * factor) / factor;
            const formatted = format ? format(rounded) : locale ? rounded.toLocaleString(typeof locale === "string" ? locale : contextLocale, {
                minimumFractionDigits: places,
                maximumFractionDigits: places
            }) : rounded.toFixed(places);
            return pad ? formatted.padStart(pad, "0") : formatted;
        }
    }["NumberTicker.useMemo[text]"], [
        value,
        pad,
        decimals,
        format,
        locale,
        contextLocale
    ]);
    const glyphs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "NumberTicker.useMemo[glyphs]": ()=>{
            const chars = text.split("");
            // Key by place value (position from the right): a changing digit keeps its
            // identity and rolls to the new value instead of remounting and replaying
            // from 0. Growing numbers add glyphs on the left without re-keying the
            // ones, tens, hundreds already on screen.
            return chars.map({
                "NumberTicker.useMemo[glyphs]": (char, i)=>({
                        char,
                        id: `g-${chars.length - 1 - i}`
                    })
            }["NumberTicker.useMemo[glyphs]"]);
        }
    }["NumberTicker.useMemo[glyphs]"], [
        text
    ]);
    const readableText = `${prefix ?? ""}${text}${suffix ?? ""}`;
    // Stagger is an entrance flourish. Once the reveal has played, value
    // changes roll every digit immediately - a per-digit delay on live updates
    // reads as lag.
    const [entered, setEntered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NumberTicker.useEffect": ()=>{
            if (!armed || entered) return;
            const total = (duration + glyphs.length * stagger) * 1000;
            const t = window.setTimeout({
                "NumberTicker.useEffect.t": ()=>setEntered(true)
            }["NumberTicker.useEffect.t"], total);
            return ({
                "NumberTicker.useEffect": ()=>window.clearTimeout(t)
            })["NumberTicker.useEffect"];
        }
    }["NumberTicker.useEffect"], [
        armed,
        entered,
        duration,
        stagger,
        glyphs.length
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        ref: containerRef,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("inline-flex items-baseline tabular-nums", className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                children: readableText
            }, void 0, false, {
                fileName: "[project]/src/components/motion/number-ticker.tsx",
                lineNumber: 112,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                className: "inline-flex items-baseline",
                children: [
                    prefix ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: prefix
                    }, void 0, false, {
                        fileName: "[project]/src/components/motion/number-ticker.tsx",
                        lineNumber: 114,
                        columnNumber: 19
                    }, this) : null,
                    glyphs.map(({ char, id }, i)=>{
                        const isDigit = /\d/.test(char);
                        if (!isDigit) {
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "inline-block",
                                children: char
                            }, id, false, {
                                fileName: "[project]/src/components/motion/number-ticker.tsx",
                                lineNumber: 119,
                                columnNumber: 15
                            }, this);
                        }
                        const digit = Number(char);
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Digit, {
                            digit: armed ? digit : 0,
                            delay: entered ? 0 : i * stagger,
                            duration: duration,
                            blur: blur,
                            className: digitClassName
                        }, id, false, {
                            fileName: "[project]/src/components/motion/number-ticker.tsx",
                            lineNumber: 126,
                            columnNumber: 13
                        }, this);
                    }),
                    suffix ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: suffix
                    }, void 0, false, {
                        fileName: "[project]/src/components/motion/number-ticker.tsx",
                        lineNumber: 136,
                        columnNumber: 19
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/motion/number-ticker.tsx",
                lineNumber: 113,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/motion/number-ticker.tsx",
        lineNumber: 108,
        columnNumber: 5
    }, this);
}
_s(NumberTicker, "RQwRrT7cPWUbww4FJoZ5zH7oSKU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$use$2d$in$2d$view$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useInView"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocale"]
    ];
});
_c = NumberTicker;
function Digit({ digit, delay, duration, blur, className }) {
    _s1();
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const columnRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Digit.useEffect": ()=>{
            if (reduce || !blur || !columnRef.current || !Number.isFinite(digit)) {
                return;
            }
            const node = columnRef.current;
            const controls = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animate"])(node, {
                filter: [
                    "blur(10px)",
                    "blur(0px)"
                ]
            }, {
                duration: Math.min(duration * 0.75, 0.32),
                delay,
                ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE_OUT"]
            });
            return ({
                "Digit.useEffect": ()=>{
                    controls.stop();
                    node.style.filter = "blur(0px)";
                }
            })["Digit.useEffect"];
        }
    }["Digit.useEffect"], [
        blur,
        delay,
        digit,
        duration,
        reduce
    ]);
    return(// The invisible in-flow digit gives the slot a real text baseline so it
    // lines up with surrounding text; clip-path clips the rolling column
    // without moving that baseline the way overflow: hidden would.
    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative inline-block text-center [clip-path:inset(0)]", className),
        style: {
            height: `${DIGIT_HEIGHT_EM}em`,
            lineHeight: `${DIGIT_HEIGHT_EM}em`,
            width: "1ch"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "invisible",
                children: digit
            }, void 0, false, {
                fileName: "[project]/src/components/motion/number-ticker.tsx",
                lineNumber: 195,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].span, {
                ref: columnRef,
                initial: {
                    y: 0
                },
                animate: {
                    y: `-${digit * DIGIT_HEIGHT_EM}em`
                },
                transition: reduce ? {
                    duration: 0
                } : {
                    duration,
                    delay,
                    ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE_OUT"]
                },
                className: "absolute inset-x-0 top-0 flex flex-col items-center will-change-[transform,filter]",
                children: DIGITS.map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "flex h-[1.1em] items-center justify-center leading-none",
                        children: n
                    }, n, false, {
                        fileName: "[project]/src/components/motion/number-ticker.tsx",
                        lineNumber: 208,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/motion/number-ticker.tsx",
                lineNumber: 196,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/motion/number-ticker.tsx",
        lineNumber: 184,
        columnNumber: 5
    }, this));
}
_s1(Digit, "iLkf10lSVYmMpVQtT7wQpRtsiAs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c1 = Digit;
var _c, _c1;
__turbopack_context__.k.register(_c, "NumberTicker");
__turbopack_context__.k.register(_c1, "Digit");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/motion/popover-position.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "usePopoverPortalPosition",
    ()=>usePopoverPortalPosition
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function sameLayout(a, b) {
    return a?.trigger.left === b.trigger.left && a.trigger.top === b.trigger.top && a.trigger.width === b.trigger.width && a.trigger.height === b.trigger.height && a.content.width === b.content.width && a.content.height === b.content.height;
}
function usePopoverPortalPosition(triggerRef, contentRef, active) {
    _s();
    const [layout, setLayout] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const update = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "usePopoverPortalPosition.useCallback[update]": ()=>{
            const trigger = triggerRef.current;
            const content = contentRef.current;
            if (!trigger || !content) return;
            const rect = trigger.getBoundingClientRect();
            const next = {
                trigger: {
                    left: rect.left,
                    top: rect.top,
                    width: rect.width,
                    height: rect.height
                },
                content: {
                    width: content.offsetWidth,
                    height: content.offsetHeight
                }
            };
            setLayout({
                "usePopoverPortalPosition.useCallback[update]": (current)=>sameLayout(current, next) ? current : next
            }["usePopoverPortalPosition.useCallback[update]"]);
        }
    }["usePopoverPortalPosition.useCallback[update]"], [
        contentRef,
        triggerRef
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "usePopoverPortalPosition.useLayoutEffect": ()=>{
            update();
            if (!active) return;
            const trigger = triggerRef.current;
            const content = contentRef.current;
            const observer = new ResizeObserver(update);
            if (trigger) observer.observe(trigger);
            if (content) observer.observe(content);
            window.addEventListener("scroll", update, true);
            window.addEventListener("resize", update);
            return ({
                "usePopoverPortalPosition.useLayoutEffect": ()=>{
                    observer.disconnect();
                    window.removeEventListener("scroll", update, true);
                    window.removeEventListener("resize", update);
                }
            })["usePopoverPortalPosition.useLayoutEffect"];
        }
    }["usePopoverPortalPosition.useLayoutEffect"], [
        active,
        contentRef,
        triggerRef,
        update
    ]);
    return layout;
}
_s(usePopoverPortalPosition, "WPgOhnTQdukZonocB5/9Ps76tOc=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/motion/send-button.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SendButton",
    ()=>SendButton,
    "sendButtonMessages",
    ()=>sendButtonMessages
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
// beui.dev/micro-interactions/send-button
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$text$2d$morph$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/text-morph.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/ease.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/i18n.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sound$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/sound.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sounds$2f$navigate$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/sounds/navigate.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sounds$2f$success$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/sounds/success.ts [app-client] (ecmascript)");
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
;
;
;
const sendButtonMessages = {
    send: "Send",
    sending: "Sending",
    sent: "Sent"
};
// Sending shows at least this long, so the flight always reads.
const SENDING_MS = 1000;
const SENT_MS = 1800;
const EXIT = {
    duration: 0.14,
    ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE_OUT"]
};
const FADE = {
    duration: 0.16,
    ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE_OUT"]
};
const DRAW = {
    duration: 0.28,
    ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE_OUT"],
    delay: 0.08
};
// A short wind-up back and down, then away, accelerating like a throw.
const LAUNCH = {
    duration: 0.55,
    times: [
        0,
        0.22,
        1
    ],
    ease: [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE_OUT"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE_IN"]
    ]
};
// The contrail starts as the plane leaves the wind-up and accelerates with
// it, then erases from its tail.
const TRAIL = {
    duration: 0.8,
    times: [
        0,
        0.5,
        1
    ],
    ease: [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE_IN"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE_OUT"]
    ],
    delay: 0.14
};
// The dots bounce in a wave while it sends.
const BOUNCE = {
    duration: 0.6,
    ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE_IN_OUT"],
    repeat: Number.POSITIVE_INFINITY,
    repeatDelay: 0.1
};
const DOTS = [
    0,
    1,
    2
];
function SendButton({ onSend, labels, sound = false, className, onClick, ...rest }) {
    _s();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMessages"])("SendButton", sendButtonMessages, labels);
    const playSend = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sound$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSound"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sounds$2f$navigate$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["navigateSound"], {
        enabled: sound
    });
    const playSent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sound$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSound"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sounds$2f$success$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["successSound"], {
        enabled: sound
    });
    const reduce = Boolean((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])());
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("idle");
    // Counts sends, so each one replays the contrail.
    const [flights, setFlights] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SendButton.useEffect": ()=>{
            if (phase !== "sent") return;
            const id = setTimeout({
                "SendButton.useEffect.id": ()=>setPhase("idle")
            }["SendButton.useEffect.id"], SENT_MS);
            return ({
                "SendButton.useEffect": ()=>clearTimeout(id)
            })["SendButton.useEffect"];
        }
    }["SendButton.useEffect"], [
        phase
    ]);
    const send = async ()=>{
        setPhase("sending");
        setFlights((count)=>count + 1);
        const started = Date.now();
        try {
            await onSend?.();
        } catch  {
            setPhase("idle");
            return;
        }
        const wait = Math.max(0, SENDING_MS - (Date.now() - started));
        setTimeout(()=>{
            playSent();
            setPhase("sent");
        }, wait);
    };
    const instant = {
        duration: 0
    };
    const fadeOnly = {
        initial: {
            opacity: 0
        },
        animate: {
            opacity: 1
        },
        exit: {
            opacity: 0,
            transition: EXIT
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].button, {
        type: "button",
        "aria-busy": phase === "sending" || undefined,
        whileTap: reduce || phase !== "idle" ? undefined : {
            scale: 0.95
        },
        transition: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRING_PRESS"],
        onClick: (event)=>{
            onClick?.(event);
            if (event.defaultPrevented || phase !== "idle") return;
            playSend();
            void send();
        },
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(// The pill clips the plane, so it leaves and returns through the edge.
        "relative inline-flex h-9 items-center overflow-hidden rounded-full border pr-2.5 pl-3 text-sm font-medium transition-colors duration-200", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50", "disabled:pointer-events-none disabled:opacity-50", phase === "sent" ? "border-primary/30 bg-primary/10 text-primary" : "border-primary bg-primary text-primary-foreground hover:bg-primary/90", className),
        ...rest,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "relative inline-flex size-4 shrink-0",
                children: [
                    flights > 0 && !reduce ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        viewBox: "0 0 40 40",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: 1.5,
                        strokeLinecap: "round",
                        "aria-hidden": "true",
                        className: "pointer-events-none absolute top-1/2 left-1/2 size-10 -translate-x-1/2 -translate-y-1/2 overflow-visible",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].path, {
                            d: "M14 26 Q 22 22 40 4",
                            initial: {
                                pathLength: 0,
                                pathOffset: 0,
                                opacity: 0.5
                            },
                            animate: {
                                pathLength: [
                                    0,
                                    1,
                                    1
                                ],
                                pathOffset: [
                                    0,
                                    0,
                                    1
                                ],
                                opacity: [
                                    0.5,
                                    0.5,
                                    0
                                ]
                            },
                            transition: TRAIL
                        }, void 0, false, {
                            fileName: "[project]/src/components/motion/send-button.tsx",
                            lineNumber: 135,
                            columnNumber: 13
                        }, this)
                    }, flights, false, {
                        fileName: "[project]/src/components/motion/send-button.tsx",
                        lineNumber: 125,
                        columnNumber: 11
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                        initial: false,
                        children: phase === "idle" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].svg, {
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: 2,
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            "aria-hidden": "true",
                            className: "absolute inset-0 size-4",
                            // Comes back in from the bottom left, as if it looped around.
                            initial: reduce ? {
                                opacity: 0
                            } : {
                                x: -18,
                                y: 18,
                                opacity: 0
                            },
                            animate: {
                                x: 0,
                                y: 0,
                                rotate: 0,
                                opacity: 1
                            },
                            exit: reduce ? {
                                opacity: 0,
                                transition: EXIT
                            } : {
                                x: [
                                    0,
                                    -2,
                                    30
                                ],
                                y: [
                                    0,
                                    2,
                                    -30
                                ],
                                rotate: [
                                    0,
                                    -12,
                                    0
                                ],
                                opacity: [
                                    1,
                                    1,
                                    0
                                ],
                                transition: LAUNCH
                            },
                            transition: reduce ? FADE : {
                                ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRING_SWAP"],
                                opacity: FADE
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M21 3L10.5 13.5"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/motion/send-button.tsx",
                                    lineNumber: 165,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M21 3l-6.5 18-4-7.5L3 9.5 21 3z"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/motion/send-button.tsx",
                                    lineNumber: 166,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, "plane", true, {
                            fileName: "[project]/src/components/motion/send-button.tsx",
                            lineNumber: 145,
                            columnNumber: 13
                        }, this) : phase === "sending" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].span, {
                            "aria-hidden": "true",
                            className: "absolute inset-0 flex items-center justify-center gap-[2px]",
                            ...fadeOnly,
                            // Waits for the plane to clear the pill.
                            transition: {
                                ...FADE,
                                delay: reduce ? 0 : 0.32
                            },
                            children: DOTS.map((dot)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].span, {
                                    className: "size-[3px] rounded-full bg-current",
                                    animate: reduce ? undefined : {
                                        y: [
                                            0,
                                            -3,
                                            0
                                        ]
                                    },
                                    transition: {
                                        ...BOUNCE,
                                        delay: 0.32 + dot * 0.12
                                    }
                                }, dot, false, {
                                    fileName: "[project]/src/components/motion/send-button.tsx",
                                    lineNumber: 178,
                                    columnNumber: 17
                                }, this))
                        }, "dots", false, {
                            fileName: "[project]/src/components/motion/send-button.tsx",
                            lineNumber: 169,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].svg, {
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: 2.5,
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            "aria-hidden": "true",
                            className: "absolute inset-0 size-4",
                            initial: reduce ? {
                                opacity: 0
                            } : {
                                opacity: 0,
                                scale: 0.5
                            },
                            animate: {
                                opacity: 1,
                                scale: 1
                            },
                            exit: reduce ? {
                                opacity: 0,
                                transition: EXIT
                            } : {
                                opacity: 0,
                                scale: 0.6,
                                transition: EXIT
                            },
                            transition: reduce ? FADE : {
                                scale: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRING_PRESS"],
                                opacity: FADE
                            },
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].path, {
                                d: "M4.5 12.5l5 5L19.5 7",
                                initial: {
                                    pathLength: reduce ? 1 : 0
                                },
                                animate: {
                                    pathLength: 1
                                },
                                transition: reduce ? instant : DRAW
                            }, void 0, false, {
                                fileName: "[project]/src/components/motion/send-button.tsx",
                                lineNumber: 202,
                                columnNumber: 15
                            }, this)
                        }, "check", false, {
                            fileName: "[project]/src/components/motion/send-button.tsx",
                            lineNumber: 187,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/motion/send-button.tsx",
                        lineNumber: 143,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/motion/send-button.tsx",
                lineNumber: 122,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "px-1.5",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$text$2d$morph$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TextMorph"], {
                    children: t(phase === "idle" ? "send" : phase)
                }, void 0, false, {
                    fileName: "[project]/src/components/motion/send-button.tsx",
                    lineNumber: 213,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/motion/send-button.tsx",
                lineNumber: 212,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/motion/send-button.tsx",
        lineNumber: 99,
        columnNumber: 5
    }, this);
}
_s(SendButton, "ORbeNU+IXGPdcfriGyLQ1Ifm3wE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMessages"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sound$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSound"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sound$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSound"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c = SendButton;
var _c;
__turbopack_context__.k.register(_c, "SendButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/motion/text-morph.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TextMorph",
    ()=>TextMorph
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/animation/animate/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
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
// Letters arrive one at a time and spring up into place. This spring is a
// little looser than SPRING_SWAP on purpose: a small settle on each letter is
// what makes the sequence read as letters landing rather than a fade.
const SPRING_LETTER = {
    type: "spring",
    stiffness: 520,
    damping: 22,
    mass: 0.6
};
const STAGGER_IN = 0.035;
// Leaving letters go faster than new ones arrive, so the exit never holds up the entry.
const STAGGER_OUT = 0.02;
const RISE = 8;
const FADE_IN = {
    duration: 0.16,
    ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE_OUT"]
};
const FADE_OUT = {
    duration: 0.12,
    ease: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EASE_OUT"]
};
/** Index pairs (old, new) of the longest common subsequence of two lists. */ function lcsPairs(a, b) {
    const cols = b.length + 1;
    const table = new Uint16Array((a.length + 1) * cols);
    for(let i = a.length - 1; i >= 0; i--){
        for(let j = b.length - 1; j >= 0; j--){
            table[i * cols + j] = a[i] === b[j] ? table[(i + 1) * cols + j + 1] + 1 : Math.max(table[(i + 1) * cols + j], table[i * cols + j + 1]);
        }
    }
    const pairs = [];
    let i = 0;
    let j = 0;
    while(i < a.length && j < b.length){
        if (a[i] === b[j]) {
            pairs.push([
                i,
                j
            ]);
            i++;
            j++;
        } else if (table[(i + 1) * cols + j] >= table[i * cols + j + 1]) i++;
        else j++;
    }
    return pairs;
}
/** The nearest id in `ids` that is kept, searching one way first and then the other. */ function nearestKept(index, ids, kept, forwardFirst) {
    const scan = (step)=>{
        for(let k = index + step; k >= 0 && k < ids.length; k += step){
            if (kept.has(ids[k])) return ids[k];
        }
        return undefined;
    };
    return forwardFirst ? scan(1) ?? scan(-1) : scan(-1) ?? scan(1);
}
function firstMorph(text) {
    const glyphs = Array.from(text, (char, id)=>({
            id,
            char
        }));
    return {
        text,
        glyphs,
        nextId: glyphs.length,
        enterAnchor: new Map(),
        leaveAnchor: new Map(),
        enterOrder: new Map(),
        leaveOrder: new Map()
    };
}
/**
 * Pairs the old glyphs with the new string by their longest common
 * subsequence: paired glyphs keep their id (and their element), the rest
 * leave or arrive, each tied to the nearest glyph that stays.
 */ function nextMorph(previous, text) {
    const chars = Array.from(text);
    const pairs = lcsPairs(previous.glyphs.map((glyph)=>glyph.char), chars);
    const reuse = new Map(pairs.map(([o, n])=>[
            n,
            previous.glyphs[o].id
        ]));
    let nextId = previous.nextId;
    const glyphs = chars.map((char, index)=>({
            id: reuse.get(index) ?? nextId++,
            char
        }));
    const kept = new Set(reuse.values());
    const oldIds = previous.glyphs.map((glyph)=>glyph.id);
    const newIds = glyphs.map((glyph)=>glyph.id);
    const leaveAnchor = new Map();
    oldIds.forEach((id, index)=>{
        if (kept.has(id)) return;
        const anchor = nearestKept(index, oldIds, kept, true);
        if (anchor !== undefined) leaveAnchor.set(id, anchor);
    });
    const enterAnchor = new Map();
    newIds.forEach((id, index)=>{
        if (kept.has(id)) return;
        const anchor = nearestKept(index, newIds, kept, false);
        if (anchor !== undefined) enterAnchor.set(id, anchor);
    });
    const enterOrder = new Map(newIds.filter((id)=>!kept.has(id)).map((id, order)=>[
            id,
            order
        ]));
    const leaveOrder = new Map(oldIds.filter((id)=>!kept.has(id)).reverse().map((id, order)=>[
            id,
            order
        ]));
    return {
        text,
        glyphs,
        nextId,
        enterAnchor,
        leaveAnchor,
        enterOrder,
        leaveOrder
    };
}
/** The x a glyph is drawn at right now, mid-slide included. */ function drawnX(el) {
    const transform = getComputedStyle(el).transform;
    return transform && transform !== "none" ? new DOMMatrixReadOnly(transform).m41 : 0;
}
function TextMorph({ children: text, className }) {
    _s();
    const reduce = Boolean((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])());
    const [morph, setMorph] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "TextMorph.useState": ()=>firstMorph(text)
    }["TextMorph.useState"]);
    // Derive the next morph during render, so the new glyphs and their ids
    // land in the same commit as the text.
    let current = morph;
    if (morph.text !== text) {
        current = nextMorph(morph, text);
        setMorph(current);
    }
    const rootRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const nodes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    // Each glyph's layout x inside the root from the last commit, transforms excluded.
    const layout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    const [width, setWidth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "TextMorph.useLayoutEffect": ()=>{
            const root = rootRef.current;
            if (!root) return;
            const origin = root.getBoundingClientRect().left;
            const next = new Map();
            for (const glyph of current.glyphs){
                const el = nodes.current.get(glyph.id);
                if (el) next.set(glyph.id, el.getBoundingClientRect().left - origin - drawnX(el));
            }
            const before = layout.current;
            layout.current = next;
            setWidth(root.offsetWidth);
            if (reduce || before.size === 0) return;
            const travel = {
                "TextMorph.useLayoutEffect.travel": (id)=>{
                    const from = before.get(id);
                    const to = next.get(id);
                    return from === undefined || to === undefined ? 0 : to - from;
                }
            }["TextMorph.useLayoutEffect.travel"];
            for (const glyph of current.glyphs){
                const el = nodes.current.get(glyph.id);
                if (!el) continue;
                if (before.has(glyph.id)) {
                    // Kept: jump back to where it is drawn, then spring to the new place.
                    const from = drawnX(el) - travel(glyph.id);
                    if (Math.abs(from) > 0.5) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animate"])(el, {
                        x: [
                            from,
                            0
                        ]
                    }, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRING_LAYOUT"]);
                } else {
                    // New: start where its anchor came from and travel in with it.
                    const anchor = current.enterAnchor.get(glyph.id);
                    const from = anchor === undefined ? 0 : -travel(anchor);
                    if (Math.abs(from) > 0.5) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animate"])(el, {
                        x: [
                            from,
                            0
                        ]
                    }, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRING_LAYOUT"]);
                }
            }
            // Leaving: popLayout has pinned them where they were; ride the anchor out.
            for (const [id, anchor] of current.leaveAnchor){
                const el = nodes.current.get(id);
                const shift = travel(anchor);
                if (el && Math.abs(shift) > 0.5) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animate"])(el, {
                    x: drawnX(el) + shift
                }, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRING_LAYOUT"]);
            }
        }
    }["TextMorph.useLayoutEffect"], [
        current,
        reduce
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].span, {
        initial: false,
        animate: width === undefined ? undefined : {
            width
        },
        transition: reduce ? {
            duration: 0
        } : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$ease$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SPRING_SWAP"],
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("inline-block whitespace-pre", className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                children: text
            }, void 0, false, {
                fileName: "[project]/src/components/motion/text-morph.tsx",
                lineNumber: 212,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                ref: rootRef,
                "aria-hidden": "true",
                className: "relative inline-flex whitespace-pre",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                    initial: false,
                    mode: "popLayout",
                    custom: current,
                    children: current.glyphs.map((glyph)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].span, {
                            ref: (node)=>{
                                if (node) nodes.current.set(glyph.id, node);
                                else nodes.current.delete(glyph.id);
                            },
                            className: "inline-block",
                            custom: current,
                            variants: {
                                // Each new letter springs up from just below, on its own beat.
                                enter: {
                                    opacity: 0,
                                    y: reduce ? 0 : RISE
                                },
                                shown: (morph)=>{
                                    const delay = reduce ? 0 : (morph.enterOrder.get(glyph.id) ?? 0) * STAGGER_IN;
                                    return {
                                        opacity: 1,
                                        y: 0,
                                        transition: {
                                            y: {
                                                ...SPRING_LETTER,
                                                delay
                                            },
                                            opacity: {
                                                ...FADE_IN,
                                                delay
                                            }
                                        }
                                    };
                                },
                                // Leaving letters drop back down the way new ones rise, last letter first.
                                gone: (morph)=>{
                                    const delay = reduce ? 0 : (morph.leaveOrder.get(glyph.id) ?? 0) * STAGGER_OUT;
                                    return {
                                        opacity: 0,
                                        y: reduce ? 0 : RISE,
                                        transition: {
                                            y: {
                                                ...SPRING_LETTER,
                                                delay
                                            },
                                            opacity: {
                                                ...FADE_OUT,
                                                delay
                                            }
                                        }
                                    };
                                }
                            },
                            initial: "enter",
                            animate: "shown",
                            exit: "gone",
                            children: glyph.char
                        }, glyph.id, false, {
                            fileName: "[project]/src/components/motion/text-morph.tsx",
                            lineNumber: 218,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/motion/text-morph.tsx",
                    lineNumber: 216,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/motion/text-morph.tsx",
                lineNumber: 213,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/motion/text-morph.tsx",
        lineNumber: 206,
        columnNumber: 5
    }, this);
}
_s(TextMorph, "O87XrU7xwuOQcp9wf8c3ctz2cKY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c = TextMorph;
var _c;
__turbopack_context__.k.register(_c, "TextMorph");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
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
"[project]/src/components/motion/timeline.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Timeline",
    ()=>Timeline,
    "timelineMessages",
    ()=>timelineMessages
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
// beui.dev/components/motion/timeline
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/animation/animate/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/value/use-motion-value.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/value/use-transform.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/i18n.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$touch$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/touch.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
// Timeline-specific: a release spring that takes the flick velocity, so the
// track coasts on past the finger and settles onto an event without a step.
const GLIDE_SPRING = {
    stiffness: 120,
    damping: 24,
    mass: 1
};
// Projected events per unit of release velocity (events/s), capped.
const FLICK_MOMENTUM = 0.3;
const MAX_FLICK_EVENTS = 4;
// Pointer travel before a press becomes a drag. Below it the press is a click.
const DRAG_THRESHOLD = 4;
// Past either end the track follows the pointer at this fraction.
const RUBBER_BAND = 0.3;
// Neighbours rest at this scale, veiled by SIDE_DIM; the focused event sits
// at full strength. The card is dimmed by a veil in the stage colour rather
// than by opacity, so it stays solid and nothing behind shows through it.
const SIDE_SCALE = 0.72;
const SIDE_DIM = 0.45;
// Year numerals drift at this fraction of the track speed, so they read as a
// far layer behind the cards.
const YEAR_PARALLAX = 0.5;
// Gap above the year numerals, as a fraction of their font size.
const YEAR_INSET = 0.33;
// Cards sit on the stage middle, between two equal bands: the top one holds
// the year numerals, and each holds the apex one fan of cables leaves from.
const CARD_CENTER = 0.5;
// Each gap between cards holds a group of ticks: GAP_TICKS lines spread over
// GAP_TICK_SPAN of the gap, the middle one taller and brighter. Heights are
// fractions of the card width so the group scales with the cards.
const GAP_TICKS = 5;
const GAP_TICK_SPAN = 0.7;
const TICK_SHORT = 0.13;
const TICK_TALL = 0.2;
const timelineMessages = {
    label: "Timeline",
    hint: "Use the left and right arrow keys to move between events."
};
const MONTH = new Intl.DateTimeFormat("en-US", {
    month: "short",
    timeZone: "UTC"
});
function toDate(date) {
    return typeof date === "string" ? new Date(date) : date;
}
function defaultFormatYear(date) {
    return `’${String(date.getUTCFullYear()).slice(-2)}`;
}
function defaultFormatDate(date) {
    return `${MONTH.format(date)} ${date.getUTCDate()} ${defaultFormatYear(date)}`;
}
function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
}
/** Card center relative to the stage center. Over the first step a card
 * travels `near`, which leaves the same gap beside the bigger focused card
 * as between the smaller cards further out, one `step` apart. */ function cardX(o, { step, near }) {
    const a = Math.abs(o);
    return Math.sign(o) * (a <= 1 ? a * near : near + (a - 1) * step);
}
function cardScale(o) {
    return 1 - (1 - SIDE_SCALE) * Math.min(Math.abs(o), 1);
}
function TimelineCard({ scroll, index, geometry, event, dateLabel, active, onSelect, onKeyDown, buttonRef }) {
    _s();
    const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const { cardWidth } = geometry;
    const offset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(scroll, {
        "TimelineCard.useTransform[offset]": (s)=>index - s
    }["TimelineCard.useTransform[offset]"]);
    // Off-stage cards stay visible to the browser (the stage clips them), so
    // Home and End can focus a card that is still far away.
    const x = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(offset, {
        "TimelineCard.useTransform[x]": (o)=>cardX(o, geometry)
    }["TimelineCard.useTransform[x]"]);
    const scale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(offset, cardScale);
    // Nearer the center paints on top, so a card arriving at the center slides
    // over the one leaving mid-drag.
    const zIndex = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(offset, {
        "TimelineCard.useTransform[zIndex]": (o)=>100 - Math.round(Math.abs(o) * 10)
    }["TimelineCard.useTransform[zIndex]"]);
    const veilOpacity = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(offset, {
        "TimelineCard.useTransform[veilOpacity]": (o)=>SIDE_DIM * Math.min(Math.abs(o), 1)
    }["TimelineCard.useTransform[veilOpacity]"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].li, {
        "data-slot": "timeline-event",
        "data-active": active || undefined,
        className: "absolute left-1/2",
        style: {
            top: `${CARD_CENTER * 100}%`,
            x,
            scale,
            zIndex,
            width: cardWidth,
            marginLeft: -cardWidth / 2
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative -translate-y-1/2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative overflow-hidden rounded-3xl border border-border bg-card",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "px-3.5 pt-3 pb-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    id: `${id}-date`,
                                    className: "text-muted-foreground text-xs tabular-nums",
                                    children: dateLabel
                                }, void 0, false, {
                                    fileName: "[project]/src/components/motion/timeline.tsx",
                                    lineNumber: 216,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    id: `${id}-title`,
                                    className: "truncate font-medium text-base text-foreground tracking-tight",
                                    children: event.title
                                }, void 0, false, {
                                    fileName: "[project]/src/components/motion/timeline.tsx",
                                    lineNumber: 222,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/motion/timeline.tsx",
                            lineNumber: 215,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "px-2",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-background",
                                children: event.media
                            }, void 0, false, {
                                fileName: "[project]/src/components/motion/timeline.tsx",
                                lineNumber: 230,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/motion/timeline.tsx",
                            lineNumber: 229,
                            columnNumber: 11
                        }, this),
                        event.meta ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-1.5 px-3.5 py-2.5 text-muted-foreground text-sm tabular-nums",
                            children: event.meta
                        }, void 0, false, {
                            fileName: "[project]/src/components/motion/timeline.tsx",
                            lineNumber: 235,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-2"
                        }, void 0, false, {
                            fileName: "[project]/src/components/motion/timeline.tsx",
                            lineNumber: 239,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                            "aria-hidden": "true",
                            className: "pointer-events-none absolute inset-0 bg-background",
                            style: {
                                opacity: veilOpacity
                            }
                        }, void 0, false, {
                            fileName: "[project]/src/components/motion/timeline.tsx",
                            lineNumber: 241,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/motion/timeline.tsx",
                    lineNumber: 214,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    ref: buttonRef,
                    type: "button",
                    tabIndex: active ? 0 : -1,
                    "aria-current": active ? "step" : undefined,
                    "aria-labelledby": `${id}-date ${id}-title`,
                    onClick: ()=>onSelect(index),
                    onKeyDown: (e)=>onKeyDown(e, index),
                    className: "absolute inset-0 cursor-pointer rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-foreground"
                }, void 0, false, {
                    fileName: "[project]/src/components/motion/timeline.tsx",
                    lineNumber: 249,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/motion/timeline.tsx",
            lineNumber: 213,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/motion/timeline.tsx",
        lineNumber: 198,
        columnNumber: 5
    }, this);
}
_s(TimelineCard, "iyjxSWAtsKi8MNZamfziNCvxTyE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"]
    ];
});
_c = TimelineCard;
// Cables reach this far across a card's half-width, so they meet its top edge
// just inside the corners.
const CABLE_REACH = 0.8;
// Only the centered card and its two neighbours carry cables: full strength
// out to CABLE_HOLD events from the center, gone by CABLE_FADE, so the fan
// stays at six lines however many events there are.
const CABLE_HOLD = 1;
const CABLE_FADE = 1.6;
/**
 * Lines from the apexes at the top and bottom center to one card's near
 * corners. Each ends at the card's vertical center, behind the opaque
 * surface, so the visible part stops exactly where it meets the card's top or
 * bottom edge and reads as attached there, with no measuring of the card.
 */ function Cables({ scroll, index, geometry, height }) {
    _s1();
    const { halfWidth, cardWidth } = geometry;
    const offset = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(scroll, {
        "Cables.useTransform[offset]": (s)=>index - s
    }["Cables.useTransform[offset]"]);
    const reach = (o)=>cardWidth / 2 * cardScale(o) * CABLE_REACH;
    const left = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(offset, {
        "Cables.useTransform[left]": (o)=>halfWidth + cardX(o, geometry) - reach(o)
    }["Cables.useTransform[left]"]);
    const right = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(offset, {
        "Cables.useTransform[right]": (o)=>halfWidth + cardX(o, geometry) + reach(o)
    }["Cables.useTransform[right]"]);
    const opacity = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(offset, {
        "Cables.useTransform[opacity]": (o)=>clamp((CABLE_FADE - Math.abs(o)) / (CABLE_FADE - CABLE_HOLD), 0, 1)
    }["Cables.useTransform[opacity]"]);
    const y = height * CARD_CENTER;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].g, {
        style: {
            opacity
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].line, {
                x1: halfWidth,
                y1: 0,
                x2: left,
                y2: y
            }, void 0, false, {
                fileName: "[project]/src/components/motion/timeline.tsx",
                lineNumber: 307,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].line, {
                x1: halfWidth,
                y1: 0,
                x2: right,
                y2: y
            }, void 0, false, {
                fileName: "[project]/src/components/motion/timeline.tsx",
                lineNumber: 308,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].line, {
                x1: halfWidth,
                y1: height,
                x2: left,
                y2: y
            }, void 0, false, {
                fileName: "[project]/src/components/motion/timeline.tsx",
                lineNumber: 309,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].line, {
                x1: halfWidth,
                y1: height,
                x2: right,
                y2: y
            }, void 0, false, {
                fileName: "[project]/src/components/motion/timeline.tsx",
                lineNumber: 310,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/motion/timeline.tsx",
        lineNumber: 306,
        columnNumber: 5
    }, this);
}
_s1(Cables, "JiinXjJEDZtC9wF9J9837vopxD0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"]
    ];
});
_c1 = Cables;
function YearMark({ scroll, position, step, label, fontSize }) {
    _s2();
    const x = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(scroll, {
        "YearMark.useTransform[x]": (s)=>(position - s) * step * YEAR_PARALLAX
    }["YearMark.useTransform[x]"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
        "aria-hidden": "true",
        className: "absolute left-1/2",
        // Inset from the top so the numeral sits under the cables' apex, with
        // air above it.
        style: {
            x,
            top: fontSize * YEAR_INSET
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "block -translate-x-1/2 font-medium text-foreground/[0.06] leading-none tracking-tighter tabular-nums",
            style: {
                fontSize
            },
            children: label
        }, void 0, false, {
            fileName: "[project]/src/components/motion/timeline.tsx",
            lineNumber: 338,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/motion/timeline.tsx",
        lineNumber: 331,
        columnNumber: 5
    }, this);
}
_s2(YearMark, "n/VPDGCZ62aNh4dqqlLbNnI7ycM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"]
    ];
});
_c2 = YearMark;
/**
 * The tick group in the gap after card `index`. It sits midway between that
 * card's right edge and the next card's left edge; the gap keeps one width
 * while the cards move (see `cardX`), so the group only translates.
 */ function GapTicks({ scroll, index, geometry, gap }) {
    _s3();
    const { cardWidth } = geometry;
    const x = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"])(scroll, {
        "GapTicks.useTransform[x]": (s)=>{
            const o = index - s;
            const right = cardX(o, geometry) + cardWidth * cardScale(o) / 2;
            const left = cardX(o + 1, geometry) - cardWidth * cardScale(o + 1) / 2;
            return (right + left) / 2;
        }
    }["GapTicks.useTransform[x]"]);
    const spacing = gap * GAP_TICK_SPAN / (GAP_TICKS - 1);
    const middle = (GAP_TICKS - 1) / 2;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
        "aria-hidden": "true",
        className: "absolute left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center",
        style: {
            x,
            top: `${CARD_CENTER * 100}%`,
            gap: spacing - 1
        },
        children: Array.from({
            length: GAP_TICKS
        }, (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("block w-px rounded-full", i === middle ? "bg-foreground/45" : "bg-foreground/25"),
                style: {
                    height: cardWidth * (i === middle ? TICK_TALL : TICK_SHORT)
                }
            }, i, false, {
                fileName: "[project]/src/components/motion/timeline.tsx",
                lineNumber: 380,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/components/motion/timeline.tsx",
        lineNumber: 374,
        columnNumber: 5
    }, this);
}
_s3(GapTicks, "n/VPDGCZ62aNh4dqqlLbNnI7ycM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$transform$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useTransform"]
    ];
});
_c3 = GapTicks;
function Timeline({ events, value, defaultValue, onValueChange, itemWidth = 340, height = 600, years = true, ruler = true, cables = true, formatDate, formatYear = defaultFormatYear, "aria-label": ariaLabel, labels, className }) {
    _s4();
    const reduce = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])() ?? false;
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMessages"])("timeline", timelineMessages, labels);
    const { locale } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocale"])();
    // Without a locale keep the English "Mar 4 ’24" so server and client match.
    const formatDateLabel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Timeline.useMemo[formatDateLabel]": ()=>{
            if (formatDate) return formatDate;
            if (!locale) return defaultFormatDate;
            const format = new Intl.DateTimeFormat(locale, {
                day: "numeric",
                month: "short",
                year: "2-digit",
                timeZone: "UTC"
            });
            return ({
                "Timeline.useMemo[formatDateLabel]": (date)=>format.format(date)
            })["Timeline.useMemo[formatDateLabel]"];
        }
    }["Timeline.useMemo[formatDateLabel]"], [
        formatDate,
        locale
    ]);
    const hintId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const count = events.length;
    const last = Math.max(0, count - 1);
    const [innerValue, setInnerValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(defaultValue ?? events[0]?.id);
    const activeId = value ?? innerValue;
    // Resolved during render: an unknown or removed id falls back to the first
    // event, so there is always exactly one tab stop.
    const found = events.findIndex((e)=>e.id === activeId);
    const activeIndex = found === -1 ? 0 : found;
    const stageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [width, setWidth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    // Layout effect with an immediate read, so the first paint already uses the
    // real width instead of the fallback.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "Timeline.useLayoutEffect": ()=>{
            const el = stageRef.current;
            if (!el) return;
            setWidth(el.clientWidth);
            const ro = new ResizeObserver({
                "Timeline.useLayoutEffect": ([entry])=>setWidth(entry.contentRect.width)
            }["Timeline.useLayoutEffect"]);
            ro.observe(el);
            return ({
                "Timeline.useLayoutEffect": ()=>ro.disconnect()
            })["Timeline.useLayoutEffect"];
        }
    }["Timeline.useLayoutEffect"], []);
    const stageWidth = width || 800;
    // About a third of the stage at most, so each neighbour shows in full or
    // nearly beside the focused card; phones give the card more of the width
    // and keep a sliver of each neighbour.
    const cardWidth = Math.min(itemWidth, stageWidth * (stageWidth < 640 ? 0.58 : 0.36));
    // One gap everywhere: between the focused card and its neighbours, and
    // between every pair of smaller cards further out.
    // Wide enough to hold the tick group between cards.
    const gap = clamp(cardWidth * 0.22, 40, 72);
    const geometry = {
        step: cardWidth * SIDE_SCALE + gap,
        cardWidth,
        near: cardWidth * (1 + SIDE_SCALE) / 2 + gap,
        halfWidth: stageWidth / 2
    };
    const { step } = geometry;
    // Track position in events (continuous); event i is centered at scroll = i.
    const scroll = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"])(activeIndex);
    const glideRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const buttonsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    // Latest values for stable callbacks, written after commit.
    const latest = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        events,
        activeIndex,
        onValueChange,
        step,
        last
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "Timeline.useLayoutEffect": ()=>{
            latest.current = {
                events,
                activeIndex,
                onValueChange,
                step,
                last
            };
        }
    }["Timeline.useLayoutEffect"]);
    const commit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Timeline.useCallback[commit]": (index)=>{
            const { events, activeIndex, onValueChange } = latest.current;
            const event = events[index];
            if (!event || index === activeIndex) return;
            latest.current.activeIndex = index;
            setInnerValue(event.id);
            onValueChange?.(event.id);
        }
    }["Timeline.useCallback[commit]"], []);
    // While a glide runs the target is already committed, so the track passing
    // over the events in between must not hand focus back to them.
    const glidingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    // Under a drag or wheel, focus follows the event nearest the center.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Timeline.useEffect": ()=>scroll.on("change", {
                "Timeline.useEffect": (v)=>{
                    if (glidingRef.current) return;
                    commit(clamp(Math.round(v), 0, latest.current.last));
                }
            }["Timeline.useEffect"])
    }["Timeline.useEffect"], [
        scroll,
        commit
    ]);
    const stopGlide = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Timeline.useCallback[stopGlide]": ()=>{
            glidingRef.current = false;
            glideRef.current?.stop();
            glideRef.current = null;
        }
    }["Timeline.useCallback[stopGlide]"], []);
    const glideTo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Timeline.useCallback[glideTo]": (to, velocity = scroll.getVelocity())=>{
            stopGlide();
            commit(to);
            if (reduce) {
                scroll.set(to);
                return;
            }
            glidingRef.current = true;
            glideRef.current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$animation$2f$animate$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["animate"])(scroll, to, {
                type: "spring",
                ...GLIDE_SPRING,
                velocity,
                restDelta: 0.001,
                onComplete: {
                    "Timeline.useCallback[glideTo]": ()=>{
                        glidingRef.current = false;
                        glideRef.current = null;
                    }
                }["Timeline.useCallback[glideTo]"]
            });
        }
    }["Timeline.useCallback[glideTo]"], [
        scroll,
        stopGlide,
        commit,
        reduce
    ]);
    const settle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Timeline.useCallback[settle]": (velocity)=>{
            const projected = scroll.get() + clamp(velocity * FLICK_MOMENTUM, -MAX_FLICK_EVENTS, MAX_FLICK_EVENTS);
            glideTo(clamp(Math.round(projected), 0, latest.current.last), velocity);
        }
    }["Timeline.useCallback[settle]"], [
        scroll,
        glideTo
    ]);
    // Follow a value changed from outside (controlled), or a list that shrank.
    const draggingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Timeline.useEffect": ()=>{
            if (draggingRef.current || glidingRef.current) return;
            if (clamp(Math.round(scroll.get()), 0, last) === activeIndex) return;
            glideTo(activeIndex);
        }
    }["Timeline.useEffect"], [
        activeIndex,
        last,
        scroll,
        glideTo
    ]);
    const select = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Timeline.useCallback[select]": (index, focus = false)=>{
            const target = clamp(index, 0, latest.current.last);
            glideTo(target);
            if (focus) buttonsRef.current[target]?.focus({
                preventScroll: true
            });
        }
    }["Timeline.useCallback[select]"], [
        glideTo
    ]);
    const onKeyDown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Timeline.useCallback[onKeyDown]": (e, index)=>{
            const next = e.key === "ArrowRight" ? index + 1 : e.key === "ArrowLeft" ? index - 1 : e.key === "Home" ? 0 : e.key === "End" ? latest.current.last : null;
            if (next === null) return;
            e.preventDefault();
            select(next, true);
        }
    }["Timeline.useCallback[onKeyDown]"], [
        select
    ]);
    const drag = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        id: -1,
        startX: 0,
        startScroll: 0,
        moved: false,
        lastX: 0,
        lastT: 0,
        prevX: 0,
        prevT: 0
    });
    const onPointerDown = (e)=>{
        if (e.button !== 0) return;
        stopGlide();
        const now = performance.now();
        drag.current = {
            id: e.pointerId,
            startX: e.clientX,
            startScroll: scroll.get(),
            moved: false,
            lastX: e.clientX,
            lastT: now,
            prevX: e.clientX,
            prevT: now
        };
        draggingRef.current = true;
    };
    const onPointerMove = (e)=>{
        const d = drag.current;
        if (!draggingRef.current || e.pointerId !== d.id) return;
        const dx = e.clientX - d.startX;
        if (!d.moved) {
            if (Math.abs(dx) < DRAG_THRESHOLD) return;
            // Capture only once it is a drag, so a plain press still clicks the
            // card under it; after a drag the click lands on the stage instead.
            d.moved = true;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$touch$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["capturePointer"])(e.currentTarget, e.pointerId);
        }
        const raw = d.startScroll - dx / step;
        scroll.set(raw < 0 ? raw * RUBBER_BAND : raw > last ? last + (raw - last) * RUBBER_BAND : raw);
        d.prevX = d.lastX;
        d.prevT = d.lastT;
        d.lastX = e.clientX;
        d.lastT = performance.now();
    };
    const onPointerUp = (e)=>{
        const d = drag.current;
        if (!draggingRef.current || e.pointerId !== d.id) return;
        draggingRef.current = false;
        if (!d.moved) return;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$touch$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["releasePointer"])(e.currentTarget, e.pointerId);
        const dt = d.lastT - d.prevT;
        const vpx = dt > 0 ? (d.lastX - d.prevX) / dt : 0; // px per ms
        settle(-vpx * 1000 / step); // events per second
    };
    // Horizontal wheel and trackpad swipes move the track; vertical wheel is
    // left to the page. Native listener: React's wheel handler is passive and
    // could not stop the browser's back-swipe.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Timeline.useEffect": ()=>{
            const el = stageRef.current;
            if (!el) return;
            let settleTimer;
            const onWheel = {
                "Timeline.useEffect.onWheel": (e)=>{
                    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
                    e.preventDefault();
                    stopGlide();
                    const { step, last } = latest.current;
                    scroll.set(clamp(scroll.get() + e.deltaX / step, -0.3, last + 0.3));
                    window.clearTimeout(settleTimer);
                    settleTimer = window.setTimeout({
                        "Timeline.useEffect.onWheel": ()=>glideTo(clamp(Math.round(scroll.get()), 0, latest.current.last), 0)
                    }["Timeline.useEffect.onWheel"], 140);
                }
            }["Timeline.useEffect.onWheel"];
            el.addEventListener("wheel", onWheel, {
                passive: false
            });
            return ({
                "Timeline.useEffect": ()=>{
                    el.removeEventListener("wheel", onWheel);
                    window.clearTimeout(settleTimer);
                }
            })["Timeline.useEffect"];
        }
    }["Timeline.useEffect"], [
        scroll,
        stopGlide,
        glideTo
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Timeline.useEffect": ()=>stopGlide
    }["Timeline.useEffect"], [
        stopGlide
    ]);
    const dates = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Timeline.useMemo[dates]": ()=>events.map({
                "Timeline.useMemo[dates]": (e)=>toDate(e.date)
            }["Timeline.useMemo[dates]"])
    }["Timeline.useMemo[dates]"], [
        events
    ]);
    // One numeral per year, centered on the boundary where that year begins.
    const yearMarks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Timeline.useMemo[yearMarks]": ()=>{
            const marks = [];
            let previous = null;
            dates.forEach({
                "Timeline.useMemo[yearMarks]": (date, i)=>{
                    const year = date.getUTCFullYear();
                    if (year === previous) return;
                    previous = year;
                    marks.push({
                        key: String(year),
                        label: formatYear(date),
                        position: i === 0 ? 0 : i - 0.5
                    });
                }
            }["Timeline.useMemo[yearMarks]"]);
            return marks;
        }
    }["Timeline.useMemo[yearMarks]"], [
        dates,
        formatYear
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: stageRef,
        "aria-label": ariaLabel ?? t("label"),
        "aria-describedby": hintId,
        onPointerDown: onPointerDown,
        onPointerMove: onPointerMove,
        onPointerUp: onPointerUp,
        onPointerCancel: onPointerUp,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(// clip-path rather than overflow: it also clips composited layers.
        // The whole stage fades at its edges together, so a card never turns
        // see-through over the cables behind it.
        "[mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]", "relative w-full cursor-grab touch-pan-y overscroll-x-contain [clip-path:inset(0)] active:cursor-grabbing", __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$touch$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TOUCH_GESTURE_CLASS"], className),
        style: {
            height
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                id: hintId,
                className: "sr-only",
                children: t("hint")
            }, void 0, false, {
                fileName: "[project]/src/components/motion/timeline.tsx",
                lineNumber: 709,
                columnNumber: 7
            }, this),
            years ? yearMarks.map((mark)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(YearMark, {
                    scroll: scroll,
                    position: mark.position,
                    step: step,
                    label: mark.label,
                    fontSize: height * 0.2
                }, mark.key, false, {
                    fileName: "[project]/src/components/motion/timeline.tsx",
                    lineNumber: 714,
                    columnNumber: 13
                }, this)) : null,
            cables ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                "aria-hidden": "true",
                className: "pointer-events-none absolute inset-0 size-full stroke-foreground/[0.14] [mask-image:linear-gradient(to_bottom,transparent,black_6%,black_94%,transparent)]",
                fill: "none",
                strokeWidth: 1,
                children: events.map((event, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Cables, {
                        scroll: scroll,
                        index: i,
                        geometry: geometry,
                        height: height
                    }, event.id, false, {
                        fileName: "[project]/src/components/motion/timeline.tsx",
                        lineNumber: 732,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/motion/timeline.tsx",
                lineNumber: 725,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": "true",
                className: "pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 text-foreground/80",
                style: {
                    backgroundImage: "linear-gradient(to bottom, transparent, currentColor 6%, currentColor 94%, transparent)"
                }
            }, void 0, false, {
                fileName: "[project]/src/components/motion/timeline.tsx",
                lineNumber: 744,
                columnNumber: 7
            }, this),
            ruler ? events.slice(0, -1).map((event, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GapTicks, {
                    scroll: scroll,
                    index: i,
                    geometry: geometry,
                    gap: gap
                }, event.id, false, {
                    fileName: "[project]/src/components/motion/timeline.tsx",
                    lineNumber: 754,
                    columnNumber: 13
                }, this)) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "absolute inset-0",
                children: events.map((event, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TimelineCard, {
                        scroll: scroll,
                        index: i,
                        geometry: geometry,
                        event: event,
                        dateLabel: formatDateLabel(dates[i]),
                        active: i === activeIndex,
                        onSelect: select,
                        onKeyDown: onKeyDown,
                        buttonRef: (node)=>{
                            buttonsRef.current[i] = node;
                        }
                    }, event.id, false, {
                        fileName: "[project]/src/components/motion/timeline.tsx",
                        lineNumber: 765,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/motion/timeline.tsx",
                lineNumber: 763,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/motion/timeline.tsx",
        lineNumber: 690,
        columnNumber: 5
    }, this);
}
_s4(Timeline, "EeJal6RNFvv0CfiRYsssWy1FUSs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMessages"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$i18n$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLocale"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$value$2f$use$2d$motion$2d$value$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMotionValue"]
    ];
});
_c4 = Timeline;
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "TimelineCard");
__turbopack_context__.k.register(_c1, "Cables");
__turbopack_context__.k.register(_c2, "YearMark");
__turbopack_context__.k.register(_c3, "GapTicks");
__turbopack_context__.k.register(_c4, "Timeline");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/sections/About.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "About",
    ()=>About
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$text$2d$reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/text-reveal.tsx [app-client] (ecmascript)");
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
function About() {
    _s();
    const [activeIndex, setActiveIndex] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"](0);
    const prefersReducedMotion = !!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const activeValue = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ABOUT_CONTENT"].values[activeIndex] ?? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ABOUT_CONTENT"].values[0];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "about",
        "aria-labelledby": "about-heading",
        className: "scroll-mt-20 bg-background py-20 sm:py-28",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                initial: prefersReducedMotion ? false : {
                    opacity: 0,
                    y: 16
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: true,
                    amount: 0.3
                },
                transition: {
                    duration: 0.5,
                    ease: [
                        0.22,
                        1,
                        0.36,
                        1
                    ]
                },
                className: "grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-6 lg:col-span-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ABOUT_CONTENT"].eyebrow
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/About.tsx",
                                        lineNumber: 34,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        id: "about-heading",
                                        className: "font-display text-3xl leading-[1.08] font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ABOUT_CONTENT"].title
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/About.tsx",
                                        lineNumber: 37,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/sections/About.tsx",
                                lineNumber: 33,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                "aria-label": "Glorvia Media",
                                className: "flex flex-wrap items-baseline gap-x-3 pt-2 font-logo text-5xl font-black tracking-tight text-foreground sm:text-6xl",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$text$2d$reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TextReveal"], {
                                        as: "span",
                                        text: "Glorvia",
                                        split: "char",
                                        stagger: 0.045,
                                        blur: 10,
                                        yOffset: "35%",
                                        whileInView: true,
                                        once: false,
                                        className: "inline-block"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/About.tsx",
                                        lineNumber: 51,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$text$2d$reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TextReveal"], {
                                        as: "span",
                                        text: "Media",
                                        split: "char",
                                        delay: 0.32,
                                        stagger: 0.045,
                                        blur: 10,
                                        yOffset: "35%",
                                        whileInView: true,
                                        once: false,
                                        className: "inline-block text-primary"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/About.tsx",
                                        lineNumber: 62,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/sections/About.tsx",
                                lineNumber: 47,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/sections/About.tsx",
                        lineNumber: 32,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-8 lg:col-span-7",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xl leading-relaxed text-foreground sm:text-2xl",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ABOUT_CONTENT"].lead
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/About.tsx",
                                        lineNumber: 90,
                                        columnNumber: 15
                                    }, this),
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ABOUT_CONTENT"].paragraphs[0] ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "max-w-2xl text-base leading-relaxed text-muted-foreground",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ABOUT_CONTENT"].paragraphs[0]
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/About.tsx",
                                        lineNumber: 94,
                                        columnNumber: 17
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/sections/About.tsx",
                                lineNumber: 89,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border-t border-border pt-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        role: "tablist",
                                        "aria-label": "Nos piliers",
                                        className: "flex flex-wrap gap-x-7 gap-y-2 border-b border-border/70",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ABOUT_CONTENT"].values.map((value, index)=>{
                                            const active = index === activeIndex;
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                                type: "button",
                                                role: "tab",
                                                variant: "ghost",
                                                "aria-selected": active,
                                                onClick: ()=>setActiveIndex(index),
                                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative h-auto rounded-none px-0 pt-0 pb-3 text-sm font-semibold hover:bg-transparent", active ? "text-foreground hover:text-foreground" : "text-muted-foreground hover:text-foreground"),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-mono text-xs text-primary",
                                                        children: [
                                                            "0",
                                                            index + 1
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/sections/About.tsx",
                                                        lineNumber: 123,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: value.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/sections/About.tsx",
                                                        lineNumber: 126,
                                                        columnNumber: 23
                                                    }, this),
                                                    active ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].span, {
                                                        layoutId: "about-pillar-underline",
                                                        transition: {
                                                            type: "spring",
                                                            stiffness: 380,
                                                            damping: 30
                                                        },
                                                        className: "absolute inset-x-0 bottom-0 h-0.5 bg-primary"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/sections/About.tsx",
                                                        lineNumber: 128,
                                                        columnNumber: 25
                                                    }, this) : null
                                                ]
                                            }, value.id, true, {
                                                fileName: "[project]/src/components/sections/About.tsx",
                                                lineNumber: 109,
                                                columnNumber: 21
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/About.tsx",
                                        lineNumber: 101,
                                        columnNumber: 15
                                    }, this),
                                    activeValue ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "pt-4",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                            mode: "wait",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].p, {
                                                initial: prefersReducedMotion ? false : {
                                                    opacity: 0,
                                                    y: 6
                                                },
                                                animate: {
                                                    opacity: 1,
                                                    y: 0
                                                },
                                                exit: prefersReducedMotion ? undefined : {
                                                    opacity: 0,
                                                    y: -4
                                                },
                                                transition: {
                                                    duration: 0.2
                                                },
                                                className: "max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base",
                                                children: activeValue.description
                                            }, activeValue.id, false, {
                                                fileName: "[project]/src/components/sections/About.tsx",
                                                lineNumber: 146,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/sections/About.tsx",
                                            lineNumber: 145,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/About.tsx",
                                        lineNumber: 144,
                                        columnNumber: 17
                                    }, this) : null
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/sections/About.tsx",
                                lineNumber: 100,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/sections/About.tsx",
                        lineNumber: 88,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/sections/About.tsx",
                lineNumber: 25,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/sections/About.tsx",
            lineNumber: 24,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/sections/About.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
_s(About, "iW8MA0NmY7wdCQlHx+p7S3gJCUg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c = About;
var _c;
__turbopack_context__.k.register(_c, "About");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/sections/BrandBanner.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BrandBanner",
    ()=>BrandBanner
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$LogoLoop$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/LogoLoop.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/site-content.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function toLogoItems(brands) {
    return brands.map((brand)=>brand.logoUrl ? {
            src: brand.logoUrl,
            alt: brand.name,
            width: 2000,
            height: 2000
        } : {
            node: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "font-display text-sm font-semibold text-muted-foreground",
                children: brand.name
            }, void 0, false, {
                fileName: "[project]/src/components/sections/BrandBanner.tsx",
                lineNumber: 22,
                columnNumber: 13
            }, this),
            ariaLabel: brand.name
        });
}
function renderBrandLogo(item) {
    if ("node" in item) {
        return item.node;
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
        src: item.src,
        alt: item.alt ?? "",
        width: item.width ?? 2000,
        height: item.height ?? 2000,
        sizes: "(max-width: 640px) 84px, 96px",
        draggable: false,
        className: "pointer-events-none block h-[var(--logoloop-logoHeight)] w-auto object-contain mix-blend-multiply"
    }, void 0, false, {
        fileName: "[project]/src/components/sections/BrandBanner.tsx",
        lineNumber: 37,
        columnNumber: 5
    }, this);
}
function BrandBanner() {
    _s();
    const prefersReducedMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const localLogos = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"]({
        "BrandBanner.useMemo[localLogos]": ()=>toLogoItems(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRANDS_BANNER_CONTENT"].items.filter({
                "BrandBanner.useMemo[localLogos]": (brand)=>brand.group === "international"
            }["BrandBanner.useMemo[localLogos]"]))
    }["BrandBanner.useMemo[localLogos]"], []);
    const internationalLogos = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"]({
        "BrandBanner.useMemo[internationalLogos]": ()=>toLogoItems(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRANDS_BANNER_CONTENT"].items.filter({
                "BrandBanner.useMemo[internationalLogos]": (brand)=>brand.group === "local"
            }["BrandBanner.useMemo[internationalLogos]"]))
    }["BrandBanner.useMemo[internationalLogos]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        "aria-labelledby": "brands-heading",
        className: "overflow-x-clip bg-background py-14 sm:py-20",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    initial: prefersReducedMotion ? false : {
                        opacity: 0,
                        y: 16
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: true,
                        amount: 0.4
                    },
                    transition: {
                        duration: 0.55,
                        ease: [
                            0.22,
                            1,
                            0.36,
                            1
                        ]
                    },
                    className: "border-b border-border pb-6 sm:pb-8",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-w-2xl space-y-2.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRANDS_BANNER_CONTENT"].eyebrow
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/BrandBanner.tsx",
                                lineNumber: 84,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: "brands-heading",
                                className: "font-display text-3xl leading-tight font-extrabold tracking-tight text-foreground sm:text-4xl",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRANDS_BANNER_CONTENT"].title
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/BrandBanner.tsx",
                                lineNumber: 87,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/sections/BrandBanner.tsx",
                        lineNumber: 83,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/BrandBanner.tsx",
                    lineNumber: 76,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/sections/BrandBanner.tsx",
                lineNumber: 75,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-10 space-y-8 sm:mt-12 sm:space-y-10",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$LogoLoop$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        logos: localLogos,
                        speed: 75,
                        direction: "left",
                        logoHeight: 88,
                        gap: 56,
                        hoverSpeed: 16,
                        focus: 0.18,
                        magnify: 0.35,
                        fadeOut: true,
                        fadeOutWidth: 0.1,
                        scrollBoost: 0.45,
                        draggable: true,
                        intro: true,
                        renderItem: renderBrandLogo,
                        ariaLabel: "Marques locales partenaires",
                        className: "py-3"
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/BrandBanner.tsx",
                        lineNumber: 98,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$LogoLoop$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        logos: internationalLogos,
                        speed: 65,
                        direction: "right",
                        logoHeight: 88,
                        gap: 64,
                        hoverSpeed: 16,
                        focus: 0.18,
                        magnify: 0.35,
                        fadeOut: true,
                        fadeOutWidth: 0.1,
                        scrollBoost: 0.45,
                        draggable: true,
                        intro: true,
                        renderItem: renderBrandLogo,
                        ariaLabel: "Marques internationales partenaires",
                        className: "py-3"
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/BrandBanner.tsx",
                        lineNumber: 117,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/sections/BrandBanner.tsx",
                lineNumber: 97,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/sections/BrandBanner.tsx",
        lineNumber: 71,
        columnNumber: 5
    }, this);
}
_s(BrandBanner, "P8FN6fjs7gIVY7RDghvRkWPGMcQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c = BrandBanner;
var _c;
__turbopack_context__.k.register(_c, "BrandBanner");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/sections/Contact.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Contact",
    ()=>Contact
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/motion/dist/es/react.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.mjs [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$at$2d$sign$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AtSign$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/at-sign.mjs [app-client] (ecmascript) <export default as AtSign>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mail.mjs [app-client] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/phone.mjs [app-client] (ecmascript) <export default as Phone>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/components/motion/combobox.tsx [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/combobox/context.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$content$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/combobox/content.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$list$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/combobox/list.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$trigger$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/combobox/trigger.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$send$2d$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/send-button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/label.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$textarea$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/textarea.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/site-content.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
const INITIAL_MESSAGE = {
    name: "",
    email: "",
    subject: "",
    message: ""
};
const GENERAL_SUBJECTS = [
    {
        id: "subject-360",
        label: "Accompagnement 360° & Stratégie",
        keywords: [
            "complet",
            "global",
            "devis",
            "stratégie",
            "360"
        ]
    },
    {
        id: "subject-partnership",
        label: "Partenariat & Collaboration",
        keywords: [
            "collab",
            "influence",
            "marque",
            "presse",
            "partenaire"
        ]
    },
    {
        id: "subject-other",
        label: "Autre demande",
        keywords: [
            "question",
            "information",
            "général",
            "autre"
        ]
    }
];
const CHANNEL_ICONS = {
    "channel-instagram": __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$at$2d$sign$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AtSign$3e$__["AtSign"],
    "channel-whatsapp": __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$phone$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Phone$3e$__["Phone"],
    "channel-email": __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"]
};
function Contact() {
    _s();
    const formRef = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"](null);
    const [form, setForm] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"](INITIAL_MESSAGE);
    const [sent, setSent] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"](false);
    const prefersReducedMotion = !!(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    const activeChannels = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTACT_CONTENT"].channels.filter((channel)=>!channel.isPlaceholder);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "Contact.useEffect": ()=>{
            if (!sent) return;
            const timer = setTimeout({
                "Contact.useEffect.timer": ()=>setSent(false)
            }["Contact.useEffect.timer"], 6000);
            return ({
                "Contact.useEffect": ()=>clearTimeout(timer)
            })["Contact.useEffect"];
        }
    }["Contact.useEffect"], [
        sent
    ]);
    const handleSendMessage = async ()=>{
        setSent(false);
        await new Promise((resolve)=>setTimeout(resolve, 900));
        setForm(INITIAL_MESSAGE);
        setSent(true);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "contact",
        "aria-labelledby": "contact-heading",
        className: "scroll-mt-20 bg-background py-20 sm:py-28",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-8 lg:col-span-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTACT_CONTENT"].eyebrow
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/Contact.tsx",
                                        lineNumber: 104,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        id: "contact-heading",
                                        className: "font-display text-3xl leading-[1.08] font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTACT_CONTENT"].title
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/Contact.tsx",
                                        lineNumber: 107,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "max-w-md pt-1 text-base leading-relaxed text-muted-foreground",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTACT_CONTENT"].description
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/Contact.tsx",
                                        lineNumber: 113,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/sections/Contact.tsx",
                                lineNumber: 103,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "max-w-sm divide-y divide-border/70 border-y border-border/70",
                                children: activeChannels.map((channel)=>{
                                    const Icon = CHANNEL_ICONS[channel.id] ?? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"];
                                    const isExternal = channel.href.startsWith("http");
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: channel.href,
                                        target: isExternal ? "_blank" : undefined,
                                        rel: isExternal ? "noopener noreferrer" : undefined,
                                        className: "group flex items-center justify-between gap-4 py-3.5 text-sm text-foreground transition-colors hover:text-primary",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "flex items-center gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                        className: "h-4 w-4 shrink-0 text-primary"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/sections/Contact.tsx",
                                                        lineNumber: 132,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-display font-bold",
                                                        children: channel.value
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/sections/Contact.tsx",
                                                        lineNumber: 133,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/sections/Contact.tsx",
                                                lineNumber: 131,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                                className: "h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/Contact.tsx",
                                                lineNumber: 137,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, channel.id, true, {
                                        fileName: "[project]/src/components/sections/Contact.tsx",
                                        lineNumber: 124,
                                        columnNumber: 19
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/Contact.tsx",
                                lineNumber: 118,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/sections/Contact.tsx",
                        lineNumber: 102,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-2xl border border-border bg-card p-6 sm:p-10 lg:col-span-7",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                            ref: formRef,
                            onSubmit: (e)=>e.preventDefault(),
                            className: "space-y-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                    initial: false,
                                    children: sent && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$motion$2f$dist$2f$es$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["motion"].div, {
                                        role: "status",
                                        "aria-live": "polite",
                                        initial: prefersReducedMotion ? false : {
                                            opacity: 0,
                                            y: -8
                                        },
                                        animate: {
                                            opacity: 1,
                                            y: 0
                                        },
                                        exit: prefersReducedMotion ? undefined : {
                                            opacity: 0,
                                            y: -6
                                        },
                                        transition: {
                                            duration: 0.2
                                        },
                                        className: "flex items-start justify-between gap-3 rounded-xl border border-primary/25 bg-primary/5 px-4 py-3.5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-start gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                        className: "mt-0.5 h-5 w-5 shrink-0 text-primary"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/sections/Contact.tsx",
                                                        lineNumber: 166,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-0.5",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "font-display text-sm font-bold text-foreground",
                                                                children: "Brief envoyé avec succès"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/sections/Contact.tsx",
                                                                lineNumber: 168,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs leading-relaxed text-muted-foreground",
                                                                children: "Merci pour votre message ! Nous revenons vers vous très rapidement."
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/sections/Contact.tsx",
                                                                lineNumber: 171,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/sections/Contact.tsx",
                                                        lineNumber: 167,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/sections/Contact.tsx",
                                                lineNumber: 165,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setSent(false),
                                                "aria-label": "Fermer la notification",
                                                className: "rounded-md p-1 text-muted-foreground transition-colors hover:bg-background hover:text-foreground",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                    className: "h-4 w-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/sections/Contact.tsx",
                                                    lineNumber: 182,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/Contact.tsx",
                                                lineNumber: 176,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/sections/Contact.tsx",
                                        lineNumber: 152,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/sections/Contact.tsx",
                                    lineNumber: 150,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid gap-5 sm:grid-cols-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                                                    htmlFor: "contact-name",
                                                    className: "font-display text-xs font-semibold tracking-wider text-muted-foreground uppercase",
                                                    children: "Nom ou marque *"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/sections/Contact.tsx",
                                                    lineNumber: 190,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                                                    id: "contact-name",
                                                    type: "text",
                                                    required: true,
                                                    placeholder: "Ex. Sarah Benali ou @marque",
                                                    value: form.name,
                                                    onChange: (e)=>setForm((prev)=>({
                                                                ...prev,
                                                                name: e.target.value
                                                            })),
                                                    className: "h-11 bg-background font-sans text-base"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/sections/Contact.tsx",
                                                    lineNumber: 196,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/sections/Contact.tsx",
                                            lineNumber: 189,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                                                    htmlFor: "contact-email",
                                                    className: "font-display text-xs font-semibold tracking-wider text-muted-foreground uppercase",
                                                    children: "Email *"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/sections/Contact.tsx",
                                                    lineNumber: 210,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                                                    id: "contact-email",
                                                    type: "email",
                                                    required: true,
                                                    placeholder: "vous@marque.com",
                                                    value: form.email,
                                                    onChange: (e)=>setForm((prev)=>({
                                                                ...prev,
                                                                email: e.target.value
                                                            })),
                                                    className: "h-11 bg-background font-sans text-base"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/sections/Contact.tsx",
                                                    lineNumber: 216,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/sections/Contact.tsx",
                                            lineNumber: 209,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/sections/Contact.tsx",
                                    lineNumber: 188,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                                            className: "font-display text-xs font-semibold tracking-wider text-muted-foreground uppercase",
                                            children: "Service ou sujet"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/sections/Contact.tsx",
                                            lineNumber: 234,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$context$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Combobox"], {
                                            value: form.subject,
                                            onValueChange: (value)=>setForm((prev)=>({
                                                        ...prev,
                                                        subject: value
                                                    })),
                                            labels: {
                                                inputLabel: "Service ou sujet",
                                                inputPlaceholder: "Rechercher un service ou sujet...",
                                                listLabel: "Services et sujets",
                                                empty: "Aucun service trouvé."
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$trigger$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ComboboxTrigger"], {
                                                    className: "h-11 w-full rounded-md border-border bg-background px-3.5 text-base font-sans hover:border-foreground/30 focus-within:ring-2 focus-within:ring-ring/50",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$trigger$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ComboboxInput"], {
                                                        "aria-label": "Service ou sujet",
                                                        placeholder: "Sélectionner un service ou un sujet...",
                                                        className: "text-base placeholder:text-muted-foreground"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/sections/Contact.tsx",
                                                        lineNumber: 250,
                                                        columnNumber: 25
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/sections/Contact.tsx",
                                                    lineNumber: 249,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$content$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ComboboxContent"], {
                                                    className: "rounded-xl border-border bg-card shadow-lg",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$list$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ComboboxList"], {
                                                        ariaLabel: "Services et sujets",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$list$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ComboboxEmpty"], {
                                                                children: "Aucun service trouvé."
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/sections/Contact.tsx",
                                                                lineNumber: 258,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$list$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ComboboxGroup"], {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$list$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ComboboxLabel"], {
                                                                        children: "Nos Services"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/sections/Contact.tsx",
                                                                        lineNumber: 260,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SERVICES_CONTENT"].items.map((service)=>{
                                                                        const fullLabel = `${service.title} — ${service.category}`;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$list$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ComboboxItem"], {
                                                                            value: fullLabel,
                                                                            textValue: fullLabel,
                                                                            keywords: [
                                                                                service.title,
                                                                                service.category,
                                                                                service.description
                                                                            ],
                                                                            className: "rounded-lg py-2",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "flex min-w-0 flex-1 items-baseline justify-between gap-2",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "truncate font-medium text-foreground",
                                                                                        children: service.title
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/sections/Contact.tsx",
                                                                                        lineNumber: 276,
                                                                                        columnNumber: 37
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "shrink-0 font-mono text-[11px] text-muted-foreground",
                                                                                        children: service.category
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/src/components/sections/Contact.tsx",
                                                                                        lineNumber: 279,
                                                                                        columnNumber: 37
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/src/components/sections/Contact.tsx",
                                                                                lineNumber: 275,
                                                                                columnNumber: 35
                                                                            }, this)
                                                                        }, service.id, false, {
                                                                            fileName: "[project]/src/components/sections/Contact.tsx",
                                                                            lineNumber: 264,
                                                                            columnNumber: 33
                                                                        }, this);
                                                                    })
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/sections/Contact.tsx",
                                                                lineNumber: 259,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$list$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ComboboxSeparator"], {}, void 0, false, {
                                                                fileName: "[project]/src/components/sections/Contact.tsx",
                                                                lineNumber: 287,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$list$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ComboboxGroup"], {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$list$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ComboboxLabel"], {
                                                                        children: "Autres sujets"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/sections/Contact.tsx",
                                                                        lineNumber: 289,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    GENERAL_SUBJECTS.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$combobox$2f$list$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ComboboxItem"], {
                                                                            value: item.label,
                                                                            textValue: item.label,
                                                                            keywords: [
                                                                                ...item.keywords
                                                                            ],
                                                                            className: "rounded-lg py-2",
                                                                            children: item.label
                                                                        }, item.id, false, {
                                                                            fileName: "[project]/src/components/sections/Contact.tsx",
                                                                            lineNumber: 291,
                                                                            columnNumber: 31
                                                                        }, this))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/sections/Contact.tsx",
                                                                lineNumber: 288,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/sections/Contact.tsx",
                                                        lineNumber: 257,
                                                        columnNumber: 25
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/sections/Contact.tsx",
                                                    lineNumber: 256,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/sections/Contact.tsx",
                                            lineNumber: 237,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/sections/Contact.tsx",
                                    lineNumber: 233,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$label$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Label"], {
                                            htmlFor: "contact-message",
                                            className: "font-display text-xs font-semibold tracking-wider text-muted-foreground uppercase",
                                            children: "Votre projet *"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/sections/Contact.tsx",
                                            lineNumber: 308,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$textarea$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Textarea"], {
                                            id: "contact-message",
                                            required: true,
                                            placeholder: "Décrivez brièvement vos objectifs, formats souhaités ou délais...",
                                            value: form.message,
                                            onChange: (e)=>setForm((prev)=>({
                                                        ...prev,
                                                        message: e.target.value
                                                    })),
                                            className: "min-h-[130px] resize-none bg-background font-sans text-base"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/sections/Contact.tsx",
                                            lineNumber: 314,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/sections/Contact.tsx",
                                    lineNumber: 307,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap items-center justify-between gap-4 pt-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-mono text-xs text-muted-foreground",
                                            children: "Réponse rapide · Sans engagement"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/sections/Contact.tsx",
                                            lineNumber: 330,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$send$2d$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SendButton"], {
                                            labels: {
                                                send: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTACT_CONTENT"].submitLabel,
                                                sending: "Envoi...",
                                                sent: "Envoyé"
                                            },
                                            onClick: (event)=>{
                                                if (!formRef.current?.reportValidity()) {
                                                    event.preventDefault();
                                                }
                                            },
                                            onSend: handleSendMessage,
                                            className: "h-11 px-5 font-display text-sm font-semibold"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/sections/Contact.tsx",
                                            lineNumber: 334,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/sections/Contact.tsx",
                                    lineNumber: 329,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/sections/Contact.tsx",
                            lineNumber: 145,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/Contact.tsx",
                        lineNumber: 144,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/sections/Contact.tsx",
                lineNumber: 101,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/sections/Contact.tsx",
            lineNumber: 100,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/sections/Contact.tsx",
        lineNumber: 95,
        columnNumber: 5
    }, this);
}
_s(Contact, "Id3YVCsP9K4upPguPaekCQWXWkk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c = Contact;
var _c;
__turbopack_context__.k.register(_c, "Contact");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/sections/CtaSection.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CtaSection",
    ()=>CtaSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$at$2d$sign$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AtSign$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/at-sign.mjs [app-client] (ecmascript) <export default as AtSign>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$expanding$2d$arrow$2d$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/expanding-arrow-button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$magnetic$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/magnetic.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$text$2d$reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/text-reveal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/site-content.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
;
;
;
function CtaSection() {
    const scrollToContact = ()=>{
        document.getElementById("contact")?.scrollIntoView({
            behavior: "smooth"
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        "aria-labelledby": "cta-heading",
        className: "bg-background py-20 sm:py-28",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto max-w-3xl space-y-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "font-display text-xs font-semibold tracking-[0.18em] text-primary uppercase",
                        children: "Prochaine étape"
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/CtaSection.tsx",
                        lineNumber: 23,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "cta-heading",
                        className: "font-display text-3xl leading-[1.06] font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$text$2d$reveal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TextReveal"], {
                            as: "span",
                            text: [
                                "Transformons votre image",
                                "en contenu qui marque."
                            ],
                            stagger: 0.07,
                            blur: 10,
                            yOffset: "35%",
                            whileInView: true
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/CtaSection.tsx",
                            lineNumber: 31,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/CtaSection.tsx",
                        lineNumber: 27,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mx-auto max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg",
                        children: "De la stratégie éditoriale au tournage, créons des prises de parole pensées pour retenir l’attention et convertir."
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/CtaSection.tsx",
                        lineNumber: 41,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center justify-center gap-4 pt-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$expanding$2d$arrow$2d$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ExpandingArrowButton"], {
                                onClick: scrollToContact,
                                className: "cursor-pointer font-display",
                                children: "Démarrer un projet"
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/CtaSection.tsx",
                                lineNumber: 47,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$magnetic$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Magnetic"], {
                                strength: 0.28,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                    asChild: true,
                                    variant: "outline",
                                    size: "lg",
                                    className: "h-16 rounded-full px-7 text-base",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CONTACT_CONTENT"].instagramUrl,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$at$2d$sign$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AtSign$3e$__["AtSign"], {
                                                className: "h-4 w-4 text-primary"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CtaSection.tsx",
                                                lineNumber: 66,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "@glorviamedia"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/sections/CtaSection.tsx",
                                                lineNumber: 67,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/sections/CtaSection.tsx",
                                        lineNumber: 61,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/sections/CtaSection.tsx",
                                    lineNumber: 55,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/CtaSection.tsx",
                                lineNumber: 54,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/sections/CtaSection.tsx",
                        lineNumber: 46,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/sections/CtaSection.tsx",
                lineNumber: 22,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/sections/CtaSection.tsx",
            lineNumber: 21,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/sections/CtaSection.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
_c = CtaSection;
var _c;
__turbopack_context__.k.register(_c, "CtaSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/sections/Process.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Process",
    ()=>Process
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$timeline$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/timeline.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/site-content.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const STEP_DATES = [
    "2001-01-01",
    "2002-01-01",
    "2003-01-01",
    "2004-01-01"
];
function StepVisualMotif({ index }) {
    if (index === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-1.5",
            "aria-hidden": "true",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "h-1.5 w-8 rounded-full bg-primary"
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/Process.tsx",
                    lineNumber: 23,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "h-1.5 w-5 rounded-full bg-foreground/20"
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/Process.tsx",
                    lineNumber: 24,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "h-1.5 w-3 rounded-full bg-foreground/10"
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/Process.tsx",
                    lineNumber: 25,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/sections/Process.tsx",
            lineNumber: 22,
            columnNumber: 7
        }, this);
    }
    if (index === 1) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-end gap-1.5",
            "aria-hidden": "true",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "h-5 w-3.5 rounded-xs border border-primary/60 bg-primary/10"
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/Process.tsx",
                    lineNumber: 32,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "h-4 w-6 rounded-xs border border-border bg-secondary"
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/Process.tsx",
                    lineNumber: 33,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/sections/Process.tsx",
            lineNumber: 31,
            columnNumber: 7
        }, this);
    }
    if (index === 2) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2 font-mono text-[10px] tracking-widest text-primary uppercase",
            "aria-hidden": "true",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "h-2 w-2 rounded-full bg-primary"
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/Process.tsx",
                    lineNumber: 40,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "REC · 9:16 / 16:9"
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/Process.tsx",
                    lineNumber: 41,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/sections/Process.tsx",
            lineNumber: 39,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 64 20",
        className: "h-5 w-16 text-primary",
        fill: "none",
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M2 17 L18 13 L34 15 L48 7 L62 3",
            stroke: "currentColor",
            strokeWidth: "1.75",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        }, void 0, false, {
            fileName: "[project]/src/components/sections/Process.tsx",
            lineNumber: 52,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/sections/Process.tsx",
        lineNumber: 46,
        columnNumber: 5
    }, this);
}
_c = StepVisualMotif;
function StepMediaCard({ step, index }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex size-full flex-col justify-between bg-muted/35 p-5 sm:p-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StepVisualMotif, {
                        index: index
                    }, void 0, false, {
                        fileName: "[project]/src/components/sections/Process.tsx",
                        lineNumber: 73,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-mono text-[11px] font-semibold tracking-[0.14em] text-muted-foreground",
                        children: [
                            step.stepNumber,
                            " / 04"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/sections/Process.tsx",
                        lineNumber: 74,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/sections/Process.tsx",
                lineNumber: 72,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-xs leading-relaxed text-foreground/85 sm:text-sm",
                children: step.description
            }, void 0, false, {
                fileName: "[project]/src/components/sections/Process.tsx",
                lineNumber: 79,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/sections/Process.tsx",
        lineNumber: 71,
        columnNumber: 5
    }, this);
}
_c1 = StepMediaCard;
function Process() {
    _s();
    const events = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"]({
        "Process.useMemo[events]": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PROCESS_CONTENT"].steps.map({
                "Process.useMemo[events]": (step, index)=>({
                        id: step.id,
                        date: STEP_DATES[index] ?? `200${index + 1}-01-01`,
                        title: step.title,
                        media: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StepMediaCard, {
                            step: step,
                            index: index
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/Process.tsx",
                            lineNumber: 93,
                            columnNumber: 16
                        }, this),
                        meta: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "inline-flex items-center gap-2 text-xs font-medium text-foreground/80",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-hidden": "true",
                                    className: "h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/sections/Process.tsx",
                                    lineNumber: 96,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "truncate",
                                    children: step.deliverable
                                }, void 0, false, {
                                    fileName: "[project]/src/components/sections/Process.tsx",
                                    lineNumber: 100,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/sections/Process.tsx",
                            lineNumber: 95,
                            columnNumber: 11
                        }, this)
                    })
            }["Process.useMemo[events]"])
    }["Process.useMemo[events]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "process",
        "aria-labelledby": "process-heading",
        className: "scroll-mt-20 overflow-x-clip bg-background py-20 sm:py-28",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col justify-between gap-6 pb-8 lg:flex-row lg:items-end",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-2xl space-y-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PROCESS_CONTENT"].eyebrow
                                }, void 0, false, {
                                    fileName: "[project]/src/components/sections/Process.tsx",
                                    lineNumber: 116,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    id: "process-heading",
                                    className: "font-display text-3xl leading-tight font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem]",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PROCESS_CONTENT"].title
                                }, void 0, false, {
                                    fileName: "[project]/src/components/sections/Process.tsx",
                                    lineNumber: 119,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/sections/Process.tsx",
                            lineNumber: 115,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col items-start gap-4 lg:items-end",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-right",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PROCESS_CONTENT"].description
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/Process.tsx",
                                lineNumber: 128,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/Process.tsx",
                            lineNumber: 127,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/sections/Process.tsx",
                    lineNumber: 114,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/sections/Process.tsx",
                lineNumber: 113,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto max-w-7xl px-2 sm:px-6 lg:px-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$timeline$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Timeline"], {
                    events: events,
                    defaultValue: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PROCESS_CONTENT"].steps[0]?.id,
                    itemWidth: 380,
                    height: 540,
                    formatYear: (date)=>`0${Number(String(date.getUTCFullYear()).slice(-1))}`,
                    formatDate: (date)=>`Étape 0${Number(String(date.getUTCFullYear()).slice(-1))}`,
                    "aria-label": __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PROCESS_CONTENT"].eyebrow,
                    labels: {
                        label: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PROCESS_CONTENT"].eyebrow,
                        hint: "Utilisez les flèches gauche et droite ou glissez pour naviguer entre les étapes."
                    }
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/Process.tsx",
                    lineNumber: 136,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/sections/Process.tsx",
                lineNumber: 135,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/sections/Process.tsx",
        lineNumber: 108,
        columnNumber: 5
    }, this);
}
_s(Process, "qANX5VloclZP7oLFMn5hpvX1u5Q=");
_c2 = Process;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "StepVisualMotif");
__turbopack_context__.k.register(_c1, "StepMediaCard");
__turbopack_context__.k.register(_c2, "Process");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/sections/Services.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Services",
    ()=>Services
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/camera.mjs [app-client] (ecmascript) <export default as Camera>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/globe.mjs [app-client] (ecmascript) <export default as Globe>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$share$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Share2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/share-2.mjs [app-client] (ecmascript) <export default as Share2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.mjs [app-client] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/trending-up.mjs [app-client] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/video.mjs [app-client] (ecmascript) <export default as Video>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ScrollStack$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ScrollStack.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/site-content.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
const SERVICE_ICONS = {
    Video: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__["Video"],
    Share2: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$share$2d$2$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Share2$3e$__["Share2"],
    Sparkles: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"],
    Camera: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__["Camera"],
    Globe: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__["Globe"],
    TrendingUp: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"]
};
function Services() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "services",
        "aria-labelledby": "services-heading",
        className: "scroll-mt-20 bg-background py-20 sm:py-28",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-2xl space-y-3 pb-10 sm:pb-12",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SERVICES_CONTENT"].eyebrow
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/Services.tsx",
                            lineNumber: 35,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            id: "services-heading",
                            className: "font-display text-3xl leading-tight font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem]",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SERVICES_CONTENT"].title
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/Services.tsx",
                            lineNumber: 38,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/sections/Services.tsx",
                    lineNumber: 34,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/sections/Services.tsx",
                lineNumber: 33,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto max-w-7xl",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ScrollStack$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    useWindowScroll: true,
                    smoothScroll: false,
                    stackPosition: 104,
                    itemDistance: 48,
                    itemStackDistance: 18,
                    itemScale: 0.03,
                    baseScale: 0.86,
                    dimAmount: 0.08,
                    holdDistance: 64,
                    className: "[&>div]:px-4 sm:[&>div]:px-6 lg:[&>div]:px-8",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SERVICES_CONTENT"].items.map((service)=>{
                        const Icon = SERVICE_ICONS[service.iconName];
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ScrollStack$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ScrollStackItem"], {
                            style: {
                                boxShadow: "none"
                            },
                            itemClassName: "h-auto! min-h-[320px] sm:min-h-[380px] rounded-2xl! border border-border bg-card! text-foreground! p-8 sm:p-12 lg:p-14 flex flex-col justify-between gap-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-mono text-xs font-semibold tracking-[0.14em] text-primary uppercase",
                                            children: [
                                                service.number,
                                                " · ",
                                                service.category
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/sections/Services.tsx",
                                            lineNumber: 70,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                            className: "h-5 w-5 shrink-0 text-muted-foreground"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/sections/Services.tsx",
                                            lineNumber: 73,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/sections/Services.tsx",
                                    lineNumber: 69,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-3.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl",
                                            children: service.title
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/sections/Services.tsx",
                                            lineNumber: 77,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg",
                                            children: service.description
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/sections/Services.tsx",
                                            lineNumber: 80,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/sections/Services.tsx",
                                    lineNumber: 76,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-6 text-sm font-medium text-foreground/85",
                                    children: service.deliverables.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "flex items-center gap-2.5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    "aria-hidden": "true",
                                                    className: "h-1.5 w-1.5 rounded-full bg-primary"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/sections/Services.tsx",
                                                    lineNumber: 88,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: item
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/sections/Services.tsx",
                                                    lineNumber: 92,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, item, true, {
                                            fileName: "[project]/src/components/sections/Services.tsx",
                                            lineNumber: 87,
                                            columnNumber: 21
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/sections/Services.tsx",
                                    lineNumber: 85,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, service.id, true, {
                            fileName: "[project]/src/components/sections/Services.tsx",
                            lineNumber: 64,
                            columnNumber: 15
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/Services.tsx",
                    lineNumber: 48,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/sections/Services.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/sections/Services.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, this);
}
_c = Services;
var _c;
__turbopack_context__.k.register(_c, "Services");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/sections/Stats.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Stats",
    ()=>Stats
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/utils/reduced-motion/use-reduced-motion.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$move$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MoveRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/move-right.mjs [app-client] (ecmascript) <export default as MoveRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$number$2d$ticker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/motion/number-ticker.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/site-content.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
function parseStatValue(raw) {
    const match = raw.trim().match(/^(\d+(?:[.,]\d+)?)(.*)$/);
    if (!match) {
        return {
            numeric: null,
            decimals: 0,
            suffix: raw
        };
    }
    const normalized = match[1].replace(",", ".");
    const decimalPart = normalized.split(".")[1];
    return {
        numeric: Number.parseFloat(normalized),
        decimals: decimalPart ? decimalPart.length : 0,
        suffix: match[2]
    };
}
function StatNumber({ value }) {
    _s();
    const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"]({
        "StatNumber.useMemo[parsed]": ()=>parseStatValue(value)
    }["StatNumber.useMemo[parsed]"], [
        value
    ]);
    if (parsed.numeric === null) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            children: value
        }, void 0, false, {
            fileName: "[project]/src/components/sections/Stats.tsx",
            lineNumber: 36,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "inline-flex items-baseline tabular-nums",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$motion$2f$number$2d$ticker$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NumberTicker"], {
                value: parsed.numeric,
                decimals: parsed.decimals,
                blur: true
            }, void 0, false, {
                fileName: "[project]/src/components/sections/Stats.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            parsed.suffix ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-primary",
                children: parsed.suffix
            }, void 0, false, {
                fileName: "[project]/src/components/sections/Stats.tsx",
                lineNumber: 47,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/sections/Stats.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
_s(StatNumber, "Lrxp5JSR4Ml2hkh0+ImT+ML6qGo=");
_c = StatNumber;
function Stats() {
    _s1();
    const prefersReducedMotion = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "stats",
        "aria-labelledby": "stats-heading",
        className: "bg-background py-16 sm:py-24",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "border-b border-border pb-8 sm:pb-10",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-w-2xl space-y-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-display text-xs font-semibold tracking-[0.16em] text-primary uppercase",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STATS_CONTENT"].eyebrow
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/Stats.tsx",
                                lineNumber: 65,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: "stats-heading",
                                className: "font-display text-3xl leading-tight font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem]",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STATS_CONTENT"].title
                            }, void 0, false, {
                                fileName: "[project]/src/components/sections/Stats.tsx",
                                lineNumber: 68,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/sections/Stats.tsx",
                        lineNumber: 64,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/Stats.tsx",
                    lineNumber: 63,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 divide-y divide-border border-b border-border sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x",
                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STATS_CONTENT"].items.map((stat, index)=>{
                        const isBottomSm = index >= 2;
                        const isRightSm = index % 2 === 1;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: prefersReducedMotion ? false : {
                                opacity: 0,
                                y: 14
                            },
                            whileInView: {
                                opacity: 1,
                                y: 0
                            },
                            viewport: {
                                once: true,
                                amount: 0.3
                            },
                            transition: {
                                duration: 0.45,
                                delay: index * 0.06,
                                ease: [
                                    0.16,
                                    1,
                                    0.3,
                                    1
                                ]
                            },
                            className: [
                                "group relative flex flex-col justify-between py-7 transition-colors duration-200 sm:px-6 lg:px-7 lg:first:pl-0 lg:last:pr-0",
                                isBottomSm ? "sm:border-t sm:border-border lg:border-t-0" : "",
                                isRightSm ? "sm:border-l sm:border-border lg:border-l-0" : ""
                            ].filter(Boolean).join(" "),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-display text-3xl leading-none font-extrabold tracking-tight text-foreground transition-transform duration-300 group-hover:translate-x-1 sm:text-4xl lg:text-[2.75rem]",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StatNumber, {
                                        value: stat.value
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/sections/Stats.tsx",
                                        lineNumber: 102,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/sections/Stats.tsx",
                                    lineNumber: 101,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-4 space-y-1.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "font-display text-base font-bold tracking-tight text-foreground transition-colors duration-200 group-hover:text-primary",
                                            children: stat.label
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/sections/Stats.tsx",
                                            lineNumber: 106,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-xs leading-relaxed text-muted-foreground sm:text-sm",
                                            children: stat.helperText
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/sections/Stats.tsx",
                                            lineNumber: 109,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/sections/Stats.tsx",
                                    lineNumber: 105,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    "aria-hidden": "true",
                                    className: "pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover:scale-x-100"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/sections/Stats.tsx",
                                    lineNumber: 114,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, stat.id, true, {
                            fileName: "[project]/src/components/sections/Stats.tsx",
                            lineNumber: 83,
                            columnNumber: 15
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/src/components/sections/Stats.tsx",
                    lineNumber: 77,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STATS_CONTENT"].ctaAction.href,
                    className: "group relative mt-10 flex flex-col justify-between gap-6 overflow-hidden rounded-2xl bg-primary px-6 py-8 text-primary-foreground transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:mt-14 sm:flex-row sm:items-center sm:px-10 sm:py-10",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            "aria-hidden": "true",
                            className: "pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-foreground transition-transform duration-300 ease-out group-hover:scale-y-100 motion-reduce:transition-none"
                        }, void 0, false, {
                            fileName: "[project]/src/components/sections/Stats.tsx",
                            lineNumber: 127,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative z-10 space-y-1.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs font-medium tracking-[0.14em] text-primary-foreground/80 uppercase",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STATS_CONTENT"].ctaDescription
                                }, void 0, false, {
                                    fileName: "[project]/src/components/sections/Stats.tsx",
                                    lineNumber: 133,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "font-display text-2xl font-extrabold tracking-tight text-primary-foreground sm:text-3xl",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STATS_CONTENT"].ctaTitle
                                }, void 0, false, {
                                    fileName: "[project]/src/components/sections/Stats.tsx",
                                    lineNumber: 136,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/sections/Stats.tsx",
                            lineNumber: 132,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "relative z-10 inline-flex shrink-0 items-center gap-3 font-display text-base font-bold tracking-tight text-primary-foreground sm:text-lg",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$site$2d$content$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STATS_CONTENT"].ctaAction.label
                                }, void 0, false, {
                                    fileName: "[project]/src/components/sections/Stats.tsx",
                                    lineNumber: 142,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$move$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MoveRight$3e$__["MoveRight"], {
                                    className: "h-5 w-5 text-primary-foreground transition-transform duration-300 group-hover:translate-x-1.5"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/sections/Stats.tsx",
                                    lineNumber: 143,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/sections/Stats.tsx",
                            lineNumber: 141,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/sections/Stats.tsx",
                    lineNumber: 123,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/sections/Stats.tsx",
            lineNumber: 62,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/sections/Stats.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, this);
}
_s1(Stats, "VVlbsF4XHDtJtLWyDw/S3b1ysqw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$utils$2f$reduced$2d$motion$2f$use$2d$reduced$2d$motion$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useReducedMotion"]
    ];
});
_c1 = Stats;
var _c, _c1;
__turbopack_context__.k.register(_c, "StatNumber");
__turbopack_context__.k.register(_c1, "Stats");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/input.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Input",
    ()=>Input
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
;
;
const Input = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = ({ className, type, ...props }, ref)=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
        type: type,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex h-11 w-full rounded-lg border border-input bg-card px-3.5 py-2 text-sm text-foreground shadow-xs transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50", className),
        ref: ref,
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/input.tsx",
        lineNumber: 8,
        columnNumber: 7
    }, ("TURBOPACK compile-time value", void 0));
});
_c1 = Input;
Input.displayName = "Input";
;
var _c, _c1;
__turbopack_context__.k.register(_c, "Input$React.forwardRef");
__turbopack_context__.k.register(_c1, "Input");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/label.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Label",
    ()=>Label
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$label$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-label/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
;
const labelVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cva"])("text-sm font-medium leading-none text-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70");
const Label = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = ({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$label$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])(labelVariants(), className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/label.tsx",
        lineNumber: 18,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
_c1 = Label;
Label.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$label$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Root"].displayName;
;
var _c, _c1;
__turbopack_context__.k.register(_c, "Label$React.forwardRef");
__turbopack_context__.k.register(_c1, "Label");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/textarea.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Textarea",
    ()=>Textarea
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
;
;
const Textarea = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = ({ className, ...props }, ref)=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex min-h-[112px] w-full rounded-lg border border-input bg-card px-3.5 py-2.5 text-sm text-foreground shadow-xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50", className),
        ref: ref,
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/textarea.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
});
_c1 = Textarea;
Textarea.displayName = "Textarea";
;
var _c, _c1;
__turbopack_context__.k.register(_c, "Textarea$React.forwardRef");
__turbopack_context__.k.register(_c1, "Textarea");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/audio-context.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "audioOutput",
    ()=>audioOutput,
    "getAudioContext",
    ()=>getAudioContext,
    "playerGain",
    ()=>playerGain,
    "registerSoundSettings",
    ()=>registerSoundSettings,
    "retainAudioContext",
    ()=>retainAudioContext
]);
let context = null;
let master = null;
let users = 0;
// Mounted providers in mount order. Module state, so `sound.play()` called
// outside React obeys them too. The deepest provider wins; among equals, the
// one mounted last. Effects run child first, so this can't be "whoever ran
// last".
const providers = new Set();
let allowed = true;
let volume = 1;
function applySettings() {
    let chosen;
    for (const entry of providers){
        if (!chosen || entry.depth >= chosen.depth) chosen = entry;
    }
    allowed = chosen?.enabled ?? true;
    volume = Math.min(1, Math.max(0, chosen?.volume ?? 1));
    if (master) master.gain.value = volume;
}
function registerSoundSettings(entry) {
    providers.add(entry);
    applySettings();
    return {
        update: applySettings,
        release () {
            providers.delete(entry);
            applySettings();
        }
    };
}
function retainAudioContext() {
    users++;
    let released = false;
    return ()=>{
        if (released) return;
        released = true;
        users--;
        if (users === 0 && context) {
            void context.close();
            context = null;
            master = null;
        }
    };
}
function getAudioContext() {
    if (!allowed || volume <= 0) return null;
    if (!context) {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        const Ctor = window.AudioContext ?? window.webkitAudioContext;
        if (!Ctor) return null;
        context = new Ctor();
    }
    // Browsers may refuse outside a user gesture. Players call this from
    // pointer and key handlers first, so a later call finds it running.
    if (context.state === "suspended") void context.resume().catch(()=>undefined);
    return context;
}
function audioOutput(ctx) {
    if (master?.context !== ctx) {
        master = ctx.createGain();
        master.gain.value = volume;
        master.connect(ctx.destination);
    }
    return master;
}
const gains = new WeakMap();
function playerGain(ctx, key, level) {
    let byKey = gains.get(ctx);
    if (!byKey) {
        byKey = new Map();
        gains.set(ctx, byKey);
    }
    let gain = byKey.get(key);
    if (!gain) {
        gain = ctx.createGain();
        gain.gain.value = level;
        gain.connect(audioOutput(ctx));
        byKey.set(key, gain);
    }
    return gain;
}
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
"[project]/src/lib/hooks/use-dismiss.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useDismiss",
    ()=>useDismiss
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$layers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/layers.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
// preventDefault on pointerdown does not suppress the click that follows, so
// consuming a gesture means swallowing that click itself. The swallower
// deliberately outlives the effect that installed it - the dismissal it
// belongs to has already unmounted or re-rendered by the time the click lands.
// It releases on that click, or on the next gesture if the pointer is dragged
// away and no click ever arrives, so it can never eat a later one. A keydown
// releases it too: a gesture that ends with neither a click nor a cancel would
// otherwise leave it armed, and the click Enter synthesizes on some focused
// control is not the one this dismissal was owed.
function consumeActivation(source) {
    const swallow = (event)=>{
        event.preventDefault();
        event.stopPropagation();
        release();
    };
    const restart = (event)=>{
        if (event !== source) release();
    };
    const release = ()=>{
        window.removeEventListener("click", swallow, true);
        window.removeEventListener("pointerdown", restart, true);
        window.removeEventListener("pointercancel", restart, true);
        window.removeEventListener("keydown", release, true);
    };
    window.addEventListener("click", swallow, true);
    window.addEventListener("pointerdown", restart, true);
    window.addEventListener("pointercancel", restart, true);
    window.addEventListener("keydown", release, true);
}
function useDismiss(open, onDismiss, ref, { behavior = "pass-through", escape: dismissOnEscape = true, focusOutside = false, outsidePress = true, ignore, layerRef } = {}) {
    _s();
    // Read through refs, so a callback rebuilt each render neither re-binds the
    // listeners nor moves this layer to the top of the stack.
    const dismissRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(onDismiss);
    const ignoreRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(ignore);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "useDismiss.useLayoutEffect": ()=>{
            dismissRef.current = onDismiss;
            ignoreRef.current = ignore;
        }
    }["useDismiss.useLayoutEffect"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useDismiss.useEffect": ()=>{
            if (!open) return;
            const inside = {
                "useDismiss.useEffect.inside": (target)=>Boolean(ref?.current?.contains(target)) || target instanceof Element && Boolean(ignoreRef.current?.(target))
            }["useDismiss.useEffect.inside"];
            const layer = {
                contains: layerRef ? ({
                    "useDismiss.useEffect": (target)=>Boolean(layerRef.current?.contains(target))
                })["useDismiss.useEffect"] : inside,
                escape: dismissOnEscape
            };
            const closeLayer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$layers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["openLayer"])(layer);
            const onKey = {
                "useDismiss.useEffect.onKey": (event)=>{
                    if (!dismissOnEscape || event.key !== "Escape" || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$layers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ownsEscape"])(layer, event)) return;
                    event.preventDefault();
                    dismissRef.current("escape");
                }
            }["useDismiss.useEffect.onKey"];
            const onPointer = {
                "useDismiss.useEffect.onPointer": (event)=>{
                    const target = event.target;
                    if (!target || inside(target)) return;
                    // A press in an overlay opened on top of this one (a tooltip or menu
                    // portaled to the body) belongs to that overlay, not outside this one.
                    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$layers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inLayerAbove"])(layer, target)) return;
                    // Outside this overlay, but inside another open one: the gesture is
                    // that overlay's to answer, and swallowing its click from behind would
                    // cost the user the control they actually aimed at.
                    if (behavior === "consume" && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$layers$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["inOtherLayer"])(layer, target, {
                        traps: false
                    })) {
                        consumeActivation(event);
                    }
                    dismissRef.current("pointer");
                }
            }["useDismiss.useEffect.onPointer"];
            const onFocus = {
                "useDismiss.useEffect.onFocus": (event)=>{
                    const target = event.target;
                    if (target instanceof Node && !inside(target)) dismissRef.current("focus");
                }
            }["useDismiss.useEffect.onFocus"];
            window.addEventListener("keydown", onKey);
            if (outsidePress) window.addEventListener("pointerdown", onPointer, true);
            if (focusOutside) window.addEventListener("focusin", onFocus);
            return ({
                "useDismiss.useEffect": ()=>{
                    closeLayer();
                    window.removeEventListener("keydown", onKey);
                    window.removeEventListener("pointerdown", onPointer, true);
                    window.removeEventListener("focusin", onFocus);
                }
            })["useDismiss.useEffect"];
        }
    }["useDismiss.useEffect"], [
        open,
        ref,
        behavior,
        dismissOnEscape,
        focusOutside,
        outsidePress,
        layerRef
    ]);
}
_s(useDismiss, "K7CWXhb8ZFf5toNVYJNWpNxlV6M=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/hooks/use-hover-capable.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useHoverCapable",
    ()=>useHoverCapable
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function useHoverCapable() {
    _s();
    const [canHover, setCanHover] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useHoverCapable.useEffect": ()=>{
            if (("TURBOPACK compile-time value", "object") === "undefined" || !window.matchMedia) return;
            const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
            const update = {
                "useHoverCapable.useEffect.update": ()=>setCanHover(mq.matches)
            }["useHoverCapable.useEffect.update"];
            update();
            mq.addEventListener?.("change", update);
            return ({
                "useHoverCapable.useEffect": ()=>mq.removeEventListener?.("change", update)
            })["useHoverCapable.useEffect"];
        }
    }["useHoverCapable.useEffect"], []);
    return canHover;
}
_s(useHoverCapable, "GnDEcf6ls3W05BRRFOXNf4ooJ7w=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/hooks/use-touch-capable.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useTouchCapable",
    ()=>useTouchCapable
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function useTouchCapable() {
    _s();
    const [canTouch, setCanTouch] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useTouchCapable.useEffect": ()=>{
            if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
            ;
            const mq = window.matchMedia?.("(any-pointer: coarse)");
            // iPadOS disguises its pointer media queries; maxTouchPoints it reports
            // honestly, which is what makes it the standard iPad tell.
            const update = {
                "useTouchCapable.useEffect.update": ()=>setCanTouch(Boolean(mq?.matches) || navigator.maxTouchPoints > 0)
            }["useTouchCapable.useEffect.update"];
            update();
            mq?.addEventListener?.("change", update);
            return ({
                "useTouchCapable.useEffect": ()=>mq?.removeEventListener?.("change", update)
            })["useTouchCapable.useEffect"];
        }
    }["useTouchCapable.useEffect"], []);
    return canTouch;
}
_s(useTouchCapable, "bYLgM1lVwDYsgFgVsDMA8o09a0w=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/i18n.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LocaleProvider",
    ()=>LocaleProvider,
    "formatNumber",
    ()=>formatNumber,
    "useLocale",
    ()=>useLocale,
    "useMessages",
    ()=>useMessages
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
"use client";
;
const NO_MESSAGES = {};
const LocaleContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
    messages: NO_MESSAGES
});
function formatNumber(value, locale) {
    return locale ? new Intl.NumberFormat(locale).format(value) : String(value);
}
function LocaleProvider({ locale, messages = NO_MESSAGES, children }) {
    _s();
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "LocaleProvider.useMemo[value]": ()=>({
                locale,
                messages
            })
    }["LocaleProvider.useMemo[value]"], [
        locale,
        messages
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LocaleContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/lib/i18n.tsx",
        lineNumber: 49,
        columnNumber: 10
    }, this);
}
_s(LocaleProvider, "tPauEVZ6EeuERV9ttvKTwQ7++Gw=");
_c = LocaleProvider;
function useLocale() {
    _s1();
    return {
        locale: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(LocaleContext).locale
    };
}
_s1(useLocale, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
function useMessages(namespace, defaults, labels) {
    _s2();
    const { locale, messages } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(LocaleContext);
    const provided = messages[namespace];
    // Inline `labels={{ … }}` is a new object every render. Keying it by content
    // keeps `t` one identity until a label changes, so effects and memos that
    // depend on `t` don't re-run per render, and render-time reads never lag.
    const labelsKey = labels ? JSON.stringify(labels) : "";
    const stableLabels = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useMessages.useMemo[stableLabels]": ()=>labelsKey ? JSON.parse(labelsKey) : undefined
    }["useMessages.useMemo[stableLabels]"], [
        labelsKey
    ]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useMessages.useCallback": (key, values)=>{
            const template = stableLabels?.[key] ?? provided?.[key] ?? defaults[key];
            if (!values) return template;
            return template.replace(/\{(\w+)\}/g, {
                "useMessages.useCallback": (match, name)=>{
                    const value = values[name];
                    if (value === undefined) return match;
                    return typeof value === "number" ? formatNumber(value, locale) : value;
                }
            }["useMessages.useCallback"]);
        }
    }["useMessages.useCallback"], [
        defaults,
        stableLabels,
        locale,
        provided
    ]);
}
_s2(useMessages, "u5XzDQyh6FupOzkrNmrM7VWtBd4=");
var _c;
__turbopack_context__.k.register(_c, "LocaleProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/layers.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "inLayerAbove",
    ()=>inLayerAbove,
    "inOtherLayer",
    ()=>inOtherLayer,
    "openLayer",
    ()=>openLayer,
    "ownsEscape",
    ()=>ownsEscape,
    "trapAbove",
    ()=>trapAbove
]);
const stack = [];
// The innermost layer when each Escape began, read before any handler runs,
// so a layer that closes itself mid-event can't hand the key to the one below.
const escapeOwners = new WeakMap();
let listening = false;
function innermostEscapeLayer() {
    for(let index = stack.length - 1; index >= 0; index--){
        if (stack[index].escape !== false) return stack[index];
    }
    return undefined;
}
function recordEscapeOwner(event) {
    if (event.key === "Escape") escapeOwners.set(event, innermostEscapeLayer());
}
function openLayer(layer) {
    if (!listening) {
        document.addEventListener("keydown", recordEscapeOwner, true);
        listening = true;
    }
    stack.push(layer);
    return ()=>{
        const index = stack.indexOf(layer);
        if (index !== -1) stack.splice(index, 1);
    };
}
function ownsEscape(layer, event) {
    if (event.defaultPrevented) return false;
    const owner = escapeOwners.has(event) ? escapeOwners.get(event) : innermostEscapeLayer();
    return owner === layer;
}
function inLayerAbove(layer, target) {
    const index = stack.indexOf(layer);
    return stack.slice(index + 1).some((above)=>above.contains(target));
}
function trapAbove(layer) {
    const index = stack.indexOf(layer);
    return stack.slice(index + 1).some((above)=>above.traps);
}
function inOtherLayer(layer, target, { traps = true } = {}) {
    return stack.some((other)=>other !== layer && (traps || !other.traps) && other.contains(target));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/merge-refs.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "assignRef",
    ()=>assignRef,
    "mergeRefs",
    ()=>mergeRefs
]);
function assignRef(ref, value) {
    if (typeof ref === "function") ref(value);
    else if (ref) ref.current = value;
}
function mergeRefs(...refs) {
    return (node)=>{
        for (const ref of refs)assignRef(ref, node);
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/sound.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SoundProvider",
    ()=>SoundProvider,
    "useSound",
    ()=>useSound,
    "useSoundSettings",
    ()=>useSoundSettings
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audio$2d$context$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/audio-context.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
"use client";
;
;
const SoundContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
    enabled: true,
    volume: 1,
    depth: 0
});
function SoundProvider({ enabled = true, volume = 1, children }) {
    _s();
    const depth = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(SoundContext).depth + 1;
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SoundProvider.useMemo[value]": ()=>({
                enabled,
                volume,
                depth
            })
    }["SoundProvider.useMemo[value]"], [
        enabled,
        volume,
        depth
    ]);
    // Module-level as well (lib/audio-context.ts), so players outside React
    // and `sound.play()` obey it too.
    const entry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        depth,
        enabled,
        volume
    });
    const registration = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SoundProvider.useEffect": ()=>{
            registration.current = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audio$2d$context$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["registerSoundSettings"])(entry.current);
            return ({
                "SoundProvider.useEffect": ()=>{
                    registration.current?.release();
                    registration.current = null;
                }
            })["SoundProvider.useEffect"];
        }
    }["SoundProvider.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SoundProvider.useEffect": ()=>{
            Object.assign(entry.current, {
                depth,
                enabled,
                volume
            });
            registration.current?.update();
        }
    }["SoundProvider.useEffect"], [
        depth,
        enabled,
        volume
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SoundContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/lib/sound.tsx",
        lineNumber: 63,
        columnNumber: 10
    }, this);
}
_s(SoundProvider, "pLaIaRfaQ8qgCv85V/qEElzQn8w=");
_c = SoundProvider;
function useSoundSettings() {
    _s1();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(SoundContext);
}
_s1(useSoundSettings, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
function useSound(sound, { enabled = true, volume = 1 } = {}) {
    _s2();
    const settings = useSoundSettings();
    const on = enabled && settings.enabled && settings.volume > 0 && volume > 0;
    // Read by the stable callback, so a caller's effects don't re-run when
    // the settings change.
    const latest = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        on,
        volume,
        sound
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "useSound.useLayoutEffect": ()=>{
            latest.current = {
                on,
                volume,
                sound
            };
        }
    }["useSound.useLayoutEffect"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useSound.useEffect": ()=>{
            if (!on) return;
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audio$2d$context$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["retainAudioContext"])();
        }
    }["useSound.useEffect"], [
        on
    ]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSound.useCallback": (options)=>{
            const current = latest.current;
            if (!current.on) return;
            current.sound.play({
                ...options,
                volume: (options?.volume ?? 1) * current.volume
            });
        }
    }["useSound.useCallback"], []);
}
_s2(useSound, "6hSCLBQ8Zz5I9SGiFk0kshxE9Ms=", false, function() {
    return [
        useSoundSettings
    ];
});
var _c;
__turbopack_context__.k.register(_c, "SoundProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/sounds/close.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "closeSound",
    ()=>closeSound
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sounds$2f$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/sounds/engine.ts [app-client] (ecmascript)");
;
const closeSound = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sounds$2f$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSound"])({
    name: "Close",
    duration: 0.16,
    room: 0.18,
    build: (v)=>{
        v.noise({
            freq: 2600,
            to: 700,
            q: 1.2,
            attack: 0.012,
            decay: 0.09,
            gain: 0.7
        });
        v.click({
            freq: 1400,
            q: 1.2,
            at: 0.05,
            decay: 0.006,
            gain: 0.2
        });
        v.strike({
            freq: 260,
            material: "wood",
            bend: 1.2,
            at: 0.05,
            decay: 0.045,
            gain: 0.3
        });
    }
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/sounds/engine.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MATERIALS",
    ()=>MATERIALS,
    "defineSound",
    ()=>defineSound,
    "noiseBuffer",
    ()=>noiseBuffer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audio$2d$context$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/audio-context.ts [app-client] (ecmascript)");
;
const MATERIALS = {
    wood: {
        partials: [
            [
                1,
                1
            ],
            [
                2.76,
                0.3
            ],
            [
                5.4,
                0.08
            ]
        ],
        damping: 1.3
    },
    plastic: {
        partials: [
            [
                1,
                1
            ],
            [
                2.43,
                0.4
            ],
            [
                4.86,
                0.14
            ]
        ],
        damping: 0.9
    },
    glass: {
        partials: [
            [
                1,
                1
            ],
            [
                2.32,
                0.42
            ],
            [
                4.25,
                0.2
            ],
            [
                6.63,
                0.08
            ]
        ],
        damping: 0.55
    },
    metal: {
        partials: [
            [
                1,
                1
            ],
            [
                2.76,
                0.5
            ],
            [
                5.4,
                0.26
            ],
            [
                8.93,
                0.1
            ]
        ],
        damping: 0.4
    },
    mallet: {
        partials: [
            [
                1,
                1
            ],
            [
                3.99,
                0.2
            ],
            [
                9.14,
                0.05
            ]
        ],
        damping: 0.8
    },
    bell: {
        partials: [
            [
                1,
                1
            ],
            [
                2.0,
                0.34
            ],
            [
                2.76,
                0.2
            ],
            [
                5.4,
                0.07
            ]
        ],
        damping: 0.5
    }
};
// Keeps a sum of voices well under clipping at volume 1.
const MASTER_GAIN = 0.16;
const SILENT = 0.0001;
// Time a strike or bend takes to settle onto its pitch.
const SETTLE = 0.015;
const noiseBuffers = new WeakMap();
function noiseBuffer(context) {
    let buffer = noiseBuffers.get(context);
    if (!buffer) {
        buffer = context.createBuffer(1, context.sampleRate, context.sampleRate);
        const data = buffer.getChannelData(0);
        for(let i = 0; i < data.length; i++)data[i] = Math.random() * 2 - 1;
        noiseBuffers.set(context, buffer);
    }
    return buffer;
}
// A small, soft room: 8 early reflections, then a diffuse tail that falls
// 60 dB in 0.3 s and darkens as it fades, the way air and soft walls
// absorb highs first. Generated once per context.
const ROOM_LENGTH = 0.3;
// The convolver's equal-power normalization leaves the room about 15 dB
// under the dry sound; this brings `room: 0.12` to a tail heard only as space.
const ROOM_GAIN = 6;
const roomBuffers = new WeakMap();
function roomBuffer(context) {
    let buffer = roomBuffers.get(context);
    if (!buffer) {
        const rate = context.sampleRate;
        const length = Math.ceil(ROOM_LENGTH * rate);
        buffer = context.createBuffer(2, length, rate);
        for(let channel = 0; channel < 2; channel++){
            const data = buffer.getChannelData(channel);
            let smooth = 0;
            for(let i = Math.floor(0.004 * rate); i < length; i++){
                const t = i / rate;
                // One-pole low-pass whose cutoff closes over the tail.
                const brightness = 0.7 * Math.exp(-t / 0.08) + 0.08;
                smooth += brightness * (Math.random() * 2 - 1 - smooth);
                data[i] = smooth * Math.exp(-t / 0.043);
            }
            for(let r = 0; r < 8; r++){
                const at = Math.floor((0.005 + Math.random() * 0.022) * rate);
                data[at] += (Math.random() < 0.5 ? -1 : 1) * (0.5 - r * 0.05);
            }
        }
        roomBuffers.set(context, buffer);
    }
    return buffer;
}
// One convolver per output node, shared by every play: building one is the
// expensive part, sending to it is cheap.
const rooms = new WeakMap();
function roomFor(context, destination) {
    let room = rooms.get(destination);
    if (!room) {
        room = context.createConvolver();
        room.buffer = roomBuffer(context);
        room.connect(destination);
        rooms.set(destination, room);
    }
    return room;
}
/** A linear attack to `peak`, then an exponential fall to silence. */ function envelope(param, start, attack, decay, peak) {
    param.setValueAtTime(0, start);
    param.linearRampToValueAtTime(Math.max(peak, SILENT), start + attack);
    param.exponentialRampToValueAtTime(SILENT, start + attack + decay);
}
function voiceFor(target, output) {
    const { context, when, pitch } = target;
    // Partials above this only add hiss on small speakers, or alias near Nyquist.
    const ceiling = Math.min(12000, context.sampleRate * 0.45);
    const tone = ({ type = "sine", freq, to, glide, bend, at = 0, attack = 0.002, decay, gain })=>{
        const start = when + at;
        const osc = context.createOscillator();
        const amp = context.createGain();
        osc.type = type;
        const base = freq * pitch;
        osc.frequency.setValueAtTime(base * (bend ?? 1), start);
        if (bend !== undefined) osc.frequency.exponentialRampToValueAtTime(base, start + SETTLE);
        if (to !== undefined) {
            osc.frequency.exponentialRampToValueAtTime(to * pitch, start + Math.max(glide ?? attack + decay, SETTLE));
        }
        envelope(amp.gain, start, attack, decay, gain);
        osc.connect(amp).connect(output);
        osc.start(start);
        osc.stop(start + attack + decay + 0.02);
    };
    const noise = ({ filter = "bandpass", freq, to, q = 1, at = 0, attack = 0.002, decay, gain })=>{
        const start = when + at;
        const source = context.createBufferSource();
        const shape = context.createBiquadFilter();
        const amp = context.createGain();
        source.buffer = noiseBuffer(context);
        shape.type = filter;
        shape.Q.value = q;
        shape.frequency.setValueAtTime(freq * pitch, start);
        if (to !== undefined) {
            shape.frequency.exponentialRampToValueAtTime(to * pitch, start + attack + decay);
        }
        envelope(amp.gain, start, attack, decay, gain);
        source.connect(shape).connect(amp).connect(output);
        // A random offset into the buffer keeps each burst a little different.
        source.start(start, Math.random() * 0.5);
        source.stop(start + attack + decay + 0.02);
    };
    return {
        tone,
        noise,
        click ({ freq, q = 2, at = 0, decay = 0.005, gain }) {
            // A little spread on the band, so no two contacts are identical.
            noise({
                freq: freq * (0.94 + Math.random() * 0.12),
                q,
                at,
                attack: 0.0005,
                decay,
                gain
            });
        },
        strike ({ freq, material = "plastic", bend = 1.01, at = 0, decay, gain }) {
            const { partials, damping } = typeof material === "string" ? MATERIALS[material] : material;
            for (const [ratio, level] of partials){
                if (freq * ratio * pitch * bend > ceiling) continue;
                tone({
                    // Real objects are never perfectly tuned; a hair of detune per partial.
                    freq: freq * ratio * (1 + (Math.random() * 2 - 1) * 0.003),
                    bend,
                    at,
                    attack: 0.001,
                    decay: decay / ratio ** damping,
                    gain: gain * level
                });
            }
        }
    };
}
function defineSound({ name, duration, vary = 0, room = 0.12, build }) {
    const render = (target)=>{
        const { context, destination } = target;
        const output = context.createGain();
        output.gain.value = MASTER_GAIN * target.volume;
        output.connect(destination);
        if (room > 0) {
            const send = context.createGain();
            send.gain.value = room * ROOM_GAIN;
            output.connect(send).connect(roomFor(context, destination));
        }
        build(voiceFor(target, output));
    };
    return {
        name,
        duration,
        render,
        play ({ volume = 1, pitch = 1 } = {}) {
            const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audio$2d$context$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAudioContext"])();
            if (!context || volume <= 0) return;
            const spread = vary ? 1 + (Math.random() * 2 - 1) * vary : 1;
            render({
                context,
                // The page-wide volume is applied there.
                destination: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$audio$2d$context$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["audioOutput"])(context),
                when: context.currentTime + 0.005,
                volume,
                pitch: pitch * spread
            });
        }
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/sounds/navigate.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "navigateSound",
    ()=>navigateSound
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sounds$2f$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/sounds/engine.ts [app-client] (ecmascript)");
;
const navigateSound = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sounds$2f$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSound"])({
    name: "Navigate",
    duration: 0.1,
    vary: 0.03,
    room: 0.15,
    build: (v)=>{
        v.noise({
            freq: 1000,
            to: 3600,
            q: 0.7,
            attack: 0.025,
            decay: 0.06,
            gain: 0.55
        });
        v.noise({
            freq: 5500,
            q: 1,
            attack: 0.02,
            decay: 0.04,
            gain: 0.04
        });
        v.click({
            freq: 2400,
            q: 1.2,
            at: 0.055,
            decay: 0.004,
            gain: 0.08
        });
    }
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/sounds/open.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "openSound",
    ()=>openSound
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sounds$2f$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/sounds/engine.ts [app-client] (ecmascript)");
;
const openSound = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sounds$2f$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSound"])({
    name: "Open",
    duration: 0.2,
    room: 0.2,
    build: (v)=>{
        v.noise({
            freq: 600,
            to: 2600,
            q: 1.2,
            attack: 0.035,
            decay: 0.11,
            gain: 0.75
        });
        v.noise({
            freq: 4500,
            to: 6000,
            q: 1,
            attack: 0.03,
            decay: 0.07,
            gain: 0.05
        });
        v.strike({
            freq: 1320,
            material: "glass",
            at: 0.05,
            decay: 0.07,
            gain: 0.12
        });
    }
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/sounds/select.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "selectSound",
    ()=>selectSound
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sounds$2f$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/sounds/engine.ts [app-client] (ecmascript)");
;
const selectSound = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sounds$2f$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSound"])({
    name: "Select",
    duration: 0.05,
    room: 0.08,
    build: (v)=>{
        v.click({
            freq: 4500,
            q: 2.5,
            decay: 0.003,
            gain: 0.45
        });
        v.strike({
            freq: 1700,
            material: "metal",
            decay: 0.028,
            gain: 0.3
        });
        v.strike({
            freq: 520,
            material: "wood",
            bend: 1.15,
            decay: 0.012,
            gain: 0.25
        });
    }
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/sounds/success.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "successSound",
    ()=>successSound
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sounds$2f$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/sounds/engine.ts [app-client] (ecmascript)");
;
const successSound = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$sounds$2f$engine$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["defineSound"])({
    name: "Success",
    duration: 0.5,
    room: 0.25,
    build: (v)=>{
        v.click({
            freq: 2500,
            q: 1,
            decay: 0.004,
            gain: 0.18
        });
        v.strike({
            freq: 1047,
            material: "mallet",
            decay: 0.28,
            gain: 0.5
        });
        v.click({
            freq: 2500,
            q: 1,
            at: 0.085,
            decay: 0.004,
            gain: 0.18
        });
        v.strike({
            freq: 1568,
            material: "mallet",
            at: 0.085,
            decay: 0.38,
            gain: 0.5
        });
    }
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/touch.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TOUCH_GESTURE_CLASS",
    ()=>TOUCH_GESTURE_CLASS,
    "TOUCH_GESTURE_CONTENT_CLASS",
    ()=>TOUCH_GESTURE_CONTENT_CLASS,
    "capturePointer",
    ()=>capturePointer,
    "holdSelection",
    ()=>holdSelection,
    "isHoveringPointer",
    ()=>isHoveringPointer,
    "releasePointer",
    ()=>releasePointer
]);
const TOUCH_GESTURE_CLASS = "select-none [-webkit-touch-callout:none]";
const TOUCH_GESTURE_CONTENT_CLASS = "[-webkit-touch-callout:none] pointer-coarse:select-none";
function holdSelection(element) {
    element.style.setProperty("user-select", "none");
    element.style.setProperty("-webkit-user-select", "none");
    return ()=>{
        element.style.removeProperty("user-select");
        element.style.removeProperty("-webkit-user-select");
    };
}
function capturePointer(element, pointerId) {
    try {
        element.setPointerCapture(pointerId);
    } catch  {
    // Pointer is no longer active - implicit capture still applies on touch.
    }
}
function releasePointer(element, pointerId) {
    try {
        if (element.hasPointerCapture(pointerId)) {
            element.releasePointerCapture(pointerId);
        }
    } catch  {
    // Capture was already dropped by the browser.
    }
}
const isHoveringPointer = (event)=>event.pointerType !== "touch" && event.buttons === 0;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_0ovuf6gpe8res._.js.map