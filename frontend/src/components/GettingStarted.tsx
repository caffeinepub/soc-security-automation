import { useState } from 'react';
import { Copy, Check, Terminal, ChevronRight } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language?: string;
  showPrompt?: boolean;
}

function CodeBlock({ code, language = 'bash', showPrompt = true }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group">
      <div className="flex items-center justify-between px-4 py-2 bg-cyber-surface-2 border border-b-0 border-cyber-border">
        <div className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-neon-green" />
          <span className="font-mono text-xs text-cyber-muted">{language}</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 font-mono text-xs text-cyber-muted hover:text-neon-green transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-neon-green" />
              <span className="text-neon-green">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="bg-cyber-darker border border-cyber-border p-4 overflow-x-auto">
        <code className="font-mono text-sm text-foreground/90 leading-relaxed">
          {showPrompt
            ? code.split('\n').map((line, i) => (
                <div key={i} className="flex gap-3">
                  {line.trim() !== '' && (
                    <span className="text-neon-green select-none flex-shrink-0">$</span>
                  )}
                  <span className={line.trim() === '' ? 'block h-3' : ''}>{line}</span>
                </div>
              ))
            : code}
        </code>
      </pre>
    </div>
  );
}

const steps = [
  {
    number: '01',
    title: 'Clone the Repository',
    description: 'Clone the SOC Security Automation repository to your local machine.',
    code: `git clone https://github.com/your-org/soc_security_automation.git
cd soc_security_automation`,
    language: 'bash',
  },
  {
    number: '02',
    title: 'Install Dependencies',
    description: 'Install all required Python packages from the requirements file.',
    code: `pip install -r requirements.txt
python setup.py install`,
    language: 'bash',
  },
  {
    number: '03',
    title: 'Configure Environment',
    description: 'Copy the example environment file and configure your API keys and settings.',
    code: `cp .env.example .env
cp config/api_keys.example.json config/api_keys.json

# Edit .env with your settings
nano .env

# Edit config/config.yaml for system configuration
nano config/config.yaml`,
    language: 'bash',
  },
  {
    number: '04',
    title: 'Configure API Keys',
    description: 'Add your API keys for VirusTotal, SIEM, Jira, and Splunk integrations.',
    code: `{
  "virustotal": {
    "api_key": "YOUR_VT_API_KEY"
  },
  "jira": {
    "url": "https://your-org.atlassian.net",
    "username": "your@email.com",
    "api_token": "YOUR_JIRA_TOKEN"
  },
  "splunk": {
    "host": "splunk.your-org.com",
    "token": "YOUR_SPLUNK_TOKEN"
  }
}`,
    language: 'json',
    showPrompt: false,
  },
  {
    number: '05',
    title: 'Run Automation Scripts',
    description: 'Execute the individual automation scripts to start each pipeline component.',
    code: `# Start log ingestion
python scripts/run_ingestion.py

# Run threat detection
python scripts/run_detection.py

# Enrich detected threats
python scripts/run_enrichment.py

# Execute automated response
python scripts/run_response.py`,
    language: 'bash',
  },
];

export default function GettingStarted() {
  return (
    <section id="getting-started" className="py-24 bg-cyber-darker relative">
      <div className="absolute inset-0 grid-bg opacity-25" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px flex-1 max-w-12 bg-neon-green/40" />
            <span className="font-mono text-xs text-neon-green tracking-widest uppercase">Setup Guide</span>
          </div>
          <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight">
            <span className="text-foreground">Getting </span>
            <span className="neon-text">Started</span>
          </h2>
          <p className="mt-3 text-cyber-muted max-w-xl">
            Follow these steps to set up and run the SOC Security Automation toolkit in your environment.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-8">
          {steps.map((step, index) => (
            <div key={step.number} className="flex gap-6">
              {/* Step indicator */}
              <div className="flex flex-col items-center flex-shrink-0">
                <div className="w-10 h-10 border border-neon-green/50 bg-neon-green/5 flex items-center justify-center">
                  <span className="font-mono text-xs font-bold text-neon-green">{step.number}</span>
                </div>
                {index < steps.length - 1 && (
                  <div className="w-px flex-1 mt-2 bg-gradient-to-b from-neon-green/30 to-transparent min-h-8" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pb-2">
                <div className="flex items-center gap-2 mb-2">
                  <ChevronRight className="w-4 h-4 text-neon-green" />
                  <h3 className="font-display font-bold text-xl text-foreground">{step.title}</h3>
                </div>
                <p className="text-sm text-cyber-muted mb-4">{step.description}</p>
                <CodeBlock
                  code={step.code}
                  language={step.language}
                  showPrompt={step.showPrompt !== false}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Quick reference */}
        <div className="mt-16 cyber-card border border-neon-cyan/20 p-6">
          <h3 className="font-display font-bold text-lg text-neon-cyan mb-4 flex items-center gap-2">
            <Terminal className="w-5 h-5" />
            Quick Reference — Run Scripts
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { script: 'run_ingestion.py', desc: 'Start log collection' },
              { script: 'run_detection.py', desc: 'Run threat detection' },
              { script: 'run_enrichment.py', desc: 'Enrich with threat intel' },
              { script: 'run_response.py', desc: 'Execute response actions' },
            ].map((item) => (
              <div
                key={item.script}
                className="p-3 border border-neon-cyan/15 bg-neon-cyan/3 hover:border-neon-cyan/40 transition-colors"
              >
                <code className="font-mono text-xs text-neon-cyan block mb-1">{item.script}</code>
                <span className="text-xs text-cyber-muted">{item.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
