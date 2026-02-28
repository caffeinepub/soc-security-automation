import { ArrowDown, Terminal, Zap } from 'lucide-react';

export default function Hero() {
  const handleCTAClick = () => {
    const el = document.getElementById('getting-started');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/generated/hero-banner.dim_1400x600.png')" }}
      />

      {/* Dark overlay with grid */}
      <div className="absolute inset-0 bg-cyber-darker/80 grid-bg" />

      {/* Scan line effect */}
      <div className="absolute inset-0 scan-line opacity-30 pointer-events-none" />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyber-darker/60 via-transparent to-cyber-darker" />
      <div className="absolute inset-0 bg-gradient-to-r from-cyber-darker/40 via-transparent to-cyber-darker/40" />

      {/* Animated corner accents */}
      <div className="absolute top-20 left-8 w-16 h-16 border-l-2 border-t-2 border-neon-green opacity-40" />
      <div className="absolute top-20 right-8 w-16 h-16 border-r-2 border-t-2 border-neon-green opacity-40" />
      <div className="absolute bottom-20 left-8 w-16 h-16 border-l-2 border-b-2 border-neon-cyan opacity-40" />
      <div className="absolute bottom-20 right-8 w-16 h-16 border-r-2 border-b-2 border-neon-cyan opacity-40" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 border border-neon-green/40 bg-neon-green/5 rounded-none">
          <Terminal className="w-3.5 h-3.5 text-neon-green" />
          <span className="font-mono text-xs text-neon-green tracking-widest uppercase">
            Python · SOC Operations · Security Automation
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl tracking-tight mb-6 leading-none">
          <span className="block text-foreground">SOC</span>
          <span className="block neon-text">Automation</span>
          <span className="block text-foreground">Hub</span>
        </h1>

        {/* Tagline */}
        <p className="text-lg sm:text-xl text-cyber-muted max-w-2xl mx-auto mb-4 font-medium tracking-wide leading-relaxed">
          A comprehensive Python-based security automation toolkit for{' '}
          <span className="text-neon-cyan font-semibold">Security Operations Centers</span>.
          Automate threat detection, enrichment, response, and reporting.
        </p>

        {/* Stats row */}
        <div className="flex flex-wrap justify-center gap-6 mb-10 text-sm font-mono">
          {[
            { label: 'Modules', value: '6' },
            { label: 'Integrations', value: '3+' },
            { label: 'Automation Scripts', value: '4' },
            { label: 'Response Actions', value: '5+' },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-neon-green" />
              <span className="text-neon-green font-bold">{stat.value}</span>
              <span className="text-cyber-muted">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={handleCTAClick}
            className="group relative px-8 py-3 bg-neon-green text-cyber-darker font-bold tracking-widest uppercase text-sm transition-all duration-300 hover:bg-neon-green/90 glow-green"
          >
            <span className="relative z-10">Get Started</span>
          </button>
          <button
            onClick={() => {
              const el = document.getElementById('modules');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-3 border border-neon-cyan/60 text-neon-cyan font-bold tracking-widest uppercase text-sm hover:bg-neon-cyan/10 transition-all duration-300"
          >
            Explore Modules
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cyber-muted animate-bounce">
          <span className="font-mono text-xs tracking-widest">SCROLL</span>
          <ArrowDown className="w-4 h-4" />
        </div>
      </div>
    </section>
  );
}
