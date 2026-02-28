import { useListDocumentation } from '../hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';
import { BookOpen, Code2, Map, ExternalLink } from 'lucide-react';

const STATIC_DOCS = [
  {
    functionName: 'architecture',
    title: 'System Architecture',
    filename: 'architecture.md',
    icon: Map,
    color: 'green',
    description:
      'Comprehensive overview of the SOC Automation system architecture. Covers the data flow pipeline from log ingestion through detection, enrichment, response, and reporting layers. Includes component diagrams and integration points.',
    topics: ['Data Flow', 'Component Design', 'Scalability', 'Deployment'],
  },
  {
    functionName: 'api_docs',
    title: 'API Reference',
    filename: 'api_docs.md',
    icon: Code2,
    color: 'cyan',
    description:
      'Complete API documentation for the dashboard_api.py module and all integration connectors. Includes endpoint definitions, request/response schemas, authentication methods, and usage examples for each integration.',
    topics: ['Endpoints', 'Auth', 'Schemas', 'Examples'],
  },
  {
    functionName: 'playbooks',
    title: 'SOC Playbooks',
    filename: 'playbooks.md',
    icon: BookOpen,
    color: 'green',
    description:
      'Standardized incident response playbooks for common SOC scenarios. Covers malware detection, brute force attacks, data exfiltration, and insider threats. Each playbook defines detection criteria, enrichment steps, and automated response actions.',
    topics: ['Malware', 'Brute Force', 'Exfiltration', 'Insider Threat'],
  },
];

export default function Documentation() {
  const { data: backendDocs, isLoading } = useListDocumentation();

  const docs = STATIC_DOCS.map((staticDoc) => {
    const backendDoc = backendDocs?.find(
      (d) => d.functionName.toLowerCase() === staticDoc.functionName.toLowerCase()
    );
    return {
      ...staticDoc,
      description: backendDoc?.description || staticDoc.description,
    };
  });

  return (
    <section id="documentation" className="py-24 bg-cyber-dark relative">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px flex-1 max-w-12 bg-neon-cyan/40" />
            <span className="font-mono text-xs text-neon-cyan tracking-widest uppercase">Reference</span>
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight">
            <span className="text-foreground">Documentation & </span>
            <span className="neon-cyan-text">Playbooks</span>
          </h2>
          <p className="mt-3 text-cyber-muted max-w-xl">
            Detailed documentation covering system architecture, API references, and SOC response playbooks for operational readiness.
          </p>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-72 bg-cyber-surface" />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {docs.map((doc) => {
              const Icon = doc.icon;
              const isGreen = doc.color === 'green';
              return (
                <div
                  key={doc.functionName}
                  className={`cyber-card p-6 border flex flex-col transition-all duration-300 group hover:-translate-y-1 ${
                    isGreen
                      ? 'border-neon-green/20 hover:border-neon-green/50 hover:shadow-neon-green'
                      : 'border-neon-cyan/20 hover:border-neon-cyan/50 hover:shadow-neon-cyan'
                  }`}
                >
                  {/* Icon + filename */}
                  <div className="flex items-start justify-between mb-5">
                    <div
                      className={`p-3 border ${
                        isGreen ? 'border-neon-green/30 bg-neon-green/5' : 'border-neon-cyan/30 bg-neon-cyan/5'
                      }`}
                    >
                      <Icon className={`w-6 h-6 ${isGreen ? 'text-neon-green' : 'text-neon-cyan'}`} />
                    </div>
                    <code className="font-mono text-xs text-cyber-muted border border-cyber-border px-2 py-1">
                      {doc.filename}
                    </code>
                  </div>

                  {/* Title */}
                  <h3 className={`font-display font-bold text-xl tracking-wide mb-3 ${isGreen ? 'text-neon-green' : 'text-neon-cyan'}`}>
                    {doc.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-cyber-muted leading-relaxed flex-1 mb-5">
                    {doc.description}
                  </p>

                  {/* Topics */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {doc.topics.map((topic) => (
                      <span
                        key={topic}
                        className={`font-mono text-xs px-2 py-0.5 ${
                          isGreen
                            ? 'bg-neon-green/8 text-neon-green/70 border border-neon-green/20'
                            : 'bg-neon-cyan/8 text-neon-cyan/70 border border-neon-cyan/20'
                        }`}
                      >
                        {topic}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <button
                    className={`flex items-center justify-center gap-2 w-full py-2.5 border font-mono text-xs tracking-widest uppercase transition-all duration-200 ${
                      isGreen
                        ? 'border-neon-green/40 text-neon-green hover:bg-neon-green/10 hover:border-neon-green'
                        : 'border-neon-cyan/40 text-neon-cyan hover:bg-neon-cyan/10 hover:border-neon-cyan'
                    }`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    View Docs
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
