'use client';

import React from 'react';
import Link from 'next/link';
import PackageCard from '@/components/PackageCard';

export default function PackageSelectionPage() {
    const handleSelectPackage = (pkgId: string) => {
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

    return (
        <main className="min-h-screen p-8 pt-24 pb-24 relative">
            {/* Background Glow */}
            <div
                className="fixed top-0 left-0 w-full h-full z-[-1] pointer-events-none"
                style={{
                    background: `radial-gradient(circle at 50% 10%, rgba(25, 25, 25, 1) 0%, rgba(17, 17, 17, 1) 100%)`
                }}
            />

            <div className="container">
                {/* Progress / Navigation Header */}
                <div className="mb-12 flex flex-col items-center text-center">
                    <Link href="/" className="text-sm text-muted hover:text-white mb-6 transition-colors">
                        ← Back to Home
                    </Link>
                    <span className="text-primary text-xs font-bold tracking-widest uppercase mb-2">Step 1 of 3</span>
                    <h1 className="h1">Select Your Package</h1>
                    <p className="p-lead">
                        Choose a starting point for your project. You can customize colors, packaging, and extras in the next step.
                    </p>
                </div>

                {/* Packages Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-[1400px] mx-auto">
                    {packages.map((pkg) => (
                        <PackageCard
                            key={pkg.id}
                            title={pkg.title}
                            description={pkg.description}
                            priceStart={pkg.priceStart}
                            features={pkg.features}
                            onSelect={() => handleSelectPackage(pkg.id)}
                            recommended={pkg.recommended}
                        />
                    ))}
                </div>
            </div>
        </main>
    );
}
