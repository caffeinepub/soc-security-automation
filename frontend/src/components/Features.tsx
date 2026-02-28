import {
  Database,
  Search,
  Globe,
  Zap,
  FileBarChart,
  Link2,
  Bell,
  Lock,
  Activity,
  Shield,
} from 'lucide-react';

const features = [
  {
    icon: Database,
    title: 'Multi-Source Log Ingestion',
    description:
      'Collect logs from syslog streams, file system monitoring, and external REST APIs. Normalize and parse diverse log formats into a unified schema.',
    tags: ['syslog', 'file monitor', 'API'],
    color: 'green',
  },
  {
    icon: Search,
    title: 'Rule-Based & Anomaly Detection',
    description:
      'Apply Sigma-compatible detection rules through a high-performance rule engine. Complement with ML-powered anomaly detection for zero-day threats.',
    tags: ['Sigma rules', 'ML', 'anomaly'],
    color: 'cyan',
  },
  {
    icon: Globe,
    title: 'Threat Intelligence Enrichment',
    description:
      'Automatically enrich alerts with VirusTotal reputation scores, IP geolocation data, and WHOIS domain information for full threat context.',
    tags: ['VirusTotal', 'GeoIP', 'WHOIS'],
    color: 'green',
  },
  {
    icon: Zap,
    title: 'Automated Response Actions',
    description:
      'Trigger automated responses including email and Slack notifications, firewall IP blocking rules, and EDR endpoint isolation to contain active threats.',
    tags: ['email', 'Slack', 'firewall', 'EDR'],
    color: 'cyan',
  },
  {
    icon: FileBarChart,
    title: 'PDF Reporting & Dashboard API',
    description:
      'Generate detailed incident reports in PDF format and expose a RESTful dashboard API for real-time SOC metrics, KPIs, and security posture.',
    tags: ['PDF', 'REST API', 'dashboard'],
    color: 'green',
  },
  {
    icon: Link2,
    title: 'SIEM / Jira / Splunk Integration',
    description:
      'Seamlessly connect to enterprise security infrastructure including SIEM platforms, Jira for automated ticket creation, and Splunk for log aggregation.',
    tags: ['SIEM', 'Jira', 'Splunk'],
    color: 'cyan',
  },
  {
    icon: Bell,
    title: 'Alert Management',
    description:
      'Centralized alert manager with deduplication, severity scoring, and escalation policies. Route alerts to the right team at the right time.',
    tags: ['dedup', 'severity', 'escalation'],
    color: 'green',
  },
  {
    icon: Lock,
    title: 'Configurable Security Policies',
    description:
      'Define and manage security policies through YAML configuration files. Easily customize detection thresholds, response playbooks, and API keys.',
    tags: ['YAML', 'policies', 'config'],
    color: 'cyan',
  },
  {
    icon: Activity,
    title: 'Structured Logging & Monitoring',
    description:
      'Comprehensive structured logging with configurable log levels, rotation policies, and centralized log aggregation for full operational visibility.',
    tags: ['structured logs', 'rotation', 'monitoring'],
    color: 'green',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-cyber-darker relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-25" />

      {/* Decorative glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-neon-green/3 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px flex-1 max-w-12 bg-neon-green/40" />
            <span className="font-mono text-xs text-neon-green tracking-widest uppercase">Capabilities</span>
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight">
            <span className="text-foreground">Features & </span>
            <span className="neon-text">Capabilities</span>
          </h2>
          <p className="mt-3 text-cyber-muted max-w-xl">
            A complete automation pipeline covering every phase of the SOC workflow — from data collection to incident closure.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;
            const isGreen = feature.color === 'green';
            return (
              <div
                key={feature.title}
                className={`group relative p-5 border bg-cyber-surface transition-all duration-300 hover:-translate-y-0.5 ${
                  isGreen
                    ? 'border-neon-green/15 hover:border-neon-green/40'
                    : 'border-neon-cyan/15 hover:border-neon-cyan/40'
                }`}
              >
                {/* Top accent line */}
                <div
                  className={`absolute top-0 left-0 right-0 h-px transition-opacity duration-300 opacity-0 group-hover:opacity-100 ${
                    isGreen
                      ? 'bg-gradient-to-r from-transparent via-neon-green to-transparent'
                      : 'bg-gradient-to-r from-transparent via-neon-cyan to-transparent'
                  }`}
                />

                <div className="flex items-start gap-4">
                  <div
                    className={`p-2 flex-shrink-0 border ${
                      isGreen ? 'border-neon-green/25 bg-neon-green/5' : 'border-neon-cyan/25 bg-neon-cyan/5'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isGreen ? 'text-neon-green' : 'text-neon-cyan'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-semibold text-base text-foreground mb-1.5 leading-tight">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-cyber-muted leading-relaxed mb-3">
                      {feature.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {feature.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`font-mono text-xs px-2 py-0.5 border ${
                            isGreen
                              ? 'border-neon-green/25 text-neon-green/70 bg-neon-green/5'
                              : 'border-neon-cyan/25 text-neon-cyan/70 bg-neon-cyan/5'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
