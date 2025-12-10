module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/App dummy/WeeApp/apps/vinyl-order/src/components/PackageCard.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/App dummy/WeeApp/apps/vinyl-order/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
const PackageCard = ({ title, description, priceStart, features, onSelect, recommended = false })=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `glass-panel p-6 flex flex-col h-full relative transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-lg ${recommended ? 'border-primary' : ''}`,
        style: {
            borderRadius: 'var(--radius-lg)',
            border: recommended ? '1px solid var(--color-primary)' : '1px solid var(--color-border)',
            background: recommended ? 'rgba(139, 92, 246, 0.05)' : 'var(--color-bg-card)'
        },
        children: [
            recommended && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                style: {
                    position: 'absolute',
                    top: '-12px',
                    right: '24px',
                    background: 'var(--color-primary)',
                    color: 'white',
                    padding: '4px 12px',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                },
                children: "Most Popular"
            }, void 0, false, {
                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/components/PackageCard.tsx",
                lineNumber: 30,
                columnNumber: 17
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "h2",
                style: {
                    fontSize: '1.75rem',
                    marginBottom: '8px'
                },
                children: title
            }, void 0, false, {
                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/components/PackageCard.tsx",
                lineNumber: 49,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                style: {
                    color: 'var(--color-text-muted)',
                    marginBottom: '24px',
                    flexGrow: 0
                },
                children: description
            }, void 0, false, {
                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/components/PackageCard.tsx",
                lineNumber: 50,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    marginBottom: '24px',
                    flexGrow: 1
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    style: {
                        listStyle: 'none',
                        padding: 0
                    },
                    children: features.map((feature, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            style: {
                                marginBottom: '10px',
                                display: 'flex',
                                alignItems: 'center',
                                color: '#ddd'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        color: 'var(--color-primary)',
                                        marginRight: '10px',
                                        fontSize: '1.2em'
                                    },
                                    children: "•"
                                }, void 0, false, {
                                    fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/components/PackageCard.tsx",
                                    lineNumber: 58,
                                    columnNumber: 29
                                }, ("TURBOPACK compile-time value", void 0)),
                                feature
                            ]
                        }, i, true, {
                            fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/components/PackageCard.tsx",
                            lineNumber: 57,
                            columnNumber: 25
                        }, ("TURBOPACK compile-time value", void 0)))
                }, void 0, false, {
                    fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/components/PackageCard.tsx",
                    lineNumber: 55,
                    columnNumber: 17
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/components/PackageCard.tsx",
                lineNumber: 54,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    marginTop: 'auto',
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                    paddingTop: '20px'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        style: {
                            fontSize: '0.8rem',
                            color: 'var(--color-text-muted)',
                            marginBottom: '4px'
                        },
                        children: "Price from"
                    }, void 0, false, {
                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/components/PackageCard.tsx",
                        lineNumber: 66,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '12px'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    fontSize: '1.5rem',
                                    fontWeight: 700,
                                    letterSpacing: '-0.02em',
                                    color: 'white'
                                },
                                children: priceStart
                            }, void 0, false, {
                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/components/PackageCard.tsx",
                                lineNumber: 70,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onSelect,
                                className: `btn ${recommended ? 'btn-primary' : 'btn-secondary'}`,
                                style: {
                                    padding: '12px 24px',
                                    fontSize: '0.9rem',
                                    width: '100%'
                                },
                                children: "Select Package"
                            }, void 0, false, {
                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/components/PackageCard.tsx",
                                lineNumber: 73,
                                columnNumber: 21
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/components/PackageCard.tsx",
                        lineNumber: 69,
                        columnNumber: 17
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/components/PackageCard.tsx",
                lineNumber: 65,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/components/PackageCard.tsx",
        lineNumber: 21,
        columnNumber: 9
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = PackageCard;
}),
"[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/package/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PackageSelectionPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/App dummy/WeeApp/apps/vinyl-order/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/App dummy/WeeApp/apps/vinyl-order/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$src$2f$components$2f$PackageCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/App dummy/WeeApp/apps/vinyl-order/src/components/PackageCard.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
function PackageSelectionPage() {
    const handleSelectPackage = (pkgId)=>{
        // In future, save to context/state
        console.log('Selected:', pkgId);
        // Navigate to next step
        window.location.href = `/order/customize?pkg=${pkgId}`;
    };
    const packages = [
        {
            id: 'white-label',
            title: 'White Label Package',
            description: 'The essential starter package.',
            priceStart: '£762 ex VAT',
            features: [
                '12" Black Vinyl 140gsm',
                'White Label',
                'White Disco-Bag'
            ],
            recommended: false
        },
        {
            id: 'band',
            title: 'Band Package',
            description: 'The standard choice for full releases.',
            priceStart: '£1,032 ex VAT',
            features: [
                '12" Black Vinyl 140gsm',
                'Full Colour Label',
                'White Polylined Sleeve',
                'Full Colour Outer Sleeve',
                'Shrink Wrap'
            ],
            recommended: true
        },
        {
            id: 'gatefold',
            title: 'Gatefold Package',
            description: 'Premium presentation with extra artwork space.',
            priceStart: '£2,869 ex VAT',
            features: [
                '12" Black Vinyl 140gsm',
                'Full Colour Label',
                'White Polylined Sleeve',
                'Full Colour Gatefold Sleeve',
                'Shrink Wrap'
            ],
            recommended: false
        },
        {
            id: 'double-gatefold',
            title: 'Double Gatefold Package',
            description: 'Double LP for longer releases or compilations.',
            priceStart: '£4,199 ex VAT',
            features: [
                '2 * 12" Black Vinyl 140gsm',
                'Full Colour Label',
                'White Polylined Sleeve',
                'Full Colour Gatefold Sleeve',
                'Shrink Wrap'
            ],
            recommended: false
        },
        {
            id: 'custom',
            title: 'Build Your Custom Package',
            description: 'Start from scratch and choose every detail.',
            priceStart: 'Variable',
            features: [
                'Completely Flexible Specification',
                'Choose Vinyl Weight & Color',
                'Select any Packaging Option',
                'Add Inserts & Extras',
                'Tailored to Your Vision'
            ],
            recommended: false
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "min-h-screen p-8 pt-24 pb-24 relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed top-0 left-0 w-full h-full z-[-1] pointer-events-none",
                style: {
                    background: `radial-gradient(circle at 50% 10%, rgba(25, 25, 25, 1) 0%, rgba(17, 17, 17, 1) 100%)`
                }
            }, void 0, false, {
                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/package/page.tsx",
                lineNumber: 89,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "container",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-12 flex flex-col items-center text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/",
                                className: "text-sm text-muted hover:text-white mb-6 transition-colors",
                                children: "← Back to Home"
                            }, void 0, false, {
                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/package/page.tsx",
                                lineNumber: 99,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-primary text-xs font-bold tracking-widest uppercase mb-2",
                                children: "Step 1 of 3"
                            }, void 0, false, {
                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/package/page.tsx",
                                lineNumber: 102,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "h1",
                                children: "Select Your Package"
                            }, void 0, false, {
                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/package/page.tsx",
                                lineNumber: 103,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "p-lead",
                                children: "Choose a starting point for your project. You can customize colors, packaging, and extras in the next step."
                            }, void 0, false, {
                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/package/page.tsx",
                                lineNumber: 104,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/package/page.tsx",
                        lineNumber: 98,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-[1400px] mx-auto",
                        children: packages.map((pkg)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$src$2f$components$2f$PackageCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                title: pkg.title,
                                description: pkg.description,
                                priceStart: pkg.priceStart,
                                features: pkg.features,
                                onSelect: ()=>handleSelectPackage(pkg.id),
                                recommended: pkg.recommended
                            }, pkg.id, false, {
                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/package/page.tsx",
                                lineNumber: 112,
                                columnNumber: 25
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/package/page.tsx",
                        lineNumber: 110,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/package/page.tsx",
                lineNumber: 96,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/package/page.tsx",
        lineNumber: 87,
        columnNumber: 9
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__2558a958._.js.map