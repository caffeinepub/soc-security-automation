import { useListModules } from '../hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { FileCode, Database, Search, Shield, BarChart2, Plug } from 'lucide-react';

const STATIC_MODULES = [
  {
    name: 'Ingestion',
    directory: 'src/ingestion/',
    icon: Database,
    color: 'neon-green',
    description: 'Collects logs and events from multiple sources including syslog, file system monitoring, and external APIs. Normalizes raw data for downstream processing.',
    contents: ['log_collector.py', 'syslog_listener.py', 'file_monitor.py', 'api_ingestor.py'],
  },
  {
    name: 'Detection',
    directory: 'src/detection/',
    icon: Search,
    color: 'neon-cyan',
    description: 'Applies rule-based detection using a custom rule engine and Sigma rule parser. Includes ML-powered anomaly detection for identifying unknown threats.',
    contents: ['rule_engine.py', 'sigma_parser.py', 'anomaly_detector.py'],
  },
  {
    name: 'Enrichment',
    directory: 'src/enrichment/',
    icon: Shield,
    color: 'neon-green',
    description: 'Enriches alerts with threat intelligence from VirusTotal, IP geolocation data, and WHOIS lookups to provide full context for each security event.',
    contents: ['threat_intel.py', 'virustotal_lookup.py', 'ip_geolocation.py', 'whois_lookup.py'],
  },
  {
    name: 'Response',
    directory: 'src/response/',
    icon: Shield,
    color: 'neon-cyan',
    description: 'Executes automated response actions including email and Slack notifications, firewall IP blocking, and EDR endpoint isolation to contain threats.',
    contents: ['alert_manager.py', 'email_notifier.py', 'slack_notifier.py', 'firewall_blocker.py', 'edr_isolation.py'],
  },
  {
    name: 'Reporting',
    directory: 'src/reporting/',
    icon: BarChart2,
    color: 'neon-green',
    description: 'Generates comprehensive incident reports in PDF format and exposes a dashboard API for real-time SOC metrics and security posture visualization.',
    contents: ['report_generator.py', 'pdf_exporter.py', 'dashboard_api.py'],
  },
  {
    name: 'Integrations',
    directory: 'src/integrations/',
    icon: Plug,
    color: 'neon-cyan',
    description: 'Connects to enterprise security tools including SIEM platforms, Jira for ticket management, and Splunk for centralized log aggregation and search.',
    contents: ['siem_connector.py', 'jira_connector.py', 'splunk_connector.py'],
  },
];

export default function ModulesOverview() {
  const { data: backendModules, isLoading } = useListModules();

  // Merge backend data with static fallback
  const modules = STATIC_MODULES.map((staticMod) => {
    const backendMod = backendModules?.find(
      (m) => m.name.toLowerCase() === staticMod.name.toLowerCase()
    );
    return {
      ...staticMod,
      description: backendMod?.description || staticMod.description,
      contents: backendMod?.contents?.length ? backendMod.contents : staticMod.contents,
    };
  });

  return (
    <section id="modules" className="py-24 bg-cyber-dark relative">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px flex-1 max-w-12 bg-neon-cyan/40" />
            <span className="font-mono text-xs text-neon-cyan tracking-widest uppercase">Core Components</span>
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight">
            <span className="text-foreground">Module </span>
            <span className="neon-cyan-text">Overview</span>
          </h2>
          <p className="mt-3 text-cyber-muted max-w-xl">
            Six specialized modules work together to provide end-to-end security automation from log ingestion to incident response.
          </p>
        </div>

        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-64 bg-cyber-surface" />
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((mod) => {
              const Icon = mod.icon;
              const isGreen = mod.color === 'neon-green';
              return (
                <div
                  key={mod.name}
                  className={`cyber-card p-6 border transition-all duration-300 group hover:-translate-y-1 ${
                    isGreen
                      ? 'border-neon-green/20 hover:border-neon-green/50 hover:shadow-neon-green'
                      : 'border-neon-cyan/20 hover:border-neon-cyan/50 hover:shadow-neon-cyan'
                  }`}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-2 border ${isGreen ? 'border-neon-green/30 bg-neon-green/5' : 'border-neon-cyan/30 bg-neon-cyan/5'}`}>
                      <Icon className={`w-5 h-5 ${isGreen ? 'text-neon-green' : 'text-neon-cyan'}`} />
                    </div>
                    <code className="font-mono text-xs text-cyber-muted">{mod.directory}</code>
                  </div>

                  {/* Title */}
                  <h3 className={`font-display font-bold text-xl tracking-wide mb-2 ${isGreen ? 'text-neon-green' : 'text-neon-cyan'}`}>
                    {mod.name}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-cyber-muted leading-relaxed mb-4">
                    {mod.description}
                  </p>

                  {/* Files */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 mb-2">
                      <FileCode className="w-3 h-3 text-cyber-muted" />
                      <span className="font-mono text-xs text-cyber-muted uppercase tracking-wider">Files</span>
                    </div>
                    {mod.contents.map((file) => (
                      <div key={file} className="flex items-center gap-2">
                        <div className={`w-1 h-1 rounded-full flex-shrink-0 ${isGreen ? 'bg-neon-green' : 'bg-neon-cyan'}`} />
                        <code className="font-mono text-xs text-foreground/70 hover:text-foreground transition-colors">
                          {file}
                        </code>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
