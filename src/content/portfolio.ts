
export const profile = {
  name: "Khalid Ahamed",
  role: "Cybersecurity Generalists",
  headline: "Cybersecurity Analyst | GRC | Information Security | Risk | Compliance",
  intro:
    "Focused on cybersecurity operations, threat analysis, vulnerability assessment, application security, and information security governance. Interested in building practical security capabilities through risk-based approaches and structured security frameworks.",
  github: "https://github.com/khalidahamed22",
  linkedin: "https://www.linkedin.com/in/khalidahamed/",
  email: "khalidahamed100@gmail.com",
  phone: "+94 769967175",
  about: [
    "My focus areas include security monitoring, threat investigation, vulnerability assessment, application security, and information security risk management.",
    "I also develop practical knowledge of governance, risk, and compliance through security framework implementation projects, documentation, control mapping, and audit preparation.",
    "My objective is to strengthen organisational security through effective threat detection, risk management, security controls, and continuous improvement."
  ]
};

export const expertise = [
  {
    title: "SOC Operations",
    text: "Security alert triage, log analysis, incident investigation, escalation, and security monitoring."
  },
  {
    title: "Threat Analysis",
    text: "Threat intelligence, indicators of compromise, malicious activity analysis, and threat hunting."
  },
  {
    title: "Vulnerability Assessment",
    text: "Vulnerability identification, risk prioritisation, CVSS analysis, remediation tracking, and verification."
  },
  {
    title: "Application Security",
    text: "SAST, DAST, application security testing, and identification of common web application vulnerabilities."
  },
  {
    title: "GRC & Risk Management",
    text: "Information security risk assessment, risk treatment, security policies, and control documentation."
  },
  {
    title: "Security Frameworks",
    text: "ISO/IEC 27001:2022, NIST CSF 2.0, IT general controls, and security compliance assessment."
  }
];

export const projects = [
  {
    tag: "GRC Project 01",
    title: "ISO/IEC 27001:2022 ISMS Implementation",
    summary:
      "Developed a simulated end-to-end Information Security Management System (ISMS) implementation for a fictional SaaS financial technology company, CloudLedger Technologies (Pvt) Ltd.",
    scope: [
      "Organisational context and ISMS scope",
      "Information security risk assessment",
      "Asset register and risk register",
      "Risk treatment plan and Statement of Applicability",
      "Information security policies and procedures",
      "Control implementation planning",
      "Security evidence registers and sample records",
      "Internal audit programme and audit documentation",
      "Management review framework",
      "Corrective action management",
      "ISO 27001 readiness assessment framework"
    ],
    meta: [
      ["Framework", "ISO/IEC 27001:2022"],
      ["Organisation", "CloudLedger Technologies (Pvt) Ltd"],
      ["Project Type", "Simulated ISMS Implementation"]
    ],
    link: "https://github.com/khalidahamed22/iso27001-isms-implementation"
  },
  {
    tag: "GRC Project 02",
    title: "NIST Cybersecurity Framework (CSF) 2.0 Assessment",
    summary:
      "Conducted a simulated cybersecurity assessment for CloudLedger Technologies (Pvt) Ltd using NIST CSF 2.0. The project demonstrates how to establish cybersecurity profiles, identify gaps, prioritise risks, and develop a structured improvement roadmap.",
    scope: [
      "Organisational context and assessment scope",
      "NIST CSF 2.0 assessment methodology",
      "Current Cybersecurity Profile",
      "Target Cybersecurity Profile",
      "Current vs Target Gap Assessment",
      "Assessment of 12 representative CSF Subcategories",
      "Cybersecurity Risk Register",
      "Risk Prioritisation Matrix",
      "Cybersecurity Improvement Plan",
      "Six-month Implementation Roadmap",
      "Executive Assessment Report",
      "Evidence and Documentation Index"
    ],
    meta: [
      ["Framework", "NIST Cybersecurity Framework 2.0"],
      ["Organisation", "CloudLedger Technologies (Pvt) Ltd"],
      ["Project Type", "Simulated Cybersecurity Assessment"],
      ["Assessment Coverage", "Six CSF Functions and 12 representative Subcategories"]
    ],
    link: "https://github.com/khalidahamed22/nist-csf-2.0-assessment"
  },
  {
    tag: "Application Security Project 03",
    title: "Website Vulnerability Assessment",
    summary:
      "Developed a simulated web application vulnerability assessment for NovaCart Technologies (Pvt) Ltd, a fictional e-commerce organisation. The project demonstrates vulnerability identification, security risk analysis, remediation planning, and retesting.",
    scope: [
      "Assessment planning and scope definition",
      "OWASP-based assessment methodology",
      "Target information and application profiling",
      "Simulated web application vulnerability findings",
      "Vulnerability severity and risk prioritisation",
      "Detailed vulnerability findings register",
      "Security remediation recommendations",
      "Remediation tracking and ownership",
      "Simulated vulnerability retesting",
      "Final assessment report"
    ],
    meta: [
      ["Framework", "OWASP Top 10:2025"],
      ["Assessment Reference", "OWASP Web Security Testing Guide"],
      ["Scoring Reference", "CVSS v4.0"],
      ["Organisation", "NovaCart Technologies (Pvt) Ltd"],
      ["Project Type", "Simulated Web Application Assessment"]
    ],
    link: "https://github.com/khalidahamed22/website-vulnerability-assessment"
  }
] as const;

export const disclaimer =
  "All three projects use fictional organisations and are simulated portfolio exercises. They do not represent independently verified organisational implementations, audits, penetration tests, or certifications.";
