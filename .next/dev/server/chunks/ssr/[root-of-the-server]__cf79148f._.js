module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CustomizePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/App dummy/WeeApp/apps/vinyl-order/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/App dummy/WeeApp/apps/vinyl-order/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/App dummy/WeeApp/apps/vinyl-order/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/App dummy/WeeApp/apps/vinyl-order/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
'use client';
;
;
;
;
// Mock Data (To be replaced with PDF data)
const options = {
    weights: [
        {
            id: '140g',
            name: 'Standard 140g',
            pricePerUnit: 0
        },
        {
            id: '180g',
            name: 'Heavyweight 180g',
            pricePerUnit: 0.25
        },
        {
            id: 'ecovin',
            name: 'Ecovin (Eco-Friendly)',
            pricePerUnit: 0.55
        }
    ],
    colors: [
        {
            id: 'black',
            name: 'Standard Black',
            price: 0,
            hex: '#111',
            category: 'standard'
        },
        {
            id: 'white',
            name: 'White (UM0001)',
            price: 0.26,
            setupFee: 75,
            hex: '#FFFFFF',
            category: 'solid'
        },
        {
            id: 'yellow',
            name: 'Yellow (UM1946)',
            price: 0.26,
            setupFee: 75,
            hex: '#FFD700',
            category: 'solid'
        },
        {
            id: 'red',
            name: 'Red (UM33180)',
            price: 0.26,
            setupFee: 75,
            hex: '#DC143C',
            category: 'solid'
        },
        {
            id: 'violet',
            name: 'Violet (UM55652)',
            price: 0.26,
            setupFee: 75,
            hex: '#8A2BE2',
            category: 'solid'
        },
        {
            id: 'orange',
            name: 'Orange (UM2345)',
            price: 0.26,
            setupFee: 75,
            hex: '#FF8C00',
            category: 'solid'
        },
        {
            id: 'pink',
            name: 'Pink (UM3363)',
            price: 0.26,
            setupFee: 75,
            hex: '#FF69B4',
            category: 'solid'
        },
        {
            id: 'blue',
            name: 'Blue (UM55653)',
            price: 0.26,
            setupFee: 75,
            hex: '#1E90FF',
            category: 'solid'
        },
        {
            id: 'brown',
            name: 'Brown (UM8018)',
            price: 0.26,
            setupFee: 75,
            hex: '#8B4513',
            category: 'solid'
        },
        {
            id: 'green',
            name: 'Green (UM66387)',
            price: 0.26,
            setupFee: 75,
            hex: '#32CD32',
            category: 'solid'
        },
        {
            id: 'trans-red',
            name: 'Transparent Red (UM33180)',
            price: 0.26,
            setupFee: 75,
            hex: 'rgba(220, 20, 60, 0.7)',
            category: 'transparent'
        },
        {
            id: 'trans-violet',
            name: 'Transparent Violet (UM55652)',
            price: 0.26,
            setupFee: 75,
            hex: 'rgba(138, 43, 226, 0.7)',
            category: 'transparent'
        },
        {
            id: 'trans-orange',
            name: 'Transparent Orange (UM2345)',
            price: 0.26,
            setupFee: 75,
            hex: 'rgba(255, 140, 0, 0.7)',
            category: 'transparent'
        },
        {
            id: 'trans-pink',
            name: 'Transparent Pink (UM3363)',
            price: 0.26,
            setupFee: 75,
            hex: 'rgba(255, 105, 180, 0.7)',
            category: 'transparent'
        },
        {
            id: 'trans-blue',
            name: 'Transparent Blue (UM55653)',
            price: 0.26,
            setupFee: 75,
            hex: 'rgba(30, 144, 255, 0.7)',
            category: 'transparent'
        },
        {
            id: 'trans-purple',
            name: 'Transparent Purple (UM55094)',
            price: 0.26,
            setupFee: 75,
            hex: 'rgba(128, 0, 128, 0.7)',
            category: 'transparent'
        },
        {
            id: 'trans-green',
            name: 'Transparent Green (UM66387)',
            price: 0.26,
            setupFee: 75,
            hex: 'rgba(50, 205, 50, 0.7)',
            category: 'transparent'
        },
        {
            id: 'marble',
            name: 'Marble Effect',
            price: 0.40,
            setupFee: 75,
            hex: 'linear-gradient(45deg, #111, #e60000)',
            category: 'marble'
        }
    ],
    labels: [
        {
            id: 'plain-white',
            name: 'Plain White',
            price: 0
        },
        {
            id: 'full-color',
            name: 'Full Color Printed',
            price: 120
        }
    ],
    sleeves: [
        {
            id: 'disco',
            name: 'White Disco Bag',
            price: 0
        },
        {
            id: 'printed-spine',
            name: 'Printed Spine Jacket',
            price: 450
        },
        {
            id: 'gatefold',
            name: 'Gatefold Jacket',
            price: 850
        }
    ],
    testPress: [
        {
            id: 'none',
            name: 'None',
            price: 0
        },
        {
            id: '5-tp',
            name: '5 Test Pressings',
            price: 150
        },
        {
            id: '10-tp',
            name: '10 Test Pressings',
            price: 250
        }
    ]
};
function CustomizeContent() {
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const pkgId = searchParams.get('pkg');
    const [selections, setSelections] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        weight: '140g',
        colorCategory: 'standard',
        color: 'black',
        label: 'plain-white',
        sleeve: 'disco',
        includeTestPressing: false,
        extraTestPressingQty: 0,
        quantity: 300
    });
    // Mock starting prices based on package ID (replace with better logic later if needed)
    const getBasePrice = (id)=>{
        switch(id){
            case 'white-label':
                return 762;
            case 'band':
                return 1032;
            case 'gatefold':
                return 2869;
            case 'double-gatefold':
                return 4199;
            default:
                return 762; // fallback
        }
    };
    const basePrice = getBasePrice(pkgId);
    const calculateTotal = ()=>{
        let total = basePrice;
        // Per-unit additions (Vinyl Weight)
        const weightOption = options.weights.find((w)=>w.id === selections.weight);
        if (weightOption) {
            total += weightOption.pricePerUnit * selections.quantity;
            // Rule: 180g setup fee if < 300 copies
            if (selections.weight === '180g' && selections.quantity < 300) {
                total += 100;
            }
        }
        // Per-unit additions (Vinyl Color) + Setup Fee
        const colorOption = options.colors.find((c)=>c.id === selections.color);
        if (colorOption) {
            total += colorOption.price * selections.quantity;
            if (colorOption.setupFee) {
                total += colorOption.setupFee;
            }
        }
        total += options.labels.find((l)=>l.id === selections.label)?.price || 0;
        total += options.sleeves.find((s)=>s.id === selections.sleeve)?.price || 0;
        // Extra Test Pressings (Mock price: £25 per extra unit)
        if (selections.includeTestPressing && selections.extraTestPressingQty > 0) {
            total += selections.extraTestPressingQty * 25;
        }
        // Quantity multiplier mock logic
        if (selections.quantity > 300) {
            // Rough estimate: adds cost for extra copies above base
            total += (selections.quantity - 300) * 2;
        }
        return Math.round(total);
    };
    const handleSelection = (category, value)=>{
        setSelections((prev)=>{
            const newSelections = {
                ...prev,
                [category]: value
            };
            // Rule: 180g and Ecovin are ONLY available in Black logic
            if (category === 'weight' && (value === '180g' || value === 'ecovin')) {
                newSelections.color = 'black';
                newSelections.colorCategory = 'standard';
            }
            // If changing category, reset specific color
            if (category === 'colorCategory') {
                const firstInNewCat = options.colors.find((c)=>c.category === value);
                if (firstInNewCat) {
                    newSelections.color = firstInNewCat.id;
                }
            }
            return newSelections;
        });
    };
    const colorCategories = [
        {
            id: 'standard',
            label: 'Standard Black'
        },
        {
            id: 'solid',
            label: 'Solid Colour'
        },
        {
            id: 'transparent',
            label: 'Transparent Colour'
        },
        {
            id: 'marble',
            label: 'Marble'
        },
        {
            id: 'other',
            label: 'Other Colour'
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col lg:flex-row gap-12 max-w-7xl mx-auto",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 lg:max-w-md",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "sticky top-24 glass-panel p-8 rounded-2xl aspect-square flex items-center justify-center relative overflow-hidden",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `w-64 h-64 rounded-full shadow-2xl relative animate-spin-slow`,
                            style: {
                                background: options.colors.find((c)=>c.id === selections.color)?.id === 'black' ? '#111' : options.colors.find((c)=>c.id === selections.color)?.hex,
                                boxShadow: '0 0 50px rgba(0,0,0,0.5), inset 0 0 20px rgba(255,255,255,0.1)'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white rounded-full flex items-center justify-center text-xs text-black font-bold uppercase tracking-widest text-center p-2 shadow-inner",
                                    children: options.labels.find((l)=>l.id === selections.label)?.name
                                }, void 0, false, {
                                    fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                    lineNumber: 161,
                                    columnNumber: 25
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-black rounded-full"
                                }, void 0, false, {
                                    fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                    lineNumber: 165,
                                    columnNumber: 25
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                            lineNumber: 153,
                            columnNumber: 21
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute bottom-4 left-0 w-full text-center text-sm text-muted",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Live Preview"
                            }, void 0, false, {
                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                lineNumber: 169,
                                columnNumber: 25
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                            lineNumber: 168,
                            columnNumber: 21
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                    lineNumber: 151,
                    columnNumber: 17
                }, this)
            }, void 0, false, {
                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                lineNumber: 150,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "h2 mb-2",
                        children: "Fine Tune Your Order"
                    }, void 0, false, {
                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                        lineNumber: 176,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-muted mb-8",
                        children: [
                            "Base Package: ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-primary font-semibold uppercase",
                                children: pkgId || 'Standard 12"'
                            }, void 0, false, {
                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                lineNumber: 177,
                                columnNumber: 62
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                        lineNumber: 177,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "mb-10",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-lg font-bold mb-4 flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-6 h-6 rounded-full bg-primary text-black text-xs flex items-center justify-center",
                                        children: "1"
                                    }, void 0, false, {
                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                        lineNumber: 182,
                                        columnNumber: 25
                                    }, this),
                                    "Quantity"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                lineNumber: 181,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "glass-panel p-6 rounded-xl",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "range",
                                        min: "100",
                                        max: "1000",
                                        step: "50",
                                        value: selections.quantity,
                                        onChange: (e)=>handleSelection('quantity', parseInt(e.target.value)),
                                        className: "w-full accent-primary h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer mb-4"
                                    }, void 0, false, {
                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                        lineNumber: 186,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex justify-between items-center",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-muted text-sm",
                                                children: "Min: 100"
                                            }, void 0, false, {
                                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                lineNumber: 196,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-2xl font-bold",
                                                children: [
                                                    selections.quantity,
                                                    " ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-sm font-normal text-muted",
                                                        children: "copies"
                                                    }, void 0, false, {
                                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                        lineNumber: 197,
                                                        columnNumber: 88
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                lineNumber: 197,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-muted text-sm",
                                                children: "Max: 1000"
                                            }, void 0, false, {
                                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                lineNumber: 198,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                        lineNumber: 195,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                lineNumber: 185,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                        lineNumber: 180,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "mb-10",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-lg font-bold mb-4 flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-6 h-6 rounded-full bg-primary text-black text-xs flex items-center justify-center",
                                        children: "2"
                                    }, void 0, false, {
                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                        lineNumber: 206,
                                        columnNumber: 25
                                    }, this),
                                    "Vinyl Weight"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                lineNumber: 205,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-2 gap-4",
                                children: options.weights.map((weight)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>handleSelection('weight', weight.id),
                                        className: `p-4 rounded-xl border transition-all text-center flex flex-col items-center gap-2 ${selections.weight === weight.id ? 'border-primary bg-white/5' : 'border-neutral-800 hover:border-neutral-600'}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-bold text-lg",
                                                children: weight.name
                                            }, void 0, false, {
                                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                lineNumber: 216,
                                                columnNumber: 33
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs text-muted text-center leading-tight",
                                                children: [
                                                    weight.pricePerUnit > 0 ? `+£${weight.pricePerUnit}/unit` : 'Standard',
                                                    weight.id === '180g' && selections.quantity < 300 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "block text-[10px] text-amber-500 mt-1",
                                                        children: "+£100 setup (<300 qty)"
                                                    }, void 0, false, {
                                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                        lineNumber: 220,
                                                        columnNumber: 41
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                lineNumber: 217,
                                                columnNumber: 33
                                            }, this)
                                        ]
                                    }, weight.id, true, {
                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                        lineNumber: 211,
                                        columnNumber: 29
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                lineNumber: 209,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                        lineNumber: 204,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "mb-10",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-lg font-bold mb-4 flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-6 h-6 rounded-full bg-primary text-black text-xs flex items-center justify-center",
                                        children: "3"
                                    }, void 0, false, {
                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                        lineNumber: 231,
                                        columnNumber: 25
                                    }, this),
                                    "Vinyl Color"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                lineNumber: 230,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-2 mb-6 overflow-x-auto pb-2 no-scrollbar",
                                children: colorCategories.map((cat)=>{
                                    const isWeightRestricted = (selections.weight === '180g' || selections.weight === 'ecovin') && cat.id !== 'standard';
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        disabled: isWeightRestricted,
                                        onClick: ()=>handleSelection('colorCategory', cat.id),
                                        className: `px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all border
                                        ${selections.colorCategory === cat.id ? 'bg-primary text-black border-primary' : 'bg-transparent text-muted border-neutral-800 hover:border-neutral-600'}
                                        ${isWeightRestricted ? 'opacity-30 cursor-not-allowed' : ''}
                                    `,
                                        children: cat.label
                                    }, cat.id, false, {
                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                        lineNumber: 240,
                                        columnNumber: 33
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                lineNumber: 236,
                                columnNumber: 21
                            }, this),
                            selections.colorCategory === 'other' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "glass-panel p-6 rounded-xl border border-neutral-800",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                        className: "font-bold text-lg mb-2",
                                        children: "Bespoke & Extensive Color Range"
                                    }, void 0, false, {
                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                        lineNumber: 257,
                                        columnNumber: 29
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-muted leading-relaxed",
                                        children: [
                                            "We work with Colloids to provide a range of standard and bespoke colours. A sample of our standard colours are shown here. 200 other colours are available, but may have an additional cost depending on selection and volume. We can also create bespoke colours, subject to volumes. Please contact us on ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: "mailto:sales@seabassvinyl.com",
                                                className: "text-primary hover:underline",
                                                children: "sales@seabassvinyl.com"
                                            }, void 0, false, {
                                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                lineNumber: 259,
                                                columnNumber: 333
                                            }, this),
                                            " for further details."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                        lineNumber: 258,
                                        columnNumber: 29
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                lineNumber: 256,
                                columnNumber: 25
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    selections.colorCategory === 'marble' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "glass-panel p-6 rounded-xl border border-neutral-800 mb-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: "font-bold text-lg mb-2",
                                                children: "Marble & Splatter Effects"
                                            }, void 0, false, {
                                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                lineNumber: 266,
                                                columnNumber: 37
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-muted leading-relaxed",
                                                children: [
                                                    "We offer marbling effect, and our creative team are always happy to work on custom designs and patterns. We can’t currently offer splatter effect. We are working with Pheenix Alpha to be one of the first pressing plant to prototype their splatter modification when it is available. Please contact us on ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        href: "mailto:sales@seabassvinyl.com",
                                                        className: "text-primary hover:underline",
                                                        children: "sales@seabassvinyl.com"
                                                    }, void 0, false, {
                                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                        lineNumber: 268,
                                                        columnNumber: 344
                                                    }, this),
                                                    " for further details."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                lineNumber: 267,
                                                columnNumber: 37
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                        lineNumber: 265,
                                        columnNumber: 33
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-2 sm:grid-cols-4 gap-4",
                                        children: options.colors.filter((c)=>c.category === selections.colorCategory).map((color)=>{
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>handleSelection('color', color.id),
                                                className: `p-4 rounded-xl border transition-all text-center flex flex-col items-center gap-3 
                                                    ${selections.color === color.id ? 'border-primary bg-white/5' : 'border-neutral-800 hover:border-neutral-600'}
                                                `,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "w-12 h-12 rounded-full border border-white/10 shadow-lg",
                                                        style: {
                                                            background: color.id === 'black' ? '#111' : color.hex
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                        lineNumber: 284,
                                                        columnNumber: 49
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-sm font-medium",
                                                        children: color.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                        lineNumber: 288,
                                                        columnNumber: 49
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs text-muted text-center leading-tight",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                            children: [
                                                                color.price > 0 ? `+£${color.price}/unit` : 'Incl.',
                                                                color.setupFee && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "block text-[10px] opacity-70",
                                                                    children: [
                                                                        "+£",
                                                                        color.setupFee,
                                                                        " setup"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                                    lineNumber: 292,
                                                                    columnNumber: 76
                                                                }, this)
                                                            ]
                                                        }, void 0, true)
                                                    }, void 0, false, {
                                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                        lineNumber: 289,
                                                        columnNumber: 49
                                                    }, this)
                                                ]
                                            }, color.id, true, {
                                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                lineNumber: 277,
                                                columnNumber: 45
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                        lineNumber: 272,
                                        columnNumber: 29
                                    }, this)
                                ]
                            }, void 0, true)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                        lineNumber: 229,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "mb-10",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-lg font-bold mb-4 flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-6 h-6 rounded-full bg-primary text-black text-xs flex items-center justify-center",
                                        children: "4"
                                    }, void 0, false, {
                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                        lineNumber: 306,
                                        columnNumber: 25
                                    }, this),
                                    "Packaging"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                lineNumber: 305,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "glass-panel p-4 rounded-xl flex justify-between items-center group cursor-pointer",
                                        onClick: ()=>{
                                            // Toggle mock
                                            const next = selections.label === 'plain-white' ? 'full-color' : 'plain-white';
                                            handleSelection('label', next);
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-medium",
                                                children: "Center Labels"
                                            }, void 0, false, {
                                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                lineNumber: 318,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-primary",
                                                children: options.labels.find((l)=>l.id === selections.label)?.name
                                            }, void 0, false, {
                                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                lineNumber: 319,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                        lineNumber: 311,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 md:grid-cols-3 gap-3",
                                        children: options.sleeves.map((sleeve)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>handleSelection('sleeve', sleeve.id),
                                                className: `p-4 rounded-xl border text-sm text-left transition-all ${selections.sleeve === sleeve.id ? 'border-primary bg-white/5' : 'border-neutral-800'}`,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "font-bold mb-1",
                                                        children: sleeve.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                        lineNumber: 330,
                                                        columnNumber: 37
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-xs text-muted",
                                                        children: sleeve.price > 0 ? `+£${sleeve.price}` : 'Incl.'
                                                    }, void 0, false, {
                                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                        lineNumber: 331,
                                                        columnNumber: 37
                                                    }, this)
                                                ]
                                            }, sleeve.id, true, {
                                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                lineNumber: 325,
                                                columnNumber: 33
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                        lineNumber: 323,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                lineNumber: 309,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                        lineNumber: 304,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "mb-10",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-lg font-bold mb-4 flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-6 h-6 rounded-full bg-primary text-black text-xs flex items-center justify-center",
                                        children: "5"
                                    }, void 0, false, {
                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                        lineNumber: 341,
                                        columnNumber: 25
                                    }, this),
                                    "Test Pressing"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                lineNumber: 340,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "glass-panel p-6 rounded-xl",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "font-medium mb-4",
                                        children: "5 test copies are included in your package - do you want any further copies?"
                                    }, void 0, false, {
                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                        lineNumber: 345,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex gap-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>handleSelection('includeTestPressing', true),
                                                        className: `px-6 py-2 rounded-full border transition-all ${selections.includeTestPressing ? 'bg-primary text-black border-primary' : 'border-neutral-800 hover:border-neutral-600'}`,
                                                        children: "Yes"
                                                    }, void 0, false, {
                                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                        lineNumber: 349,
                                                        columnNumber: 33
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>{
                                                            handleSelection('includeTestPressing', false);
                                                            handleSelection('extraTestPressingQty', 0);
                                                        },
                                                        className: `px-6 py-2 rounded-full border transition-all ${!selections.includeTestPressing ? 'bg-white/10 border-transparent' : 'border-neutral-800 hover:border-neutral-600'}`,
                                                        children: "No"
                                                    }, void 0, false, {
                                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                        lineNumber: 355,
                                                        columnNumber: 33
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                lineNumber: 348,
                                                columnNumber: 29
                                            }, this),
                                            selections.includeTestPressing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-3 animate-fade-in-right",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "number",
                                                        min: "1",
                                                        max: "50",
                                                        value: selections.extraTestPressingQty || '',
                                                        onChange: (e)=>handleSelection('extraTestPressingQty', Math.max(0, parseInt(e.target.value) || 0)),
                                                        className: "w-20 bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-2 text-center focus:border-primary outline-none",
                                                        placeholder: "Qty"
                                                    }, void 0, false, {
                                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                        lineNumber: 368,
                                                        columnNumber: 37
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-sm text-muted",
                                                        children: "extra copies (+£25/ea)"
                                                    }, void 0, false, {
                                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                        lineNumber: 377,
                                                        columnNumber: 37
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                lineNumber: 367,
                                                columnNumber: 33
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                        lineNumber: 347,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                lineNumber: 344,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                        lineNumber: 339,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sticky bottom-4 glass-panel p-6 rounded-2xl shadow-glow-lg border-t border-primary/20 backdrop-blur-xl",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between items-end mb-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-muted mb-1",
                                                children: "Estimated Total"
                                            }, void 0, false, {
                                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                lineNumber: 388,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-3xl font-bold tracking-tight",
                                                children: [
                                                    "£",
                                                    calculateTotal().toLocaleString()
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                                lineNumber: 389,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                        lineNumber: 387,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-right text-xs text-muted",
                                        children: "excl. VAT & Shipping"
                                    }, void 0, false, {
                                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                        lineNumber: 391,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                lineNumber: 386,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "btn btn-primary w-full text-lg",
                                children: "Proceed to Upload"
                            }, void 0, false, {
                                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                                lineNumber: 395,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                        lineNumber: 385,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                lineNumber: 175,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
        lineNumber: 148,
        columnNumber: 9
    }, this);
}
function CustomizePage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "min-h-screen pt-24 pb-24 relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed top-0 left-0 w-full h-full z-[-1] pointer-events-none",
                style: {
                    background: `
            radial-gradient(circle at 80% 20%, rgba(255, 107, 0, 0.05) 0%, transparent 40%),
            linear-gradient(to bottom, #111 0%, #0d0d0d 100%)
          `
                }
            }, void 0, false, {
                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                lineNumber: 408,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "container",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/order/package",
                        className: "inline-flex items-center text-sm text-muted hover:text-white mb-8 transition-colors",
                        children: "← Back to Packages"
                    }, void 0, false, {
                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                        lineNumber: 419,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Suspense"], {
                        fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-center p-12",
                            children: "Loading options..."
                        }, void 0, false, {
                            fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                            lineNumber: 422,
                            columnNumber: 37
                        }, void 0),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$App__dummy$2f$WeeApp$2f$apps$2f$vinyl$2d$order$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(CustomizeContent, {}, void 0, false, {
                            fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                            lineNumber: 423,
                            columnNumber: 21
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                        lineNumber: 422,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
                lineNumber: 418,
                columnNumber: 13
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/App dummy/WeeApp/apps/vinyl-order/src/app/order/customize/page.tsx",
        lineNumber: 406,
        columnNumber: 9
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__cf79148f._.js.map