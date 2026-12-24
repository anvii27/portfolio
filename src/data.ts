// Edit everything here. Empty strings show as "coming soon". Put images and resume in /public.
export const links = {
  email: "chauhananvi8@gmail.com",
  github: "https://github.com/anvii27",
  linkedin: "https://www.linkedin.com/in/anvi-chauhan-8ab1732b2/",
  substack: "https://substack.com/@anvi659383",
  resume: "/resume.pdf",
};
import me from "./me.png";
export const photo: string = me; // replace src/me.png to change it
export const skills: Record<string, string> = {
  Languages: "Python, C++, TypeScript, JavaScript, SQL",
  "Backend and web":
    "FastAPI, Node.js, REST APIs, React, middleware and rate limiting",
  "Tools and DevOps": "Git, GitHub Actions, Docker, Linux, Render",
  "Data and AI":
    "Pandas, NumPy, Scikit-learn, Gemini and Groq APIs, Power BI, Streamlit",
  "Core CS": "DSA, OOP, DBMS, Computer Networks, Operating Systems",
  "Security and risk": "GRC, TPRM, IT risk",
};
export const certs = [
  "Microsoft Azure AI Fundamentals (AI-900)",
  "Red Hat System Administration",
  "Oracle Academy: Oracle SQL",
  "AWS Educate: Cloud 101",
];
export const wins = [
  "Round 2, Deloitte Hacksplosion (national hackathon)",
  "Qualified for the next stage of Flipkart GRiD 7.0",
  "Senior Coordinator, Programs Team, IEEE Computer Society MUJ",
];
export const jobs = [
  {
    tab: "Indus Towers",
    title: "Risk & Security Intern",
    when: "May to July 2026",
    points: [
      "Built a Python (Pandas) and SQL pipeline that automated weekly compliance reporting, cleaning and validating 1,000+ vendor assessment records for audit preparation",
      "Built 5 Power BI dashboards tracking 15+ vendor KPIs, including SLA compliance and overdue mitigation rates, cutting manual reporting by 3 hours a week",
      "Tracked remediation of 20+ vendors against contractual SLAs and escalated overdue items to the risk committee",
      "Worked with endpoint, vulnerability and data loss data from Intune, Tenable, EDR and Netskope DLP",
    ],
  },
];
// FlyRank: add a second entry here, same shape, with what you really did.
export type Project = {
  name: string;
  text: string;
  problem: string;
  stack: string;
  features: string[];
  image: string;
  github: string;
  demo: string;
};
export const projects: Project[] = [
  {
    name: "Vendor Risk Intelligence Platform",
    text: "Vendor risk assessment and scoring.",
    problem: "Vendor risk is hard to compare without one consistent score.",
    stack: "Python, Streamlit, FastAPI, Isolation Forest, Groq LLM",
    features: [
      "Nine weighted risk factors aligned with NIST CSF and SIG Lite",
      "Anomaly detection and AI risk summaries",
      "CSV exports and dashboards",
    ],
    image: "/vendor.png",
    github: "https://github.com/anvii27/Vendor-Risk-Platform",
    demo: "https://vendor-risk-platform-dihlmsssvn9lqnfdzklfhc.streamlit.app/",
  },
  {
    name: "CodeSense",
    text: "An AI code reviewer.",
    problem: "Code review takes time and early feedback helps.",
    stack: "Python, FastAPI, Gemini API, GitHub Actions",
    features: [
      "AI-assisted code analysis and review",
      "Automated workflow integration",
    ],
    image: "/codesense.png",
    github: "https://github.com/anvii27/AI-Code-Reviewer",
    demo: "https://ai-code-reviewer-7z4p.onrender.com/docs",
  },
  {
    name: "AssistFlow",
    text: "Multi-agent customer support.",
    problem: "Different support queries need different handling.",
    stack: "React, TypeScript, Node.js, Hono",
    features: ["Routes billing, order and support queries to agents"],
    image: "/assistflow.png",
    github: "https://github.com/anvii27/AI-Multi-Agent-SupportSystem",
    demo: "",
  },
];
