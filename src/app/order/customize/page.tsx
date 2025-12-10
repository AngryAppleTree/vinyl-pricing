'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

// Mock Data (To be replaced with PDF data)
const options = {
    weights: [
        { id: '140g', name: 'Standard 140g', pricePerUnit: 0 },
        { id: '180g', name: 'Heavyweight 180g', pricePerUnit: 0.25 },
        { id: 'ecovin', name: 'Ecovin (Eco-Friendly)', pricePerUnit: 0.55 },
    ],
    colors: [
        { id: 'black', name: 'Standard Black', price: 0, hex: '#111', category: 'standard' },
        { id: 'white', name: 'White (UM0001)', price: 0.26, setupFee: 75, hex: '#FFFFFF', category: 'solid' },
        { id: 'yellow', name: 'Yellow (UM1946)', price: 0.26, setupFee: 75, hex: '#FFD700', category: 'solid' },
        { id: 'red', name: 'Red (UM33180)', price: 0.26, setupFee: 75, hex: '#DC143C', category: 'solid' },
        { id: 'violet', name: 'Violet (UM55652)', price: 0.26, setupFee: 75, hex: '#8A2BE2', category: 'solid' },
        { id: 'orange', name: 'Orange (UM2345)', price: 0.26, setupFee: 75, hex: '#FF8C00', category: 'solid' },
        { id: 'pink', name: 'Pink (UM3363)', price: 0.26, setupFee: 75, hex: '#FF69B4', category: 'solid' },
        { id: 'blue', name: 'Blue (UM55653)', price: 0.26, setupFee: 75, hex: '#1E90FF', category: 'solid' },
        { id: 'brown', name: 'Brown (UM8018)', price: 0.26, setupFee: 75, hex: '#8B4513', category: 'solid' },
        { id: 'green', name: 'Green (UM66387)', price: 0.26, setupFee: 75, hex: '#32CD32', category: 'solid' },
        { id: 'trans-red', name: 'Transparent Red (UM33180)', price: 0.26, setupFee: 75, hex: 'rgba(220, 20, 60, 0.7)', category: 'transparent' },
        { id: 'trans-violet', name: 'Transparent Violet (UM55652)', price: 0.26, setupFee: 75, hex: 'rgba(138, 43, 226, 0.7)', category: 'transparent' },
        { id: 'trans-orange', name: 'Transparent Orange (UM2345)', price: 0.26, setupFee: 75, hex: 'rgba(255, 140, 0, 0.7)', category: 'transparent' },
        { id: 'trans-pink', name: 'Transparent Pink (UM3363)', price: 0.26, setupFee: 75, hex: 'rgba(255, 105, 180, 0.7)', category: 'transparent' },
        { id: 'trans-blue', name: 'Transparent Blue (UM55653)', price: 0.26, setupFee: 75, hex: 'rgba(30, 144, 255, 0.7)', category: 'transparent' },
        { id: 'trans-purple', name: 'Transparent Purple (UM55094)', price: 0.26, setupFee: 75, hex: 'rgba(128, 0, 128, 0.7)', category: 'transparent' },
        { id: 'trans-green', name: 'Transparent Green (UM66387)', price: 0.26, setupFee: 75, hex: 'rgba(50, 205, 50, 0.7)', category: 'transparent' },
        { id: 'marble', name: 'Marble Effect', price: 0.40, setupFee: 75, hex: 'linear-gradient(45deg, #111, #e60000)', category: 'marble' },
    ],
    labels: [
        { id: 'plain-white', name: 'Plain White', price: 0 },
        { id: 'full-color', name: 'Full Color Printed', price: 120 },
    ],
    sleeves: [
        { id: 'disco', name: 'White Disco Bag', price: 0 },
        { id: 'printed-spine', name: 'Printed Spine Jacket', price: 450 },
        { id: 'gatefold', name: 'Gatefold Jacket', price: 850 },
    ],
    testPress: [
        { id: 'none', name: 'None', price: 0 },
        { id: '5-tp', name: '5 Test Pressings', price: 150 },
        { id: '10-tp', name: '10 Test Pressings', price: 250 },
    ]
};

