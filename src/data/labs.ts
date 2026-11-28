export interface AiLabExperiment {
  id: string;
  title: string;
  category: string;
  summary: string;
  stages: {
    label: string;
    detail: string;
    samplePayload: string;
  }[];
  resources: string[];
}

export interface CyberLabModule {
  id: string;
  title: string;
  domain: string;
  summary: string;
  defensiveControls: {
    control: string;
    purpose: string;
    headerOrPractice: string;
  }[];
  resources: string[];
}

export const AI_LAB_EXPERIMENTS: AiLabExperiment[] = [
  {
    id: 'structured-automation',
    title: 'Deterministic Prompt & Schema Pipeline',
    category: 'Automation Experiment',
    summary:
      'Explores how raw unstructured user requests are normalized into validated JSON schemas with explicit safety boundaries before triggering downstream tools.',
    stages: [
      {
        label: '01. Input Sanitization',
        detail: 'Strip control characters, enforce length limits, and classify intent.',
        samplePayload: '{ "intent": "summarize_architecture", "maxLength": 1200, "safe": true }',
      },
      {
        label: '02. Context Retrieval',
        detail: 'Attach only verified local documentation snippets relevant to the query.',
        samplePayload: '{ "sources": ["architecture_guide.md"], "tokenBudget": 2048 }',
      },
      {
        label: '03. Schema Guardrail',
        detail: 'Validate structured response fields and reject ungrounded claims.',
        samplePayload: '{ "schemaValid": true, "confidenceNote": "Grounded in local docs" }',
      },
    ],
    resources: [
      'Prompt Engineering Principles & Structured Outputs',
      'Evaluating Model Reliability with Deterministic Test Suites',
      'Human-in-the-Loop Automation Patterns',
    ],
  },
  {
    id: 'ml-feature-pipeline',
    title: 'Machine Learning Concept Explorer',
    category: 'ML Demonstration',
    summary:
      'Illustrates the end-to-end lifecycle from raw telemetry preprocessing and feature normalization to transparent baseline evaluation.',
    stages: [
      {
        label: '01. Data Cleaning',
        detail: 'Handle missing records, normalize scales, and prevent data leakage.',
        samplePayload: '{ "rowsProcessed": 1000, "missingHandled": "median_impute" }',
      },
      {
        label: '02. Baseline Training',
        detail: 'Establish an interpretable baseline model before tuning complexity.',
        samplePayload: '{ "split": "80/20 stratified", "baseline": "logistic_regression" }',
      },
      {
        label: '03. Validation Audit',
        detail: 'Inspect precision, recall, and edge-case failure slices transparently.',
        samplePayload: '{ "auditStatus": "balanced_slice_check_complete" }',
      },
    ],
    resources: [
      'Understanding Train / Validation / Test Splits',
      'Bias, Variance, and Model Generalization Concepts',
      'Responsible AI & Transparency Checklists',
    ],
  },
];

export const CYBER_LAB_MODULES: CyberLabModule[] = [
  {
    id: 'http-defense-headers',
    title: 'Web Transport & HTTP Security Headers',
    domain: 'Defensive Web Security',
    summary:
      'Educational walkthrough of browser-enforced defensive headers that mitigate XSS, clickjacking, and protocol downgrade risks.',
    defensiveControls: [
      {
        control: 'Content-Security-Policy (CSP)',
        purpose: 'Restricts executable script origins to prevent unauthorized inline script execution.',
        headerOrPractice: "default-src 'self'; script-src 'self'; object-src 'none';",
      },
      {
        control: 'Strict-Transport-Security (HSTS)',
        purpose: 'Enforces encrypted HTTPS connections and protects against downgrade attacks.',
        headerOrPractice: 'Strict-Transport-Security: max-age=31536000; includeSubDomains',
      },
      {
        control: 'X-Content-Type-Options',
        purpose: 'Prevents MIME-type sniffing on uploaded or static assets.',
        headerOrPractice: 'X-Content-Type-Options: nosniff',
      },
    ],
    resources: [
      'OWASP Top 10 Defensive Architecture Overview',
      'TLS 1.3 Handshake & Certificate Verification Basics',
      'Least-Privilege Access Control Design',
    ],
  },
  {
    id: 'network-segmentation',
    title: 'Zero-Trust Network Segmentation Concepts',
    domain: 'Network Security',
    summary:
      'Demonstrates why separating public edge zones, application tiers, and private data stores reduces lateral movement exposure.',
    defensiveControls: [
      {
        control: 'Edge Rate Limiting & WAF Rules',
        purpose: 'Filters malformed requests and mitigates volumetric abuse before reaching app logic.',
        headerOrPractice: 'Public Ingress -> Edge Filter -> Private App Subnet',
      },
      {
        control: 'Private Subnet Isolation',
        purpose: 'Ensures databases accept connections only from authenticated internal services.',
        headerOrPractice: 'Deny 0.0.0.0/0 inbound on DB ports; allow App Security Group only',
      },
      {
        control: 'Audit Logging & Anomaly Alerting',
        purpose: 'Maintains immutable access trails for authorized incident response.',
        headerOrPractice: 'Centralized append-only audit trail + failed auth thresholds',
      },
    ],
    resources: [
      'Linux Firewalling & Principle of Least Privilege',
      'Understanding DNS Security & Encrypted Resolution',
      'Ethical & Authorized Security Testing Guidelines',
    ],
  },
];
