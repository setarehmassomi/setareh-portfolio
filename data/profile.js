// All site content lives here. Edit this file to update the portfolio.
export const profile = {
  name: "Setareh Massomi",
  role: "AI Product Manager",
  city: "Tehran, Iran",
  email: "setarehmassomi@gmail.com",
  linkedin: "", // paste your LinkedIn profile URL
  github: "https://github.com/setarehmassomi",   // paste your GitHub profile URL
  repo: "https://github.com/setarehmassomi/setareh-portfolio",     // paste this portfolio's GitHub repo URL
  words: ["discover problems", "write sharp PRDs", "align teams", "build with AI", "ship and measure"],
};

export const stats = [
  { value: 364, label: "invoices recorded in the retail system I built" },
  { value: 33, label: "people using my leave system daily" },
  { value: 14, label: "DevOps, backend and frontend teammates coordinated (up to)" },
  { value: 41, suffix: "%", label: "more committed story points over four sprints" },
];

export const journey = [
  { when: "2021 – 2025", title: "B.A. Business Management", text: "Shahid Beheshti University. Recognized among the highest GPAs in the cohort." },
  { when: "2024", title: "Product Management Bootcamp", text: "Quera, 12 weeks: PRDs, UX, SQL, OKRs and prioritization." },
  { when: "Nov 2024", title: "Intern, AbrNOC", text: "Business development, then the product team." },
  { when: "Feb 2025", title: "Associate Product Manager", text: "Market research, user journeys, backlog and a referral program." },
  { when: "Aug 2025", title: "Product Manager", text: "Owned IaaS, hosting and VPS products from discovery to monitoring." },
  { when: "2025 – now", title: "M.A. Business Design", text: "University of Tehran, Faculty of Entrepreneurship." },
  { when: "Mar 2026 – now", title: "AI Product Manager", text: "Designing and developing internal tools with AI-assisted development." },
];

export const interests = ["AI products", "Product discovery", "Workflow automation", "Business design", "Data-informed decisions"];

export const skills = {
  Product: ["Discovery", "PRDs & user stories", "Roadmap", "Prioritization", "Sprint planning", "Release & QA", "KPIs", "Market analysis"],
  "AI & Build": ["Claude API", "Claude Code", "OpenAI Codex", "Z.ai", "Prompt engineering", "Node.js", "SQLite", "Git"],
  Data: ["SQL (basic)", "Metabase", "Excel (advanced)", "Power BI (basic)", "Funnel analysis"],
  Tools: ["Jira (advanced)", "Confluence", "Figma", "Bizagi", "Google AI Studio", "Alloy"],
};

// Add `demo` or `source` URLs to show link buttons.
export const projects = [
  {
    title: "Retail Management System", tag: "Designed & built",
    text: "One system for goods receiving, inventory, POS, invoicing, petty cash, loyalty, consignment, commissions and reports, with a portal for consignment owners.",
    result: "364 invoices since September 2026",
    tech: ["Node.js", "SQLite", "AI-assisted dev"],
  },
  {
    title: "Leave Management System", tag: "Designed & built",
    text: "Role-based leave requests for employees, managers and HR, with a manager evaluation panel and an HR module.",
    result: "Used daily by 33 people",
    tech: ["Node.js", "SQLite", "RBAC"],
  },
  {
    title: "AI Daily Reporting", tag: "Workflow design",
    text: "Daily reports through Telegram, summarized and structured by Claude, with 1:1 talking points and prioritized blockers for managers.",
    result: "From raw updates to clear next actions",
    tech: ["Telegram Bot", "Claude API", "Automation"],
  },
  {
    title: "Cloud Products (IaaS)", tag: "Product ownership",
    text: "Hosting and VPS products for business and individual customers: requirements, delivery, release and post-launch monitoring at AbrNOC.",
    result: "Cross-functional teams of up to 14",
    tech: ["Jira", "Metabase", "SQL"],
  },
];
