# Specification

## Summary
**Goal:** Build a single-page project showcase website for a Python-based SOC Security Automation toolkit, with a dark cybersecurity theme, interactive project structure tree, module cards, features section, documentation references, and a getting started guide. Module and documentation metadata is stored in a Motoko backend.

**Planned changes:**
- Hero section with headline, tagline, hero banner background image, and CTA button scrolling to Getting Started
- Interactive collapsible file tree rendering the full `soc_security_automation/` directory structure with file/folder icons
- Modules Overview section with cards for six modules (Ingestion, Detection, Enrichment, Response, Reporting, Integrations), each listing relevant Python files and a short description
- Features & Capabilities section with at least six feature highlights (log ingestion, rule-based/anomaly detection, threat intel enrichment, automated response, PDF reporting/dashboard API, SIEM/Jira/Splunk integrations), each with an icon and description
- Documentation & Playbooks section with three cards (architecture.md, api_docs.md, playbooks.md), each with a title, description, and "View Docs" button
- Getting Started / Installation section with step-by-step instructions and styled code blocks for clone, install, setup, env config, and run scripts
- Motoko backend storing module records (name, files, description) and documentation entries in stable state, exposed via query functions
- Dark cybersecurity theme applied globally: near-black background, neon green/cyan accents, monospace fonts for code and filenames, subtle terminal/grid texture

**User-visible outcome:** Visitors can explore the SOC Automation project structure interactively, browse module capabilities and features, read documentation references, and follow installation steps — all within a dark, cybersecurity-styled single-page site.
