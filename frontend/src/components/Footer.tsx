import { Shield, Heart } from 'lucide-react';
import { SiGithub } from 'react-icons/si';

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'soc-security-automation'
  );

  return (
    <footer className="bg-cyber-darker border-t border-cyber-border relative">
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-6 h-6 text-neon-green" />
              <span className="font-display font-bold text-lg tracking-widest text-neon-green uppercase">
                SOC<span className="text-neon-cyan">Auto</span>
              </span>
            </div>
            <p className="text-sm text-cyber-muted leading-relaxed">
              A Python-based security automation toolkit for Security Operations Centers. Automate detection, enrichment, and response.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-mono text-xs text-neon-green tracking-widest uppercase mb-4">Navigation</h4>
            <ul className="space-y-2">
              {[
                { label: 'Project Structure', href: '#structure' },
                { label: 'Modules', href: '#modules' },
                { label: 'Features', href: '#features' },
                { label: 'Documentation', href: '#documentation' },
                { label: 'Getting Started', href: '#getting-started' },
              ].map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => {
                      const el = document.querySelector(link.href);
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-sm text-cyber-muted hover:text-neon-green transition-colors font-medium"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech stack */}
          <div>
            <h4 className="font-mono text-xs text-neon-cyan tracking-widest uppercase mb-4">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {['Python 3.x', 'Sigma Rules', 'VirusTotal API', 'Splunk', 'Jira', 'SIEM', 'YAML Config', 'REST API'].map(
                (tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-2 py-1 border border-neon-cyan/20 text-neon-cyan/60 bg-neon-cyan/5"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-cyber-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-cyber-muted font-mono">
            © {year} SOC Security Automation. All rights reserved.
          </p>
          <p className="text-xs text-cyber-muted flex items-center gap-1.5">
            Built with{' '}
            <Heart className="w-3.5 h-3.5 text-neon-green fill-neon-green" />{' '}
            using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neon-green hover:text-neon-cyan transition-colors font-semibold"
            >
              caffeine.ai
            </a>
          </p>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs text-cyber-muted hover:text-neon-green transition-colors font-mono"
          >
            <SiGithub className="w-4 h-4" />
            View on GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
