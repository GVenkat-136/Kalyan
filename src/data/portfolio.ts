export type SectionId =
  | 'identity'
  | 'operations'
  | 'utilities'
  | 'arsenal'
  | 'credentials'
  | 'transmission';

export type ArsenalCategory = 'all' | 'offensive' | 'devsecops' | 'mobile' | 'standards';

export interface NavItem {
  id: SectionId;
  label: string;
  mobileLabel: string;
  title: string;
}

export interface TelemetryMetric {
  label: string;
  value: string;
  accentClass: string;
  valueClass?: string;
}

export interface Engagement {
  id: string;
  code: string;
  title: string;
  scope: string;
  accentColor: 'volt' | 'coral';
  offsetDesktop?: boolean;
  bullets: string[];
  stack: string[];
}

export interface SecurityUtility {
  id: string;
  tabIndex: string;
  tabLabel: string;
  title: string;
  badge: string;
  indexText: string;
  description: string;
  flow: [string, string, string];
  tags: string;
}

export interface ArsenalFilterOption {
  id: ArsenalCategory;
  label: string;
}

export interface ArsenalItem {
  id: string;
  category: Exclude<ArsenalCategory, 'all'>;
  title: string;
  items: string;
  accent: 'volt' | 'violet' | 'coral';
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'identity', label: '01.Identity', mobileLabel: '01. Identity', title: 'Identity' },
  { id: 'operations', label: '02.Operations', mobileLabel: '02. Operations', title: 'Operations' },
  { id: 'utilities', label: '03.Utilities', mobileLabel: '03. Utilities', title: 'Utilities' },
  { id: 'arsenal', label: '04.Arsenal', mobileLabel: '04. Arsenal', title: 'Arsenal' },
  { id: 'credentials', label: '05.Credentials', mobileLabel: '05. Credentials', title: 'Credentials' },
];

export const HERO_METRICS: TelemetryMetric[] = [
  { label: 'Experience', value: '3+ Years', accentClass: 'border-t-volt' },
  { label: 'Practice', value: 'QualiZeal', accentClass: 'border-t-violetCore' },
  {
    label: 'Certification',
    value: 'CEH v12',
    accentClass: 'border-t-coral',
    valueClass: 'text-volt',
  },
  { label: 'Base', value: 'Hyderabad', accentClass: 'border-t-lavender/60' },
];

export const ENGAGEMENTS: Engagement[] = [
  {
    id: 'engagement-02',
    code: 'Engagement 02',
    title: 'U.S.-Based Cruise Client',
    scope: 'Web • Mobile • DevSecOps',
    accentColor: 'volt',
    bullets: [
      'Performed DAST and SAST on B2B, B2C, and internal web applications for a global cruise line.',
      'Integrated Trivy container scanning into the CI/CD pipeline, automating detection of CVEs, misconfigurations, and license issues in Docker images before deployment.',
      'Executed comprehensive Android mobile application security testing using MobSF, identifying static and dynamic security weaknesses.',
      'Performed manual penetration testing to detect logical vulnerabilities and business logic flaws.',
      'Documented vulnerabilities, created Jira tickets, and conducted retesting to validate remediation.',
    ],
    stack: ['Burp Suite Professional', 'MobSF', 'HCL AppScan', 'Trivy'],
  },
  {
    id: 'engagement-01',
    code: 'Engagement 01',
    title: 'U.S.-Based Regulatory Compliance Client',
    scope: 'Network • AppSec • DevSecOps',
    accentColor: 'coral',
    offsetDesktop: true,
    bullets: [
      'Conducted infrastructure and network penetration testing using Nessus and Nmap, uncovering misconfigurations and exploitable vulnerabilities across enterprise environments.',
      'Performed SAST and DAST across the SDLC aligned with OWASP Top 10 and CWE standards, plus REST API testing aligned with OWASP API Security Top 10.',
      'Integrated Trivy container scanning into Jenkins CI/CD pipelines and implemented Trufflehog secret detection to catch hardcoded credentials.',
      'Supported SCA using Snyk to identify open-source vulnerabilities, ensure license compliance, reduce supply chain risk, and generate SBOMs.',
      'Collaborated with stakeholders to validate fixes, retest vulnerabilities, and maintain compliance-aligned documentation in Jira.',
    ],
    stack: [
      'Kali Linux',
      'Nessus',
      'Burp Suite Pro',
      'Jenkins',
      'Semgrep',
      'OWASP ZAP',
      'Snyk',
      'Trivy',
      'Trufflehog',
      'SonarQube',
      'Postman',
    ],
  },
];

