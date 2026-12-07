// ============================================================
//  Portfolio content. Everything on the page is generated
//  from this object, so edit here to update the site.
// ============================================================

const PORTFOLIO = {
  name: "Pasindu Bhawantha Warnasooriya",
  shortName: "Pasindu",
  headline: "Software QA Engineer",
  location: "Colombo, Sri Lanka",
  tagline:
    "I break software before your users do. 3+ years of manual and automated testing across fintech, health tech, insurance, HR tech and applied AI.",

  about: [
    "I'm a Software QA Engineer with 3+ years of experience in manual and automated testing across fintech, health tech, insurance, HR tech, and AI domains.",
    "I build automation frameworks with Playwright (TypeScript) and Selenium (Java), test APIs, and validate AI-driven workflows, including evaluating LLM outputs for accuracy and consistency.",
    "I'm ISTQB CTFL certified and have a track record of improving test coverage and streamlining QA processes in agile, often remote, cross-time-zone teams.",
  ],

  stats: [
    { value: "3+", label: "Years in QA" },
    { value: "45%", label: "More regression coverage" },
    { value: "40%", label: "Faster regression runs" },
    { value: "200+", label: "Defects reported" },
  ],

  // Lines shown in the animated test-run panel in the hero
  terminal: [
    "experience › 3+ years across 5 domains",
    "automation › Playwright (TS) + Selenium (Java)",
    "api › Postman, REST validation",
    "ai › LLM output & workflow validation",
    "ci › GitHub Actions, Jenkins",
    "certified › ISTQB CTFL v4.0",
  ],

  links: {
    email: "bhawantha1002@gmail.com",
    linkedin: "https://www.linkedin.com/in/pasinduwarnasooriya/",
    github: "https://github.com/BhawanthaWarnasooriya99",
    stackoverflow: "https://stackoverflow.com/pasindu-bhawantha-warnasooriya",
    resume: "", // e.g. "resume.pdf" — put a copy of your CV (without references' contact details) in this folder
  },

  experience: [
    {
      role: "Software QA Engineer",
      company: "TheVenture - Accelleo",
      place: "London (Remote - Sri Lanka)",
      period: "Sep 2025 — Present",
      domain: "Defence Domain | Applied AI",
      meta: [],
      points: [
        "Executed end-to-end (E2E) testing, reducing production defects by 25% and improving overall product quality.",
        "Developed and maintained Playwright (TypeScript) automation framework, increasing regression test coverage by 45%.",
        "Implemented CI/CD test integration, improving release speed and reducing deployment time.",
        "Designed comprehensive test scenarios (edge & boundary cases), improving early defect detection and reducing production issues.",
        "Evaluated LLM (AI/ML) outputs, improving accuracy, consistency, and model reliability against client requirements.",
        "Collaborated with developers and ML engineers to resolve defects and optimise system performance.",
      ],
    },
    {
      role: "Software Quality Assurance Engineer",
      company: "MacroActive Limited",
      place: "Auckland, New Zealand (Remote - Sri Lanka)",
      period: "Sep 2024 — Jul 2025 (10 months)",
      domain: "Health & Fitness Tech | SaaS | Creator Economy",
      meta: [],
      points: [
        "Designed and executed detailed test cases and test plans to ensure high test coverage across product features.",
        "Performed functional, non-functional, and exploratory testing to identify critical defects and usability issues.",
        "Developed Playwright automation scripts in TypeScript, reducing regression testing time by 40%.",
        "Conducted cross-browser and cross-device testing across 10+ browser/OS combinations using BrowserStack to ensure a consistent user experience.",
        "Managed the bug lifecycle using JIRA, ensuring transparent tracking and timely resolution of defects.",
        "Collaborated with cross-functional teams across 3+ time zones to align QA efforts with sprint and release goals.",
        "Communicated test progress, risks, and quality metrics clearly to stakeholders to support informed decision-making.",
      ],
    },
    {
      role: "Quality Assurance Engineer",
      company: "Dash IT Business Solutions",
      place: "Moratuwa, Sri Lanka",
      period: "Apr 2024 — Jun 2025 (1 year and 2 months)",
      domain: "Healthcare Technology | Insurance Tech | SaaS | FinTech",
      meta: [["Key Projects", "GPS Health, Walter"]],
      points: [
        "Participated in creating and refining test plans and test cases to maximise coverage.",
        "Executed manual testing aligned with test plans, identifying and reporting over 200 defects to improve product quality.",
        "Maintained clear communication with stakeholders on testing progress and quality status.",
      ],
    },
    {
      role: "Quality Engineer Intern",
      company: "Electrobeam (Pvt) Ltd",
      place: "Colombo, Sri Lanka",
      period: "Jan 2023 — Oct 2023 (10 months)",
      domain: "Recruitment Technology | HR Tech | SaaS",
      meta: [["Product", "Hiretrace (applicant tracking system)"]],
      points: [
        "Contributed to the development of the test plan and test cases.",
        "Set up 80% of the QA automation environment, including tool configurations and project structure.",
        "Developed and executed Selenium automation scripts covering 75% of core application functionality, improving testing efficiency by 50%.",
        "Generated detailed Extent Reports in Selenium with TestNG for each product release.",
        "Conducted manual testing for each sprint according to the test plan.",
        "Logged and tracked defects using Jira, collaborating with developers for timely fixes.",
      ],
    },
  ],

  skills: {
    "Test Automation": ["Playwright", "Selenium WebDriver", "TestNG", "Postman", "API Testing"],
    Languages: ["TypeScript", "Java", "SQL"],
    "AI & GenAI Testing": ["LLM Output Validation", "AI Workflow Testing", "Prompt & Response Validation"],
    "Tools & DevOps": ["Git", "GitHub Actions", "Jenkins", "AWS (EC2, S3)", "BrowserStack", "JIRA", "Agile"],
    Databases: ["MySQL", "Microsoft SQL Server"],
    "Soft Skills": ["Analytical Thinking", "Communication", "Adaptability", "Teamwork", "Creativity"],
  },

  projects: [
    {
      title: "Hybrid TestNG Framework with Selenium 4",
      description:
        "A hybrid test automation framework combining a data-driven approach with the Page Object Model and Page Factory pattern, with Extent Reports for rich test reporting.",
      tags: ["Selenium 4", "Java", "TestNG", "POM", "Extent Reports"],
      repo: "https://github.com/BhawanthaWarnasooriya99/Intellij_Selenium4HybridTestNGFramework",
      link: "",
    },
    {
      title: "Edu Smart",
      description: "A smart tool for online education. Final-year research project built with machine learning and NLP.",
      tags: ["Python", "Machine Learning", "NLP"],
      repo: "",
      link: "",
    },
    {
      title: "Time Table Management System",
      description: "A fully functional desktop application for creating and managing timetables.",
      tags: ["C#", "Azure DB", "Visual Studio"],
      repo: "",
      link: "",
    },
  ],

  certifications: [
    { name: "ISTQB Certified Tester Foundation Level (CTFL) v4.0", issuer: "ISTQB", date: "Jun 2026" },
    { name: "Software Quality Assurance Professional Program — Grade A", issuer: "SLIIT", date: "Jan 2024" },
    { name: "Microsoft Certified: Azure Fundamentals (AZ-900)", issuer: "Microsoft", date: "" },
    { name: "Certificate in Computer Networking and Administration", issuer: "NIBM", date: "" },
    { name: "Diploma in IT with E-Commerce", issuer: "ESOFT", date: "" },
    { name: "Diploma in English", issuer: "ESOFT", date: "" },
  ],

  education: [
    {
      degree: "BSc (Hons) in Information Technology",
      school: "Sri Lanka Institute of Information Technology (SLIIT)",
      period: "2019 — 2023",
    },
    {
      degree: "GCE A/L & O/L",
      school: "Sri Dharmaloka College, Kelaniya",
      period: "2015 — 2018",
    },
  ],

  activities: ["Member of AIESEC, SLIIT", "Coordinator, school IT society", "Committee member, school commerce society"],
};
