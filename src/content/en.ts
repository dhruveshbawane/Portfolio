import type { Content } from "./types.ts";
import { METRICS } from "./site.ts";

const n = new Intl.NumberFormat("en-GB");
const alerts = `${n.format(METRICS.alerts)}+`;
const endpoints = `${n.format(METRICS.endpoints)}+`;
const satisfaction = `${METRICS.satisfaction}%+`;

export const en: Content = {
  locale: "en",
  meta: {
    title: "Dhruvesh Bawane | Cybersecurity",
    description: "Cybersecurity professional focused on security operations, SIEM and detection engineering. Experience, the VANTAGE and Overwatch projects, education and certifications.",
  },
  nav: [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "certifications", label: "Certifications" },
    { id: "contact", label: "Contact" },
  ],
  ui: {
    skip: "Skip to content", mainNav: "Main navigation", menu: "Menu", close: "Close menu", email: "Email", theme: "Theme", chooseTheme: "Choose a theme",
    language: "Language", cv: "Download CV", cvLong: "Download CV (PDF)", top: "Back to top", home: "Dhruvesh Bawane, start of page", newTab: "opens in a new tab",
    connect: "Get in touch", closeConnect: "Close contact links", copyEmail: "Copy email address", copied: "Address copied", pause: "Pause moving text", play: "Resume moving text", views: "Choose a view",
  },
  hero: {
    tagline: "Cybersecurity professional focused on defensive security, threat detection and security operations.",
    projects: "Explore Projects",
    experience: "Read Experience",
    alerts: "Security alerts investigated and resolved",
    endpoints: "Endpoints protected through application control",
    field: `A visual representation of ${alerts} security alerts investigated and resolved.`,
  },
  about: {
    title: { text: "About", fit: 2.4 },
    lead: "I investigate **security alerts**, tune the **detections** behind them and help protect **thousands of endpoints** through application control.",
    body: "My work connects operations with engineering. I onboard log sources, keep sensors healthy, test detection rules and follow an alert back to its cause. In my own labs, I build and document the same process from the ground up.",
    focusTitle: "What I work on",
    focus: [
      { name: "Security operations", proof: "Alert investigation, incident triage, remediation and escalation" },
      { name: "SIEM operations", proof: "Monitoring and log analysis, from log ingestion to agent health" },
      { name: "Detection engineering", proof: "Rules created, tuned and tested at work and in my VANTAGE lab" },
      { name: "Endpoint security and application control", proof: "Endpoint protection, investigation, allowlisting and blocklisting" },
      { name: "Vulnerability management", proof: "Review, prioritisation and remediation tracking" },
      { name: "Identity and access management", proof: "Account permissions, MFA, privileged and guest access" },
      { name: "Security assessments and governance", proof: "Applications, networks, firewalls and accounts" },
    ],
  },
  experience: {
    title: { text: "Experience", fit: 4.28 },
    employer: { name: "T.D. Williamson India Pvt. Ltd.", place: "Vadodara, India", period: "September 2024 – Present" },
    roles: [
      {
        title: ["IT Security", "Analyst I"],
        period: "June 2026 – Present",
        figures: [{ value: alerts, label: "alerts resolved" }, { value: endpoints, label: "endpoints protected" }],
        points: [
          `Investigated and resolved **${alerts} security alerts** through event investigation, log analysis and incident triage.`,
          "Investigated suspicious activity and remediated affected endpoints using **SIEM and endpoint detection and response (EDR) platforms**.",
          "Worked on **SIEM log ingestion, agent onboarding and agent management**, including health checks of security sensors.",
          "Created, tuned and tested **detection rules** to improve alert quality and reduce false positives.",
          "Managed **application allowlisting and blocklisting** as part of **endpoint protection**.",
          "Managed **vulnerability assessment and remediation**, from reviewing and prioritising findings to coordinating and tracking fixes.",
          "Supported identity and permission management with **MFA, privileged access and guest-user reviews**.",
          "Performed **security assessments and audits** of enterprise applications, endpoints, networks, firewalls and administrative accounts against recognised security baselines.",
        ],
      },
      {
        title: ["IT Service Desk", "Analyst I"],
        period: "July 2025 – May 2026",
        context: "Managed help desk responsibilities alongside hands-on cybersecurity work and training with the cybersecurity team.",
        points: [
          "Handled **security alerts, reported phishing and suspicious activity**, and escalated possible threats.",
          "Carried out **endpoint investigation and remediation** and supported **application control and vulnerability management**.",
          "Performed security checks of user activity, device compliance and system logs.",
          "Managed **user accounts**, permissions and access policies using least-privilege practices.",
          "Supported an **operating system migration** and device management alongside the Security and Infrastructure teams.",
        ],
      },
      {
        title: ["IT Service Desk", "Trainee"],
        period: "September 2024 – July 2025",
        context: "Internship",
        figures: [{ value: satisfaction, label: "internal user satisfaction" }],
        points: [
          "Monitored IT systems and **security logs**, reporting unusual activity for review.",
          "Documented technical issues, security incidents and resolutions; maintained knowledge-base and security awareness materials.",
          "Built hands-on experience with **endpoint security, directory administration, VPNs** and network troubleshooting.",
          "Followed **ITIL practices** to record, track and resolve IT incidents.",
          `Maintained **${satisfaction} internal user satisfaction**.`,
        ],
        award: { before: "Received the ", name: "TDW Act-As-One Award", after: " for resolving a critical field incident outside regular working hours." },
      },
    ],
  },
  skills: {
    title: { text: "Technical Skills", fit: 6.55 },
    note: "My practical skills. The tools are listed separately below.",
    groups: [
      { name: "Security Operations and Incident Response", items: ["Security alert investigation and incident triage", "Incident handling, endpoint investigation and remediation", "Suspicious activity analysis and security event escalation"] },
      { name: "SIEM Monitoring and Detection Engineering", items: ["SIEM monitoring, log analysis and telemetry validation", "Detection rule tuning and false-positive reduction", "Log source onboarding and agent management"] },
      { name: "Endpoint Security and Application Control", items: ["Endpoint detection, investigation and response", "Application allowlisting and blocklisting", "Endpoint agent deployment and health monitoring"] },
      { name: "Vulnerability Management", items: ["Vulnerability assessment and finding analysis", "Risk-based prioritisation and remediation tracking", "Vulnerability reporting and exposure management"] },
      { name: "Identity and Access Management", items: ["Directory permissions and policy management", "MFA and privileged access reviews", "Identity lifecycle and access governance"] },
      { name: "Network Security", items: ["VPN and network troubleshooting", "Firewall configuration and security review", "Network security monitoring and traffic analysis"] },
      { name: "Security Assessments and Governance", items: ["Enterprise application and endpoint security assessments", "Access, configuration and security control audits", "Network, firewall and administrative account audits"] },
    ],
  },
  tools: {
    title: { text: "Tools & Platforms", fit: 7.56 },
    note: "Technologies I know from hands-on work, labs and study.",
    groups: [
      { name: "Endpoint Security & SIEM", tools: ["Elastic Security", "Microsoft Defender XDR", "SentinelOne"] },
      { name: "Application Control & Endpoint Management", tools: ["Airlock Digital", "Microsoft Intune", "Microsoft Configuration Manager (SCCM)"] },
      { name: "Vulnerability Management", tools: ["Tenable Nessus"] },
      { name: "Network Security", tools: ["Cisco Meraki", "Palo Alto Panorama", "Netskope", "Cisco ASA"] },
      { name: "Identity & Access Management", tools: ["Microsoft Active Directory", "Group Policy"] },
      { name: "Cloud Platforms", tools: ["Microsoft Azure"] },
      { name: "Data Security & Governance", tools: ["Varonis"] },
      { name: "Cyber Threat Intelligence", tools: ["Recorded Future"] },
      { name: "Email Security", tools: ["Abnormal Security"] },
      { name: "IT Service Management", tools: ["ServiceNow"] },
      { name: "Virtualisation & Lab Infrastructure", tools: ["VMware Workstation"] },
    ],
  },
  projects: {
    title: { text: "Projects", fit: 3.67 },
    note: "Two independent lab projects. Both are public, documented and open to inspection.",
    linkTitles: { dashboard: "Live Dashboard", report: "Project Report", source: "Source Code" },
    items: [
      {
        key: "vantage", name: "VANTAGE", fit: 3.2,
        kind: "Security Monitoring & Detection Engineering",
        summary: [
          "An independent SIEM, detection engineering and security operations lab on the Elastic Stack. It collects events from Windows, Linux and the network and raises alerts with **36 detection rules**.",
          "A rule only counts as working after **a real event on a lab machine raised its alert**. All 36 rules have passed that test.",
        ],
        meta: [
          { label: "Running in the lab", value: "Elastic Security, Sysmon, Suricata, Windows event logs, PowerShell script block logging" },
          { label: "Tested offline", value: "7 Sigma rules on stored events, 4 YARA rules on harmless sample files" },
          { label: "Focus", value: "Detection Engineering, Threat Hunting, Investigation Workflows, MITRE ATT&CK" },
        ],
        figures: [{ value: "36", label: "detection rules, each tested end to end" }, { value: "24", label: "test scenarios run live" }, { value: "6", label: "written investigations" }],
        flowTitle: "How an event becomes an alert",
        flow: [
          { name: "Collect", detail: "Elastic Agent, Sysmon and Suricata" },
          { name: "Anonymise", detail: "Private names and addresses become aliases" },
          { name: "Store", detail: "Elasticsearch" },
          { name: "Detect", detail: "36 rules, checked every five minutes" },
          { name: "Investigate", detail: "Alert traced back to its event" },
        ],
        views: [
          { label: "Overview", alt: "VANTAGE dashboard overview with 522 alerts, 125 of high severity, and 36 of 36 rules validated" },
          { label: "Alert evidence", alt: "Kibana alert: web server process started a shell, mapped to MITRE ATT&CK technique T1505.003, Web Shell" },
        ],
        links: { dashboard: "Explore 522 recorded lab alerts", report: "Architecture, detection rules, tests and findings (PDF)", source: "Rules, tests and documentation" },
      },
      {
        key: "overwatch", name: "OVERWATCH", fit: 4.4,
        kind: "Automated Vulnerability Assessment & Risk Prioritisation",
        summary: [
          "An independent vulnerability management project. Its Python pipeline collects findings from Tenable Nessus, **links each one to an asset** and ranks it by severity and asset criticality.",
          "A raw scan lists hundreds of findings. Overwatch shows **which system is affected and what to review first**.",
        ],
        meta: [
          { label: "Technology", value: "Python and Tenable Nessus" },
          { label: "Focus", value: "Vulnerability Collection, Asset Attribution, Risk Prioritisation, Asset Criticality, Interactive Reporting" },
        ],
        figures: [{ value: "361", label: "findings in the lab dataset" }, { value: "3", label: "assets with their own criticality" }, { value: "32", label: "automated tests" }],
        flowTitle: "How a finding becomes a priority",
        flow: [
          { name: "Collect", detail: "Nessus REST API, host by host" },
          { name: "Attribute", detail: "Every finding keeps its asset" },
          { name: "Score", detail: "Severity × asset criticality" },
          { name: "Sanitise", detail: "Private values are removed" },
          { name: "Report", detail: "CSV and interactive dashboard" },
        ],
        views: [
          { label: "Dashboard", alt: "Overwatch dashboard with 361 findings on three lab assets and a list of top priority findings" },
          { label: "Finding details", alt: "Finding details for the Apache Tomcat AJP weakness Ghostcat: CVSS 9.8, priority 12 of 12, listed in the CISA catalog of known exploited vulnerabilities" },
        ],
        links: { dashboard: "Search and filter 361 findings", report: "Method, results and limits (PDF)", source: "Pipeline, tests and public dataset" },
      },
    ],
  },
  education: {
    title: { text: "Education", fit: 3.95 },
    degree: "Bachelor of Technology in",
    subject: ["Computer Science", "and Engineering"],
    university: "Parul University",
    place: "Vadodara, Gujarat, India",
    facts: [
      { label: "CGPA", value: "7.13 / 10" },
      { label: "Classification", value: "First Class" },
      { label: "Period", value: "September 2021 – December 2025" },
    ],
    rankTitle: "Academic rankings",
    ranks: [
      { place: 195, total: 4793, label: "Course-wise rank", sentence: "195 out of 4,793" },
      { place: 161, total: 1632, label: "Specialisation-wise rank", sentence: "161 out of 1,632" },
    ],
    rankNote: "B.Tech in Computer Science and Engineering, as stated on the university rank certificate.",
    courseworkTitle: "Relevant coursework",
    coursework: [
      { name: "Cybersecurity", items: ["Information and Network Security", "Cryptography Fundamentals", "Cyber Security", "Digital Forensics"] },
      { name: "Computer Science", items: ["Computer Networks", "Operating Systems", "Data Structures and Algorithms", "Database Management Systems"] },
      { name: "Mathematics", items: ["Calculus", "Linear Algebra", "Differential Equations", "Probability and Statistics", "Numerical and Quantitative Methods"] },
      { name: "Artificial Intelligence", items: ["Machine Learning", "Statistical Learning and Data Analysis"] },
    ],
  },
  certifications: {
    title: { text: "Certifications", fit: 5.65 },
    note: "Professional certifications and training",
    issuer: "Issuer", earned: "Earned", validUntil: "Valid through",
    items: [
      { earned: "January 2, 2026", valid: "January 2, 2029", action: "Verify credential" },
      { earned: "December 1, 2025", action: "Verify credential" },
      { earned: "September 19, 2025", action: "View credential" },
      { earned: "September 3, 2025", action: "View credential" },
      { earned: "January 13, 2026", valid: "January 13, 2029", action: "View certificate" },
      { earned: "June 2024", action: "View certificate" },
    ],
  },
  contact: {
    lineOne: { text: "Let’s talk", fit: 3.9 },
    lineTwo: { text: "Security.", fit: 3.62 },
    text: "Open to conversations on cybersecurity, security research, emerging threats and technical ideas.",
    links: { email: "Write me directly", linkedin: "Connect professionally", github: "Code and projects", cv: "PDF" },
  },
  footer: { nav: "Sections", elsewhere: "Elsewhere", rights: "All rights reserved." },
};
