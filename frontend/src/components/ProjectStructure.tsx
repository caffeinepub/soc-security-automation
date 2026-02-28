import { useState } from 'react';
import { Folder, FolderOpen, FileCode, FileText, File, ChevronRight, ChevronDown } from 'lucide-react';

interface TreeNode {
  name: string;
  type: 'file' | 'folder';
  children?: TreeNode[];
  ext?: string;
}

const projectTree: TreeNode = {
  name: 'soc_security_automation/',
  type: 'folder',
  children: [
    { name: 'README.md', type: 'file', ext: 'md' },
    { name: 'requirements.txt', type: 'file', ext: 'txt' },
    { name: 'setup.py', type: 'file', ext: 'py' },
    { name: '.env.example', type: 'file', ext: 'env' },
    {
      name: 'config/',
      type: 'folder',
      children: [
        { name: 'config.yaml', type: 'file', ext: 'yaml' },
        { name: 'logging_config.yaml', type: 'file', ext: 'yaml' },
        { name: 'api_keys.example.json', type: 'file', ext: 'json' },
      ],
    },
    {
      name: 'src/',
      type: 'folder',
      children: [
        { name: '__init__.py', type: 'file', ext: 'py' },
        { name: 'main.py', type: 'file', ext: 'py' },
        {
          name: 'core/',
          type: 'folder',
          children: [
            { name: '__init__.py', type: 'file', ext: 'py' },
            { name: 'logger.py', type: 'file', ext: 'py' },
            { name: 'config_loader.py', type: 'file', ext: 'py' },
            { name: 'exceptions.py', type: 'file', ext: 'py' },
            { name: 'utils.py', type: 'file', ext: 'py' },
          ],
        },
        {
          name: 'ingestion/',
          type: 'folder',
          children: [
            { name: '__init__.py', type: 'file', ext: 'py' },
            { name: 'log_collector.py', type: 'file', ext: 'py' },
            { name: 'syslog_listener.py', type: 'file', ext: 'py' },
            { name: 'file_monitor.py', type: 'file', ext: 'py' },
            { name: 'api_ingestor.py', type: 'file', ext: 'py' },
          ],
        },
        {
          name: 'detection/',
          type: 'folder',
          children: [
            { name: '__init__.py', type: 'file', ext: 'py' },
            { name: 'rule_engine.py', type: 'file', ext: 'py' },
            { name: 'sigma_parser.py', type: 'file', ext: 'py' },
            { name: 'anomaly_detector.py', type: 'file', ext: 'py' },
          ],
        },
        {
          name: 'enrichment/',
          type: 'folder',
          children: [
            { name: '__init__.py', type: 'file', ext: 'py' },
            { name: 'threat_intel.py', type: 'file', ext: 'py' },
            { name: 'virustotal_lookup.py', type: 'file', ext: 'py' },
            { name: 'ip_geolocation.py', type: 'file', ext: 'py' },
            { name: 'whois_lookup.py', type: 'file', ext: 'py' },
          ],
        },
        {
          name: 'response/',
          type: 'folder',
          children: [
            { name: '__init__.py', type: 'file', ext: 'py' },
            { name: 'alert_manager.py', type: 'file', ext: 'py' },
            { name: 'email_notifier.py', type: 'file', ext: 'py' },
            { name: 'slack_notifier.py', type: 'file', ext: 'py' },
            { name: 'firewall_blocker.py', type: 'file', ext: 'py' },
            { name: 'edr_isolation.py', type: 'file', ext: 'py' },
          ],
        },
        {
          name: 'reporting/',
          type: 'folder',
          children: [
            { name: '__init__.py', type: 'file', ext: 'py' },
            { name: 'report_generator.py', type: 'file', ext: 'py' },
            { name: 'pdf_exporter.py', type: 'file', ext: 'py' },
            { name: 'dashboard_api.py', type: 'file', ext: 'py' },
          ],
        },
        {
          name: 'integrations/',
          type: 'folder',
          children: [
            { name: '__init__.py', type: 'file', ext: 'py' },
            { name: 'siem_connector.py', type: 'file', ext: 'py' },
            { name: 'jira_connector.py', type: 'file', ext: 'py' },
            { name: 'splunk_connector.py', type: 'file', ext: 'py' },
          ],
        },
      ],
    },
    {
      name: 'scripts/',
      type: 'folder',
      children: [
        { name: 'run_ingestion.py', type: 'file', ext: 'py' },
        { name: 'run_detection.py', type: 'file', ext: 'py' },
        { name: 'run_enrichment.py', type: 'file', ext: 'py' },
        { name: 'run_response.py', type: 'file', ext: 'py' },
      ],
    },
    {
      name: 'tests/',
      type: 'folder',
      children: [
        { name: '__init__.py', type: 'file', ext: 'py' },
        { name: 'test_detection.py', type: 'file', ext: 'py' },
        { name: 'test_enrichment.py', type: 'file', ext: 'py' },
        { name: 'test_response.py', type: 'file', ext: 'py' },
        { name: 'test_ingestion.py', type: 'file', ext: 'py' },
      ],
    },
    {
      name: 'logs/',
      type: 'folder',
      children: [{ name: 'app.log', type: 'file', ext: 'log' }],
    },
    {
      name: 'data/',
      type: 'folder',
      children: [
        { name: 'sample_logs/', type: 'folder', children: [] },
        { name: 'threat_feeds/', type: 'folder', children: [] },
        { name: 'reports/', type: 'folder', children: [] },
      ],
    },
    {
      name: 'docs/',
      type: 'folder',
      children: [
        { name: 'architecture.md', type: 'file', ext: 'md' },
        { name: 'api_docs.md', type: 'file', ext: 'md' },
        { name: 'playbooks.md', type: 'file', ext: 'md' },
      ],
    },
  ],
};