function CustomizeContent() {
    const searchParams = useSearchParams();
    const pkgId = searchParams.get('pkg');

    const [selections, setSelections] = useState({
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
    const getBasePrice = (id: string | null) => {
        switch (id) {
            case 'white-label': return 762;
            case 'band': return 1032;
            case 'gatefold': return 2869;
            case 'double-gatefold': return 4199;
            default: return 762; // fallback
        }
    };

    const basePrice = getBasePrice(pkgId);

    const calculateTotal = () => {
        let total = basePrice;

        // Per-unit additions (Vinyl Weight)
        const weightOption = options.weights.find(w => w.id === selections.weight);
        if (weightOption) {
            total += weightOption.pricePerUnit * selections.quantity;

            // Rule: 180g setup fee if < 300 copies
            if (selections.weight === '180g' && selections.quantity < 300) {
                total += 100;
            }
        }

        // Per-unit additions (Vinyl Color) + Setup Fee
        const colorOption = options.colors.find(c => c.id === selections.color);
        if (colorOption) {
            total += colorOption.price * selections.quantity;
            if (colorOption.setupFee) {
                total += colorOption.setupFee;
            }
        }

        total += options.labels.find(l => l.id === selections.label)?.price || 0;
        total += options.sleeves.find(s => s.id === selections.sleeve)?.price || 0;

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

    const handleSelection = (category: string, value: string) => {
        setSelections(prev => {
            const newSelections = { ...prev, [category]: value };

            // Rule: 180g and Ecovin are ONLY available in Black logic
            if (category === 'weight' && (value === '180g' || value === 'ecovin')) {
                newSelections.color = 'black';
                newSelections.colorCategory = 'standard';
            }

            // If changing category, reset specific color
            if (category === 'colorCategory') {
                const firstInNewCat = options.colors.find(c => c.category === value);
                if (firstInNewCat) {
                    newSelections.color = firstInNewCat.id;
                }
            }

            return newSelections;
        });
    };

    const colorCategories = [
        { id: 'standard', label: 'Standard Black' },
        { id: 'solid', label: 'Solid Colour' },
        { id: 'transparent', label: 'Transparent Colour' },
        { id: 'marble', label: 'Marble' },
        { id: 'other', label: 'Other Colour' },
    ];

    return (
        <div className="flex flex-col lg:flex-row gap-12 max-w-7xl mx-auto">
            {/* Visual Preview Section (Left/Top) */}
            <div className="flex-1 lg:max-w-md">
                <div className="sticky top-24 glass-panel p-8 rounded-2xl aspect-square flex items-center justify-center relative overflow-hidden">
                    {/* Animated Record Preview */}
                    <div className={`w-64 h-64 rounded-full shadow-2xl relative animate-spin-slow`}
                        style={{
                            background: options.colors.find(c => c.id === selections.color)?.id === 'black'
                                ? '#111'
                                : options.colors.find(c => c.id === selections.color)?.hex,
                            boxShadow: '0 0 50px rgba(0,0,0,0.5), inset 0 0 20px rgba(255,255,255,0.1)'
                        }}>
                        {/* Label */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white rounded-full flex items-center justify-center text-xs text-black font-bold uppercase tracking-widest text-center p-2 shadow-inner">
                            {options.labels.find(l => l.id === selections.label)?.name}
                        </div>
                        {/* Center Hole */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-black rounded-full"></div>
                    </div>

                    <div className="absolute bottom-4 left-0 w-full text-center text-sm text-muted">
                        <p>Live Preview</p>
                    </div>
                </div>
            </div>

            {/* Configuration Form (Right) */}
            <div className="flex-1">
                <h1 className="h2 mb-2">Fine Tune Your Order</h1>
                <p className="text-muted mb-8">Base Package: <span className="text-primary font-semibold uppercase">{pkgId || 'Standard 12"'}</span></p>

                {/* Quantity */}
                <section className="mb-10">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-primary text-black text-xs flex items-center justify-center">1</span>
                        Quantity
                    </h3>
                    <div className="glass-panel p-6 rounded-xl">
                        <input
                            type="range"
                            min="100"
                            max="1000"
                            step="50"
                            value={selections.quantity}
                            onChange={(e) => handleSelection('quantity', parseInt(e.target.value) as any)}
                            className="w-full accent-primary h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer mb-4"
                        />
                        <div className="flex justify-between items-center">
                            <span className="text-muted text-sm">Min: 100</span>
                            <span className="text-2xl font-bold">{selections.quantity} <span className="text-sm font-normal text-muted">copies</span></span>
                            <span className="text-muted text-sm">Max: 1000</span>
                        </div>
                    </div>
                </section>

                {/* Vinyl Weight */}
                <section className="mb-10">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-primary text-black text-xs flex items-center justify-center">2</span>
                        Vinyl Weight
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                        {options.weights.map(weight => (
                            <button
                                key={weight.id}
                                onClick={() => handleSelection('weight', weight.id)}
                                className={`p-4 rounded-xl border transition-all text-center flex flex-col items-center gap-2 ${selections.weight === weight.id ? 'border-primary bg-white/5' : 'border-neutral-800 hover:border-neutral-600'}`}
                            >
                                <span className="font-bold text-lg">{weight.name}</span>
                                <span className="text-xs text-muted text-center leading-tight">
                                    {weight.pricePerUnit > 0 ? `+£${weight.pricePerUnit}/unit` : 'Standard'}
                                    {weight.id === '180g' && selections.quantity < 300 &&
                                        <span className="block text-[10px] text-amber-500 mt-1">+£100 setup (&lt;300 qty)</span>
                                    }
                                </span>
                            </button>
                        ))}
                    </div>
                </section>

                {/* Colors */}
                <section className="mb-10">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-primary text-black text-xs flex items-center justify-center">3</span>
                        Vinyl Color
                    </h3>

                    {/* Category Tabs */}
                    <div className="flex gap-2 mb-6 overflow-x-auto pb-2 no-scrollbar">
                        {colorCategories.map(cat => {
                            const isWeightRestricted = (selections.weight === '180g' || selections.weight === 'ecovin') && cat.id !== 'standard';
                            return (
                                <button
                                    key={cat.id}
                                    disabled={isWeightRestricted}
                                    onClick={() => handleSelection('colorCategory', cat.id)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all border
                                        ${selections.colorCategory === cat.id ? 'bg-primary text-black border-primary' : 'bg-transparent text-muted border-neutral-800 hover:border-neutral-600'}
                                        ${isWeightRestricted ? 'opacity-30 cursor-not-allowed' : ''}
                                    `}
                                >
                                    {cat.label}
                                </button>
                            )
                        })}
                    </div>

                    {selections.colorCategory === 'other' ? (
                        <div className="glass-panel p-6 rounded-xl border border-neutral-800">
                            <h4 className="font-bold text-lg mb-2">Bespoke & Extensive Color Range</h4>
                            <p className="text-sm text-muted leading-relaxed">
                                We work with Colloids to provide a range of standard and bespoke colours. A sample of our standard colours are shown here. 200 other colours are available, but may have an additional cost depending on selection and volume. We can also create bespoke colours, subject to volumes. Please contact us on <a href="mailto:sales@seabassvinyl.com" className="text-primary hover:underline">sales@seabassvinyl.com</a> for further details.
                            </p>
                        </div>
                    ) : (
                        <>
                            {selections.colorCategory === 'marble' && (
                                <div className="glass-panel p-6 rounded-xl border border-neutral-800 mb-6">
                                    <h4 className="font-bold text-lg mb-2">Marble & Splatter Effects</h4>
                                    <p className="text-sm text-muted leading-relaxed">
                                        We offer marbling effect, and our creative team are always happy to work on custom designs and patterns. We can’t currently offer splatter effect. We are working with Pheenix Alpha to be one of the first pressing plant to prototype their splatter modification when it is available. Please contact us on <a href="mailto:sales@seabassvinyl.com" className="text-primary hover:underline">sales@seabassvinyl.com</a> for further details.
                                    </p>
                                </div>
                            )}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                {options.colors
                                    .filter(c => c.category === selections.colorCategory)
                                    .map(color => {
                                        return (
                                            <button
                                                key={color.id}
                                                onClick={() => handleSelection('color', color.id)}
                                                className={`p-4 rounded-xl border transition-all text-center flex flex-col items-center gap-3 
                                                    ${selections.color === color.id ? 'border-primary bg-white/5' : 'border-neutral-800 hover:border-neutral-600'}
                                                `}
                                            >
                                                <div
                                                    className="w-12 h-12 rounded-full border border-white/10 shadow-lg"
                                                    style={{ background: color.id === 'black' ? '#111' : color.hex }}
                                                />
                                                <span className="text-sm font-medium">{color.name}</span>
                                                <span className="text-xs text-muted text-center leading-tight">
                                                    <>
                                                        {color.price > 0 ? `+£${color.price}/unit` : 'Incl.'}
                                                        {color.setupFee && <span className="block text-[10px] opacity-70">+£{color.setupFee} setup</span>}
                                                    </>
                                                </span>
                                            </button>
                                        );
                                    })}
                            </div>
                        </>
                    )}
                </section>

                {/* Packaging (Labels & Sleeves) */}
                <section className="mb-10">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-primary text-black text-xs flex items-center justify-center">4</span>
                        Packaging
                    </h3>
                    <div className="space-y-4">
                        {/* Label Selection */}
                        <div className="glass-panel p-4 rounded-xl flex justify-between items-center group cursor-pointer"
                            onClick={() => {
                                // Toggle mock
                                const next = selections.label === 'plain-white' ? 'full-color' : 'plain-white';
                                handleSelection('label', next);
                            }}
                        >
                            <span className="font-medium">Center Labels</span>
                            <span className="text-primary">{options.labels.find(l => l.id === selections.label)?.name}</span>
                        </div>

                        {/* Sleeve Selection */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            {options.sleeves.map(sleeve => (
                                <button
                                    key={sleeve.id}
                                    onClick={() => handleSelection('sleeve', sleeve.id)}
                                    className={`p-4 rounded-xl border text-sm text-left transition-all ${selections.sleeve === sleeve.id ? 'border-primary bg-white/5' : 'border-neutral-800'}`}
                                >
                                    <div className="font-bold mb-1">{sleeve.name}</div>
                                    <div className="text-xs text-muted">{sleeve.price > 0 ? `+£${sleeve.price}` : 'Incl.'}</div>
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Test Pressing */}
                <section className="mb-10">
                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-primary text-black text-xs flex items-center justify-center">5</span>
                        Test Pressing
                    </h3>
                    <div className="glass-panel p-6 rounded-xl">
                        <p className="font-medium mb-4">5 test copies are included in your package - do you want any further copies?</p>

                        <div className="flex items-center gap-6">
                            <div className="flex gap-4">
                                <button
                                    onClick={() => handleSelection('includeTestPressing', true as any)}
                                    className={`px-6 py-2 rounded-full border transition-all ${selections.includeTestPressing ? 'bg-primary text-black border-primary' : 'border-neutral-800 hover:border-neutral-600'}`}
                                >
                                    Yes
                                </button>
                                <button
                                    onClick={() => {
                                        handleSelection('includeTestPressing', false as any);
                                        handleSelection('extraTestPressingQty', 0 as any);
                                    }}
                                    className={`px-6 py-2 rounded-full border transition-all ${!selections.includeTestPressing ? 'bg-white/10 border-transparent' : 'border-neutral-800 hover:border-neutral-600'}`}
                                >
                                    No
                                </button>
                            </div>

                            {selections.includeTestPressing && (
                                <div className="flex items-center gap-3 animate-fade-in-right">
                                    <input
                                        type="number"
                                        min="1"
                                        max="50"
                                        value={selections.extraTestPressingQty || ''}
                                        onChange={(e) => handleSelection('extraTestPressingQty', Math.max(0, parseInt(e.target.value) || 0) as any)}
                                        className="w-20 bg-neutral-900 border border-neutral-700 rounded-lg px-3 py-2 text-center focus:border-primary outline-none"
                                        placeholder="Qty"
                                    />
                                    <span className="text-sm text-muted">extra copies (+£25/ea)</span>
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* Total & Action */}
                <div className="sticky bottom-4 glass-panel p-6 rounded-2xl shadow-glow-lg border-t border-primary/20 backdrop-blur-xl">
                    <div className="flex justify-between items-end mb-4">
                        <div>
                            <p className="text-sm text-muted mb-1">Estimated Total</p>
                            <div className="text-3xl font-bold tracking-tight">£{calculateTotal().toLocaleString()}</div>
                        </div>
                        <div className="text-right text-xs text-muted">
                            excl. VAT & Shipping
                        </div>
                    </div>
                    <button className="btn btn-primary w-full text-lg">
                        Proceed to Upload
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function CustomizePage() {
    return (
        <main className="min-h-screen pt-24 pb-24 relative">
            {/* Background Ambience */}
            <div
                className="fixed top-0 left-0 w-full h-full z-[-1] pointer-events-none"
                style={{
                    background: `
            radial-gradient(circle at 80% 20%, rgba(255, 107, 0, 0.05) 0%, transparent 40%),
            linear-gradient(to bottom, #111 0%, #0d0d0d 100%)
          `
                }}
            />

            <div className="container">
                <Link href="/order/package" className="inline-flex items-center text-sm text-muted hover:text-white mb-8 transition-colors">
                    ← Back to Packages
                </Link>
                <Suspense fallback={<div className="text-center p-12">Loading options...</div>}>
                    <CustomizeContent />
                </Suspense>
            </div>
        </main>
    );
}
