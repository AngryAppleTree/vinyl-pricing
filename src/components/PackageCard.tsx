import React from 'react';

interface PackageCardProps {
    title: string;
    description: string;
    priceStart: string;
    features: string[];
    onSelect: () => void;
    recommended?: boolean;
}

const PackageCard: React.FC<PackageCardProps> = ({
    title,
    description,
    priceStart,
    features,
    onSelect,
    recommended = false
}) => {
    return (
        <div
            className={`glass-panel p-6 flex flex-col h-full relative transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-lg ${recommended ? 'border-primary' : ''}`}
            style={{
                borderRadius: 'var(--radius-lg)',
                border: recommended ? '1px solid var(--color-primary)' : '1px solid var(--color-border)',
                background: recommended ? 'rgba(139, 92, 246, 0.05)' : 'var(--color-bg-card)'
            }}
        >
            {recommended && (
                <span
                    style={{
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
                    }}
                >
                    Most Popular
                </span>
            )}

            <h3 className="h2" style={{ fontSize: '1.75rem', marginBottom: '8px' }}>{title}</h3>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '24px', flexGrow: 0 }}>
                {description}
            </p>

            <div style={{ marginBottom: '24px', flexGrow: 1 }}>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {features.map((feature, i) => (
                        <li key={i} style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', color: '#ddd' }}>
                            <span style={{ color: 'var(--color-primary)', marginRight: '10px', fontSize: '1.2em' }}>•</span>
                            {feature}
                        </li>
                    ))}
                </ul>
            </div>

            <div style={{ marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px' }}>
                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '4px' }}>
                    Price from
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <span style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em', color: 'white' }}>
                        {priceStart}
                    </span>
                    <button
                        onClick={onSelect}
                        className={`btn ${recommended ? 'btn-primary' : 'btn-secondary'}`}
                        style={{ padding: '12px 24px', fontSize: '0.9rem', width: '100%' }}
                    >
                        Select Package
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PackageCard;