function getFileIcon(ext?: string) {
  switch (ext) {
    case 'py':
      return <FileCode className="w-3.5 h-3.5 text-neon-cyan flex-shrink-0" />;
    case 'md':
      return <FileText className="w-3.5 h-3.5 text-neon-green flex-shrink-0" />;
    case 'yaml':
    case 'json':
      return <FileCode className="w-3.5 h-3.5 text-yellow-400 flex-shrink-0" />;
    case 'log':
      return <File className="w-3.5 h-3.5 text-cyber-muted flex-shrink-0" />;
    default:
      return <File className="w-3.5 h-3.5 text-cyber-muted flex-shrink-0" />;
  }
}

interface TreeItemProps {
  node: TreeNode;
  depth: number;
  defaultOpen?: boolean;
}

function TreeItem({ node, depth, defaultOpen = false }: TreeItemProps) {
  const [open, setOpen] = useState(defaultOpen);

  if (node.type === 'file') {
    return (
      <div
        className="flex items-center gap-2 py-0.5 px-2 hover:bg-neon-green/5 rounded-sm group"
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
      >
        {getFileIcon(node.ext)}
        <span className="font-mono text-xs text-cyber-muted group-hover:text-foreground transition-colors">
          {node.name}
        </span>
      </div>
    );
  }

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-1.5 py-0.5 px-2 hover:bg-neon-green/5 rounded-sm group"
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
      >
        {open ? (
          <ChevronDown className="w-3 h-3 text-neon-green flex-shrink-0" />
        ) : (
          <ChevronRight className="w-3 h-3 text-cyber-muted group-hover:text-neon-green flex-shrink-0" />
        )}
        {open ? (
          <FolderOpen className="w-3.5 h-3.5 text-neon-green flex-shrink-0" />
        ) : (
          <Folder className="w-3.5 h-3.5 text-neon-green/70 group-hover:text-neon-green flex-shrink-0" />
        )}
        <span className="font-mono text-xs font-semibold text-neon-green/80 group-hover:text-neon-green transition-colors">
          {node.name}
        </span>
      </button>
      {open && node.children && (
        <div className="border-l border-neon-green/10 ml-4">
          {node.children.map((child, i) => (
            <TreeItem key={i} node={child} depth={depth + 1} defaultOpen={false} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProjectStructure() {
  return (
    <section id="structure" className="py-24 bg-cyber-darker relative">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px flex-1 max-w-12 bg-neon-green/40" />
            <span className="font-mono text-xs text-neon-green tracking-widest uppercase">Project Layout</span>
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight">
            <span className="text-foreground">Project </span>
            <span className="neon-text">Structure</span>
          </h2>
          <p className="mt-3 text-cyber-muted max-w-xl">
            Explore the complete directory tree of the SOC Security Automation toolkit. Click any folder to expand or collapse its contents.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Tree panel */}
          <div className="cyber-card rounded-none p-0 overflow-hidden">
            {/* Terminal header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-cyber-surface-2 border-b border-cyber-border">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-neon-green/70" />
              </div>
              <span className="font-mono text-xs text-cyber-muted ml-2">~/soc_security_automation</span>
            </div>
            <div className="p-3 max-h-[600px] overflow-y-auto">
              <TreeItem node={projectTree} depth={0} defaultOpen={true} />
            </div>
          </div>

          {/* Info panel */}
          <div className="space-y-4">
            {[
              {
                dir: 'src/core/',
                color: 'neon-green',
                desc: 'Core utilities: logging, config loading, custom exceptions, and shared helper functions.',
              },
              {
                dir: 'src/ingestion/',
                color: 'neon-cyan',
                desc: 'Log collection from syslog, file system monitoring, and external API ingestion.',
              },
              {
                dir: 'src/detection/',
                color: 'neon-green',
                desc: 'Rule-based detection engine with Sigma rule parsing and ML anomaly detection.',
              },
              {
                dir: 'src/enrichment/',
                color: 'neon-cyan',
                desc: 'Threat intelligence enrichment via VirusTotal, IP geolocation, and WHOIS lookups.',
              },
              {
                dir: 'src/response/',
                color: 'neon-green',
                desc: 'Automated response: email/Slack alerts, firewall blocking, and EDR endpoint isolation.',
              },
              {
                dir: 'src/reporting/',
                color: 'neon-cyan',
                desc: 'PDF report generation, dashboard API endpoints, and incident summaries.',
              },
              {
                dir: 'src/integrations/',
                color: 'neon-green',
                desc: 'Connectors for SIEM platforms, Jira ticketing, and Splunk log aggregation.',
              },
            ].map((item) => (
              <div
                key={item.dir}
                className={`cyber-card p-4 border ${item.color === 'neon-green' ? 'border-neon-green/20 hover:border-neon-green/50' : 'border-neon-cyan/20 hover:border-neon-cyan/50'} transition-colors duration-200`}
              >
                <div className="flex items-start gap-3">
                  <Folder className={`w-4 h-4 mt-0.5 flex-shrink-0 ${item.color === 'neon-green' ? 'text-neon-green' : 'text-neon-cyan'}`} />
                  <div>
                    <code className={`font-mono text-xs font-semibold ${item.color === 'neon-green' ? 'text-neon-green' : 'text-neon-cyan'}`}>
                      {item.dir}
                    </code>
                    <p className="text-sm text-cyber-muted mt-1">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
