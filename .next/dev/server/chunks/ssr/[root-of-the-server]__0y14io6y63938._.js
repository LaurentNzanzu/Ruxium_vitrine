module.exports = [
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/src/app/[locale]/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HomePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$RequestLocaleCache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__setCachedRequestLocale__as__setRequestLocale$3e$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/server/react-server/RequestLocaleCache.js [app-rsc] (ecmascript) <export setCachedRequestLocale as setRequestLocale>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$server$2f$useTranslations$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__useTranslations$3e$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/react-server/useTranslations.js [app-rsc] (ecmascript) <export default as useTranslations>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$activities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/activities.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/Button.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$navigation$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/navigation.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2d$xml$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Code2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/code-xml.js [app-rsc] (ecmascript) <export default as Code2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-rsc] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/cpu.js [app-rsc] (ecmascript) <export default as Cpu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cloud$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Cloud$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/cloud.js [app-rsc] (ecmascript) <export default as Cloud>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$network$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Network$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/network.js [app-rsc] (ecmascript) <export default as Network>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/layers.js [app-rsc] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-check.js [app-rsc] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/camera.js [app-rsc] (ecmascript) <export default as Camera>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$fingerprint$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Fingerprint$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/fingerprint.js [app-rsc] (ecmascript) <export default as Fingerprint>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wrench$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Wrench$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/wrench.js [app-rsc] (ecmascript) <export default as Wrench>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.js [app-rsc] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-rsc] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.js [app-rsc] (ecmascript) <export default as CheckCircle2>");
;
;
;
;
;
;
;
const iconMap = {
    Code2: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2d$xml$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Code2$3e$__["Code2"],
    ShoppingBag: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"],
    Cpu: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__["Cpu"],
    Cloud: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cloud$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Cloud$3e$__["Cloud"],
    Network: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$network$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Network$3e$__["Network"],
    Layers: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"],
    ShieldCheck: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"],
    Camera: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$camera$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Camera$3e$__["Camera"],
    Fingerprint: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$fingerprint$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Fingerprint$3e$__["Fingerprint"],
    Wrench: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wrench$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Wrench$3e$__["Wrench"],
    Sparkles: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"]
};
async function HomePage({ params }) {
    const { locale } = await params;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$server$2f$react$2d$server$2f$RequestLocaleCache$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__setCachedRequestLocale__as__setRequestLocale$3e$__["setRequestLocale"])(locale);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(HomeContent, {
        locale: locale
    }, void 0, false, {
        fileName: "[project]/src/app/[locale]/page.tsx",
        lineNumber: 45,
        columnNumber: 10
    }, this);
}
function HomeContent({ locale }) {
    const tHero = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$server$2f$useTranslations$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__useTranslations$3e$__["useTranslations"])('Hero');
    const tActivities = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$server$2f$useTranslations$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__useTranslations$3e$__["useTranslations"])('Activities');
    const tCommon = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$server$2f$useTranslations$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__useTranslations$3e$__["useTranslations"])('Common');
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "space-y-24 py-12 md:py-20",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "container mx-auto px-4 sm:px-6 lg:px-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-4xl rounded-2xl border border-brand-blue/20 bg-brand-blue/5 p-4 sm:p-5 text-center shadow-xs",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs font-semibold uppercase tracking-wider text-brand-navy",
                        children: tCommon('phase1Notice')
                    }, void 0, false, {
                        fileName: "[project]/src/app/[locale]/page.tsx",
                        lineNumber: 58,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/[locale]/page.tsx",
                    lineNumber: 57,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/[locale]/page.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "container mx-auto px-4 sm:px-6 lg:px-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto max-w-4xl text-center space-y-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "inline-flex items-center gap-2 rounded-full border border-brand-border bg-white px-4 py-1.5 text-xs font-semibold text-brand-titanium shadow-xs",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "h-2 w-2 rounded-full bg-brand-blue"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/[locale]/page.tsx",
                                    lineNumber: 68,
                                    columnNumber: 13
                                }, this),
                                tHero('badge')
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/[locale]/page.tsx",
                            lineNumber: 67,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-brand-navy leading-[1.15]",
                            children: tHero('title')
                        }, void 0, false, {
                            fileName: "[project]/src/app/[locale]/page.tsx",
                            lineNumber: 72,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mx-auto max-w-2xl text-base sm:text-lg text-brand-titanium leading-relaxed",
                            children: tHero('subtitle')
                        }, void 0, false, {
                            fileName: "[project]/src/app/[locale]/page.tsx",
                            lineNumber: 76,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap items-center justify-center gap-4 pt-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$navigation$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Link"], {
                                    href: "/services",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Button"], {
                                        size: "lg",
                                        variant: "primary",
                                        className: "gap-2",
                                        children: [
                                            tHero('ctaPrimary'),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                className: "h-4 w-4"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/[locale]/page.tsx",
                                                lineNumber: 84,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/[locale]/page.tsx",
                                        lineNumber: 82,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/[locale]/page.tsx",
                                    lineNumber: 81,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$navigation$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Link"], {
                                    href: "/contact",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Button"], {
                                        size: "lg",
                                        variant: "secondary",
                                        children: tHero('ctaSecondary')
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/[locale]/page.tsx",
                                        lineNumber: 88,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/[locale]/page.tsx",
                                    lineNumber: 87,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/[locale]/page.tsx",
                            lineNumber: 80,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/[locale]/page.tsx",
                    lineNumber: 66,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/[locale]/page.tsx",
                lineNumber: 65,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "container mx-auto px-4 sm:px-6 lg:px-8 pb-12",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mx-auto max-w-3xl text-center space-y-4 mb-16",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-xs font-bold uppercase tracking-widest text-brand-blue",
                                children: tActivities('sectionBadge')
                            }, void 0, false, {
                                fileName: "[project]/src/app/[locale]/page.tsx",
                                lineNumber: 99,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "text-3xl font-bold tracking-tight sm:text-4xl text-brand-navy",
                                children: tActivities('sectionTitle')
                            }, void 0, false, {
                                fileName: "[project]/src/app/[locale]/page.tsx",
                                lineNumber: 102,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm sm:text-base text-brand-titanium",
                                children: tActivities('sectionSubtitle')
                            }, void 0, false, {
                                fileName: "[project]/src/app/[locale]/page.tsx",
                                lineNumber: 105,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/[locale]/page.tsx",
                        lineNumber: 98,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$activities$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["BUSINESS_ACTIVITIES"].map((activity)=>{
                            const Icon = iconMap[activity.iconName] || __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"];
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "group relative flex flex-col justify-between rounded-2xl border border-brand-border bg-white p-8 transition-all duration-300 hover:border-brand-blue/50 hover:shadow-md",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-navy transition-colors group-hover:bg-brand-blue/10 group-hover:text-brand-blue",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                    className: "h-6 w-6"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/[locale]/page.tsx",
                                                    lineNumber: 121,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/[locale]/page.tsx",
                                                lineNumber: 120,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-lg font-bold text-brand-navy group-hover:text-brand-blue transition-colors leading-snug",
                                                children: activity.title[locale]
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/[locale]/page.tsx",
                                                lineNumber: 124,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-brand-titanium leading-relaxed",
                                                children: activity.shortDescription[locale]
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/[locale]/page.tsx",
                                                lineNumber: 128,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "pt-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs font-semibold uppercase tracking-wider text-brand-titanium/80 mb-2",
                                                        children: tActivities('keyCapabilities')
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/[locale]/page.tsx",
                                                        lineNumber: 133,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                        className: "space-y-1.5",
                                                        children: activity.keyFeatures[locale].slice(0, 3).map((feature, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                className: "flex items-start gap-2 text-xs text-brand-titanium",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                                        className: "h-3.5 w-3.5 text-brand-blue shrink-0 mt-0.5"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/[locale]/page.tsx",
                                                                        lineNumber: 139,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: feature
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/[locale]/page.tsx",
                                                                        lineNumber: 140,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, idx, true, {
                                                                fileName: "[project]/src/app/[locale]/page.tsx",
                                                                lineNumber: 138,
                                                                columnNumber: 25
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/[locale]/page.tsx",
                                                        lineNumber: 136,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/[locale]/page.tsx",
                                                lineNumber: 132,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/[locale]/page.tsx",
                                        lineNumber: 119,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-8 pt-4 border-t border-brand-border/60",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-flex items-center gap-1.5 text-xs font-semibold text-brand-navy group-hover:text-brand-blue transition-colors",
                                            children: [
                                                tActivities('viewDetails'),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                    className: "h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/[locale]/page.tsx",
                                                    lineNumber: 150,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/[locale]/page.tsx",
                                            lineNumber: 148,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/[locale]/page.tsx",
                                        lineNumber: 147,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, activity.id, true, {
                                fileName: "[project]/src/app/[locale]/page.tsx",
                                lineNumber: 115,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/app/[locale]/page.tsx",
                        lineNumber: 110,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/[locale]/page.tsx",
                lineNumber: 97,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/[locale]/page.tsx",
        lineNumber: 54,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/[locale]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/[locale]/page.tsx [app-rsc] (ecmascript)"));
}),
"[project]/src/data/activities.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BUSINESS_ACTIVITIES",
    ()=>BUSINESS_ACTIVITIES
]);
const BUSINESS_ACTIVITIES = [
    {
        id: 'app-dev',
        slug: 'application-development',
        iconName: 'Code2',
        title: {
            fr: 'Développement d’applications Web, Mobiles et Desktop',
            en: 'Web, Mobile & Desktop Application Development'
        },
        shortDescription: {
            fr: 'Ingénierie logicielle sur mesure pour écosystèmes multiplateformes, performants et sécurisés.',
            en: 'Tailored software engineering for high-performance, secure cross-platform ecosystems.'
        },
        fullDescription: {
            fr: 'Conception et réalisation d’applications d’entreprise robustes adaptées aux standards internationaux : applications web responsives, solutions mobiles natives et hybrides (iOS, Android), et applications de bureau métier.',
            en: 'Design and implementation of robust enterprise applications built to international standards: responsive web platforms, native and hybrid mobile apps (iOS, Android), and specialized desktop software.'
        },
        keyFeatures: {
            fr: [
                'Architectures modernes et modulaires',
                'Applications cross-platform (Web, iOS, Android, Desktop)',
                'Expérience utilisateur intuitive et accessible (UI/UX)',
                'Intégration d’API et de services tiers'
            ],
            en: [
                'Modern, modular software architectures',
                'Cross-platform delivery (Web, iOS, Android, Desktop)',
                'Intuitive, accessible user experiences (UI/UX)',
                'API and third-party enterprise integrations'
            ]
        }
    },
    {
        id: 'ecommerce',
        slug: 'ecommerce-marketplaces',
        iconName: 'ShoppingBag',
        title: {
            fr: 'E-Commerce et Plateformes de Vente en Ligne',
            en: 'E-Commerce & Digital Marketplaces'
        },
        shortDescription: {
            fr: 'Solutions transactionnelles et places de marché scalables, optimisées pour la conversion.',
            en: 'Scalable transactional platforms and marketplaces optimized for conversion and international growth.'
        },
        fullDescription: {
            fr: 'Déploiement de plateformes e-commerce B2B et B2C hautement performantes, intégration de passerelles de paiement sécurisées, gestion automatisée des stocks et logistique omnicanale.',
            en: 'Deployment of high-performance B2B and B2C e-commerce platforms, secure multi-currency payment gateway integrations, automated inventory management, and omnichannel logistics.'
        },
        keyFeatures: {
            fr: [
                'Boutiques en ligne B2B et B2C sur mesure',
                'Passerelles de paiement internationales et locales sécurisées',
                'Gestion de catalogue et logistique synchronisée',
                'Optimisation SEO technique et parcours d’achat fluide'
            ],
            en: [
                'Custom B2B and B2C digital storefronts',
                'Secure international and local payment gateways',
                'Synchronized catalog and inventory management',
                'Technical SEO optimization and seamless checkout flows'
            ]
        }
    },
    {
        id: 'ai-automation',
        slug: 'artificial-intelligence',
        iconName: 'Cpu',
        title: {
            fr: 'Intelligence Artificielle et Automatisation',
            en: 'Artificial Intelligence & Automation'
        },
        shortDescription: {
            fr: 'Modèles intelligents, automatisation de processus métier et valorisation des données d’entreprise.',
            en: 'Intelligent models, business process automation, and enterprise data valorization.'
        },
        fullDescription: {
            fr: 'Intégration de solutions d’IA générative, de vision par ordinateur, de traitement automatique du langage (NLP) et de prédiction analytique pour décupler la productivité opérationnelle.',
            en: 'Integration of generative AI, computer vision, natural language processing (NLP), and predictive analytics to amplify operational productivity and decision-making.'
        },
        keyFeatures: {
            fr: [
                'Agents conversationnels et assistants métier intelligents',
                'Automatisation robotisée des processus (RPA)',
                'Analyse prédictive et modélisation de données',
                'Déploiement éthique, souverain et sécurisé des modèles'
            ],
            en: [
                'Intelligent conversational agents and business assistants',
                'Robotic process automation (RPA)',
                'Predictive analytics and custom data modeling',
                'Ethical, sovereign, and secure model deployment'
            ]
        }
    },
    {
        id: 'cloud-infra',
        slug: 'cloud-infrastructure',
        iconName: 'Cloud',
        title: {
            fr: 'Infrastructures Cloud et Systèmes Informatiques',
            en: 'Cloud Infrastructure & IT Systems'
        },
        shortDescription: {
            fr: 'Architectures résilientes, migration vers le cloud, conteneurisation et pratiques DevOps avancées.',
            en: 'Resilient architectures, seamless cloud migration, containerization, and advanced DevOps practices.'
        },
        fullDescription: {
            fr: 'Audit, conception et déploiement d’infrastructures cloud hybrides et multi-cloud (AWS, Azure, Google Cloud, serveurs privés). Garantie de haute disponibilité, scalabilité dynamique et tolérance aux pannes.',
            en: 'Auditing, architecting, and deploying hybrid and multi-cloud infrastructures (AWS, Azure, Google Cloud, private clouds). Ensuring high availability, dynamic elasticity, and disaster recovery.'
        },
        keyFeatures: {
            fr: [
                'Architecture cloud hybride et multi-cloud',
                'Pipelines CI/CD et Infrastructure as Code (Terraform, Ansible)',
                'Orchestration de conteneurs (Docker, Kubernetes)',
                'Plans de continuité (PCA) et de reprise d’activité (PRA)'
            ],
            en: [
                'Hybrid and multi-cloud architectural design',
                'CI/CD pipelines and Infrastructure as Code (Terraform, Ansible)',
                'Container orchestration (Docker, Kubernetes)',
                'Business continuity (BCP) and disaster recovery (DRP) planning'
            ]
        }
    },
    {
        id: 'networking',
        slug: 'networking-communication',
        iconName: 'Network',
        title: {
            fr: 'Réseaux et Systèmes de Communication',
            en: 'Networking & Communication Systems'
        },
        shortDescription: {
            fr: 'Conception de réseaux d’entreprise sécurisés, interconnexion de sites et télécommunications unifiées.',
            en: 'Secure enterprise network design, multi-site interconnection, and unified communications.'
        },
        fullDescription: {
            fr: 'Déploiement d’infrastructures réseaux LAN/WAN, solutions SD-WAN, liaisons point-à-point, fibre optique, réseaux sans fil haute densité et téléphonie VoIP d’entreprise.',
            en: 'Deployment of enterprise LAN/WAN networks, SD-WAN solutions, point-to-point links, fiber optics, high-density secure Wi-Fi, and corporate VoIP unified communications.'
        },
        keyFeatures: {
            fr: [
                'Ingénierie de réseaux locaux et étendus (LAN / WAN / SD-WAN)',
                'Interconnexion sécurisée de sites distants (VPN IPsec / WireGuard)',
                'Wi-Fi professionnel haute densité et maillage optimisé',
                'Téléphonie IP et communication unifiée pour entreprises'
            ],
            en: [
                'Local and wide area network engineering (LAN / WAN / SD-WAN)',
                'Secure multi-site interconnection (IPsec / WireGuard VPNs)',
                'Enterprise high-density Wi-Fi and managed mesh systems',
                'IP telephony and unified communication platforms'
            ]
        }
    },
    {
        id: 'erp-crm',
        slug: 'erp-crm-management',
        iconName: 'Layers',
        title: {
            fr: 'Logiciels de Gestion ERP, CRM et Métier',
            en: 'ERP, CRM & Enterprise Management Software'
        },
        shortDescription: {
            fr: 'Centralisation des opérations d’entreprise, pilotage financier, gestion commerciale et relation client.',
            en: 'Centralized enterprise operations, financial control, commercial workflows, and CRM solutions.'
        },
        fullDescription: {
            fr: 'Intégration, paramétrage et développement d’outils de gestion intégrés (ERP) et de gestion de la relation client (CRM) pour unifier les flux administratifs, financiers, RH et logistiques.',
            en: 'Integration, customization, and engineering of enterprise resource planning (ERP) and customer relationship management (CRM) systems to unify administrative, financial, HR, and supply chain operations.'
        },
        keyFeatures: {
            fr: [
                'Déploiement et personnalisation d’ERP modernes',
                'Systèmes CRM adaptés aux cycles de vente complexes',
                'Tableaux de bord d’aide à la décision et Business Intelligence (BI)',
                'Synchronisation bidirectionnelle avec les outils tiers existants'
            ],
            en: [
                'Modern ERP deployment and deep customization',
                'CRM solutions tailored to complex sales cycles',
                'Decision-support executive dashboards and Business Intelligence (BI)',
                'Bi-directional synchronization with legacy enterprise systems'
            ]
        }
    },
    {
        id: 'cybersecurity',
        slug: 'cybersecurity',
        iconName: 'ShieldCheck',
        title: {
            fr: 'Cybersécurité et Protection des Données',
            en: 'Cybersecurity & Data Protection'
        },
        shortDescription: {
            fr: 'Défense en profondeur, audits de vulnérabilité, sécurisation des terminaux et conformité.',
            en: 'Defense-in-depth, vulnerability assessments, endpoint protection, and regulatory compliance.'
        },
        fullDescription: {
            fr: 'Protection globale des actifs numériques contre les cybermenaces : tests d’intrusion (pentests), audits d’architecture, gestion des identités et accès (IAM), et mise en conformité réglementaire (RGPD/ISO).',
            en: 'End-to-end protection of digital assets against modern cyber threats: penetration testing, architecture audits, identity & access management (IAM), and regulatory data compliance (GDPR/ISO).'
        },
        keyFeatures: {
            fr: [
                'Audits de sécurité et tests d’intrusion (Web, Réseau, Cloud)',
                'Surveillance et réponse aux incidents (SIEM / EDR)',
                'Sécurisation des identités, politiques Zero Trust',
                'Sensibilisation des équipes et plans de gestion de crise'
            ],
            en: [
                'Security audits and penetration testing (Web, Network, Cloud)',
                'Threat monitoring and incident response (SIEM / EDR)',
                'Identity security and Zero Trust architecture enforcement',
                'Employee security awareness training and crisis response planning'
            ]
        }
    },
    {
        id: 'cctv',
        slug: 'cctv-video-surveillance',
        iconName: 'Camera',
        title: {
            fr: 'Vidéosurveillance IP et Sécurité Électronique',
            en: 'CCTV & Electronic Video Surveillance'
        },
        shortDescription: {
            fr: 'Surveillance haute définition, caméras intelligentes, analyse vidéo en temps réel et protection périmétrique.',
            en: 'High-definition surveillance, intelligent cameras, real-time video analytics, and perimeter defense.'
        },
        fullDescription: {
            fr: 'Ingénierie et installation de systèmes de vidéosurveillance sur IP pour sites industriels, bureaux et espaces commerciaux. Détection intelligente de franchissement, reconnaissance de plaques et accès à distance sécurisé.',
            en: 'Engineering and deployment of enterprise IP video surveillance systems for industrial sites, corporate facilities, and commercial centers. Features intelligent motion detection, ANPR, and encrypted remote monitoring.'
        },
        keyFeatures: {
            fr: [
                'Caméras IP haute résolution (4K, vision thermique, PTZ)',
                'Enregistreurs NVR sécurisés et stockage redondé',
                'Analyse vidéo par intelligence artificielle (détection d’intrusion)',
                'Supervision centralisée sur poste de contrôle et mobile'
            ],
            en: [
                'High-resolution IP cameras (4K, thermal imaging, PTZ)',
                'Secure NVR systems and redundant storage architectures',
                'AI-driven video analytics (perimeter breach, anomalous activity)',
                'Centralized monitoring via command center and mobile dashboards'
            ]
        }
    },
    {
        id: 'access-control',
        slug: 'access-control-biometrics',
        iconName: 'Fingerprint',
        title: {
            fr: 'Contrôle d’Accès et Solutions Biométriques',
            en: 'Access Control & Biometric Systems'
        },
        shortDescription: {
            fr: 'Gestion sécurisée des accès physiques, biométrie avancée, badges sans contact et suivi des présences.',
            en: 'Secure physical access management, advanced biometrics, contactless credentials, and time attendance.'
        },
        fullDescription: {
            fr: 'Solutions complètes de sécurisation des accès physiques pour bâtiments d’entreprise : lecteurs d’empreintes digitales, reconnaissance faciale sans contact, tourniquets, serrures électroniques et gestion des visiteurs.',
            en: 'Comprehensive physical access control systems for corporate and industrial facilities: fingerprint sensors, contactless facial recognition terminals, smart turnstiles, electronic locks, and visitor management.'
        },
        keyFeatures: {
            fr: [
                'Terminaux biométriques sans contact et lecteurs RFID/NFC',
                'Gestion centralisée des droits d’accès et profils utilisateurs',
                'Suivi du temps de présence et intégration RH',
                'Verrouillage d’urgence et traçabilité complète des événements'
            ],
            en: [
                'Contactless biometric terminals and RFID/NFC smart readers',
                'Centralized access rights management and user role provisioning',
                'Time & attendance tracking with HR system integration',
                'Emergency lockdown protocols and full audit trail logging'
            ]
        }
    },
    {
        id: 'maintenance-support',
        slug: 'it-maintenance-support',
        iconName: 'Wrench',
        title: {
            fr: 'Infogérance, Maintenance Informatique et Support',
            en: 'IT Managed Services, Maintenance & Technical Support'
        },
        shortDescription: {
            fr: 'Maintenance préventive, assistance technique réactive, infogérance de parcs et supervision continue.',
            en: 'Preventative maintenance, responsive technical helpdesk, fleet management, and continuous monitoring.'
        },
        fullDescription: {
            fr: 'Accompagnement continu pour garantir la disponibilité et la performance du parc informatique : support utilisateur N1/N2/N3, maintenance matérielle et logicielle, gestion des sauvegardes et supervision 24/7.',
            en: 'Continuous lifecycle management ensuring maximum uptime and efficiency: L1/L2/L3 helpdesk support, hardware and software servicing, automated offsite backups, and 24/7 proactive system monitoring.'
        },
        keyFeatures: {
            fr: [
                'Contrats d’infogérance sur mesure avec engagements SLA',
                'Helpdesk réactif et téléassistance sécurisée',
                'Supervision proactive des serveurs et postes de travail',
                'Gestion des correctifs de sécurité et des cycles de mise à jour'
            ],
            en: [
                'Custom managed service agreements (SLA-backed)',
                'Responsive user helpdesk and encrypted remote assistance',
                'Proactive health monitoring for servers and workstations',
                'Automated security patch management and system updates'
            ]
        }
    },
    {
        id: 'rd-innovation',
        slug: 'research-and-innovation',
        iconName: 'Sparkles',
        title: {
            fr: 'Recherche, Développement et Innovation Technologique',
            en: 'Research, Development & Technological Innovation'
        },
        shortDescription: {
            fr: 'Laboratoire d’expérimentation, prototypes technologiques et solutions d’ingénierie durables.',
            en: 'Experimental innovation lab, proof-of-concept prototyping, and sustainable engineering solutions.'
        },
        fullDescription: {
            fr: 'Conception de prototypes novateurs et exploration des technologies de rupture (Internet des Objets, Green IT, edge computing) pour accompagner les entreprises dans leur différentiation technologique.',
            en: 'Prototyping innovative breakthroughs and exploring emerging paradigms (Industrial IoT, Green IT, edge computing) to empower sustainable competitive differentiation for enterprise leaders.'
        },
        keyFeatures: {
            fr: [
                'Développement de preuves de concept (PoC) et MVP technologiques',
                'Éco-conception logicielle et optimisation de l’empreinte carbone (Green IT)',
                'Veille technologique et accompagnement en brevets/propriété intellectuelle',
                'Partenariats de recherche appliquée et d’ingénierie avancée'
            ],
            en: [
                'Proof-of-Concept (PoC) and technological MVP development',
                'Software eco-design and carbon-efficient computing (Green IT)',
                'Emerging tech intelligence and IP advisory',
                'Applied research partnerships and advanced technical prototyping'
            ]
        }
    }
];
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0y14io6y63938._.js.map