export const SECURITY_UTILITIES: SecurityUtility[] = [
  {
    id: 'proactive-defense',
    tabIndex: '01 // ML Runtime Defense',
    tabLabel: 'Proactive Defense Engine',
    title: 'Proactive Defense Engine',
    badge: 'ML RUNTIME PROTECTION',
    indexText: 'UTILITY // 01 OF 05',
    description:
      'ML-based utility for real-time detection and blocking of SQL injection, XSS, OS command injection, and server-side template injection (SSTI) in web applications.',
    flow: ['HTTP Request', 'ML Feature Classifier', 'Block SQLi / XSS / SSTI'],
    tags: 'SQL Injection • XSS • OS Command Injection • SSTI',
  },
  {
    id: 'report-parser',
    tabIndex: '02 // Automated Extraction',
    tabLabel: 'Report Parser',
    title: 'Report Parser',
    badge: 'AUTOMATED EXTRACTION',
    indexText: 'UTILITY // 02 OF 05',
    description:
      'Automated tool extracting vulnerability data from scanner-generated reports into structured files containing vulnerability name, severity, and description.',
    flow: ['Raw Scanner Output', 'Schema Extractor', 'Structured CSV / JSON'],
    tags: 'Scanner Normalization • Severity Triage • Structured Export',
  },
  {
    id: 'broken-auth-scanner',
    tabIndex: '03 // Python Offensive Utility',
    tabLabel: 'Broken Authentication Scanner',
    title: 'Broken Authentication Scanner',
    badge: 'PYTHON OFFENSIVE UTILITY',
    indexText: 'UTILITY // 03 OF 05',
    description:
      'Python-based utility automating detection of broken authentication and improper access control vulnerabilities across web endpoints.',
    flow: ['Session Matrix', 'Privilege Replay', 'Access Flaw Flagged'],
    tags: 'Python • Broken Auth • Access Control • OWASP Top 10',
  },
  {
    id: 'jira-ticket-creator',
    tabIndex: '04 // Remediation Workflow',
    tabLabel: 'Jira Ticket Creator',
    title: 'Jira Ticket Creator',
    badge: 'REMEDIATION WORKFLOW',
    indexText: 'UTILITY // 04 OF 05',
    description:
      'Automation utility creating and assigning Jira tickets from parsed vulnerability reports, sending email notifications with ticket IDs, and mapping findings to owners via an inventory list.',
    flow: ['Parsed Findings', 'Inventory Owner Map', 'Jira Ticket + Email'],
    tags: 'Jira API • Owner Mapping • Automated Notifications',
  },
  {
    id: 'llm-security-insights',
    tabIndex: '05 // AI Telemetry',
    tabLabel: 'LLM Security Insights Integration',
    title: 'LLM Security Insights Integration',
    badge: 'AI SECURITY TELEMETRY',
    indexText: 'UTILITY // 05 OF 05',
    description:
      'Integrated LLMs into security dashboards for automated analysis, trend reports, and actionable insights from enterprise security metrics.',
    flow: ['Security Metrics', 'LLM Synthesis Engine', 'Executive Trend Insights'],
    tags: 'LLM Analytics • Security Dashboards • Trend Intelligence',
  },
];

export const ARSENAL_FILTERS: ArsenalFilterOption[] = [
  { id: 'all', label: 'All' },
  { id: 'offensive', label: 'Offensive & VAPT' },
  { id: 'devsecops', label: 'DevSecOps & SAST' },
  { id: 'mobile', label: 'Mobile & Container' },
  { id: 'standards', label: 'Code & Standards' },
];

export const ARSENAL_ITEMS: ArsenalItem[] = [
  {
    id: 'domains',
    category: 'offensive',
    title: 'Security Domains',
    items:
      'VAPT, SAST, DAST, API Security, Mobile Security, Container Security, SCA, Network & Infrastructure Assessment',
    accent: 'volt',
  },
  {
    id: 'cicd',
    category: 'devsecops',
    title: 'CI/CD & DevSecOps',
    items: 'Jenkins, GitHub Actions, shift-left pipeline integration',
    accent: 'violet',
  },
  {
    id: 'sast',
    category: 'devsecops',
    title: 'SAST Tools',
    items: 'Fortify, SonarQube, Semgrep, HCL AppScan, Snyk',
    accent: 'violet',
  },
  {
    id: 'dast',
    category: 'offensive',
    title: 'DAST Tools',
    items: 'OWASP ZAP, Burp Suite Professional, Arachni',
    accent: 'coral',
  },
  {
    id: 'container',
    category: 'mobile',
    title: 'Container & SCA',
    items: 'Trivy, Snyk, Dependency-Check, SBOM generation',
    accent: 'volt',
  },
  {
    id: 'secrets',
    category: 'devsecops',
    title: 'Secret Detection',
    items: 'Trufflehog, GitLeaks',
    accent: 'coral',
  },
  {
    id: 'mobile-sec',
    category: 'mobile',
    title: 'Mobile Security',
    items: 'MobSF, APKTool, JADX, Drozer, Frida',
    accent: 'violet',
  },
  {
    id: 'network',
    category: 'offensive',
    title: 'Network Security',
    items: 'Nessus, Nmap, Kali Linux',
    accent: 'coral',
  },
  {
    id: 'programming',
    category: 'standards',
    title: 'Programming',
    items: 'Python, Java, SQL',
    accent: 'volt',
  },
  {
    id: 'standards',
    category: 'standards',
    title: 'Standards & Other',
    items:
      'OWASP Top 10, CWE, MITRE ATT&CK, MITRE ATLAS, NIST, Jira, Postman, LLM/AI-driven security analytics',
    accent: 'violet',
  },
];

export const CONTACT_DETAILS = {
  email: 'kalyanvalki2000@gmail.com',
  phone: '+91-7287910162',
  location: 'Hyderabad, India',
};
