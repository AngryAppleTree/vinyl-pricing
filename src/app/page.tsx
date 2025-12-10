import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {/* Background Ambience */}
      <div
        className="absolute top-0 left-0 w-full h-full z-0 opacity-40 pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 10% 20%, rgba(139, 92, 246, 0.15) 0%, transparent 40%),
            radial-gradient(circle at 90% 80%, rgba(139, 92, 246, 0.1) 0%, transparent 40%)
          `
        }}
      />

      <div className="container relative z-10 flex flex-col items-center text-center">
        <div className="animate-fade-in">
          <span className="text-secondary text-sm font-bold tracking-widest uppercase mb-4 block" style={{ color: 'var(--color-primary)' }}>
            Premium Vinyl Pressing
          </span>
          <h1 className="h1 text-gradient max-w-4xl mx-auto">
            Use our online form to calculate the price of your project.
          </h1>
          <p className="p-lead mx-auto mb-10 animate-fade-in-delay-1">
            Industry-leading quality, eco-conscious materials, and a seamless ordering experience.
            Configure your release in minutes.
          </p>

          <div className="flex gap-4 justify-center mt-8">
            <Link href="/order/package" className="btn btn-primary">
              Start Your Order
            </Link>
            <button className="btn btn-secondary">
              View Price List
            </button>
          </div>
        </div>
      </div>

      {/* Footer / Copyright subtle */}
      <div className="absolute bottom-8 text-center w-full text-xs text-muted opacity-50">
        &copy; {new Date().getFullYear()} Seabass Vinyl. All rights reserved.
      </div>
    </main>
  );
}
