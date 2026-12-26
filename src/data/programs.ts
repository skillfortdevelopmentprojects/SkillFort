export const PROGRAM_CATEGORIES = ['Full stack', 'Data', 'AI', 'Cloud and security', 'Testing', 'Marketing'] as const;
export type ProgramCategory = (typeof PROGRAM_CATEGORIES)[number];

export interface Program {
  slug: string;
  name: string;
  category: ProgramCategory;
  summary: string;
  topics: string[];
  roles: string;
}

export const PROGRAMS: Program[] = [
  { slug: 'java-full-stack', name: 'Java Full Stack', category: 'Full stack', summary: 'Build and deploy complete web applications the way enterprise teams do.', topics: ['Core Java', 'Spring Boot', 'SQL', 'REST APIs', 'React'], roles: 'Java developer, full stack developer' },
  { slug: 'python-full-stack', name: 'Python Full Stack', category: 'Full stack', summary: 'Go from Python basics to web frameworks, databases and working APIs.', topics: ['Python', 'Django', 'SQL', 'REST APIs', 'React'], roles: 'Python developer, full stack developer' },
  { slug: 'mern-mean', name: 'MERN / MEAN', category: 'Full stack', summary: 'Use one language, JavaScript, across the browser, server and database.', topics: ['MongoDB', 'Express', 'React or Angular', 'Node.js'], roles: 'Front-end developer, MERN developer' },
  { slug: 'dotnet-php', name: '.NET / PHP', category: 'Full stack', summary: 'Two established back-end stacks behind business software everywhere.', topics: ['C# and ASP.NET', 'PHP', 'SQL', 'MVC'], roles: '.NET developer, PHP developer' },
  { slug: 'data-engineering', name: 'Data Engineering', category: 'Data', summary: 'Build the pipelines that move, clean and store data at scale.', topics: ['SQL', 'Python', 'Spark', 'Data warehousing', 'ETL'], roles: 'Data engineer, Snowflake developer' },
  { slug: 'data-analyst', name: 'Data Analyst', category: 'Data', summary: 'Turn raw tables into dashboards and answers a manager can act on.', topics: ['Excel', 'SQL', 'Power BI', 'Statistics'], roles: 'Data analyst, BI analyst' },
  { slug: 'data-science', name: 'Data Science', category: 'Data', summary: 'Explore data, test ideas and build models that predict what comes next.', topics: ['Python', 'Pandas', 'Statistics', 'Machine learning'], roles: 'Data scientist, junior ML engineer' },
  { slug: 'oracle-plsql', name: 'Oracle SQL / PLSQL', category: 'Data', summary: 'Write the queries, procedures and packages enterprise systems run on.', topics: ['SQL', 'Joins and tuning', 'Procedures', 'Triggers', 'Packages'], roles: 'PLSQL developer, SQL developer' },
  { slug: 'ai-ml', name: 'AI / ML', category: 'AI', summary: 'Learn how models are trained, tested and put to work in products.', topics: ['Python', 'Supervised learning', 'Neural networks', 'Model evaluation'], roles: 'ML engineer, AI engineer' },
  { slug: 'gen-ai', name: 'Gen AI', category: 'AI', summary: 'Build applications on top of large language models.', topics: ['Prompt design', 'LLM APIs', 'Embeddings', 'Retrieval'], roles: 'Gen AI developer, AI application engineer' },
  { slug: 'agentic-ai', name: 'Agentic AI', category: 'AI', summary: 'Create AI systems that plan, use tools and finish multi-step work.', topics: ['Agents', 'Tool use', 'Workflows', 'Guardrails'], roles: 'AI engineer, automation engineer' },
  { slug: 'devops-aws', name: 'DevOps / AWS', category: 'Cloud and security', summary: 'Ship software reliably with cloud services, containers and pipelines.', topics: ['Linux', 'AWS', 'Docker', 'Kubernetes', 'CI/CD'], roles: 'DevOps engineer, cloud engineer' },
  { slug: 'cyber-security', name: 'Cyber Security', category: 'Cloud and security', summary: 'Find weaknesses, watch for attacks and protect systems.', topics: ['Networking', 'Vulnerability assessment', 'SIEM', 'Incident response'], roles: 'Security analyst, SOC analyst' },
  { slug: 'playwright-testing', name: 'Playwright Automation Testing', category: 'Testing', summary: 'Automate browser tests with one of the most modern tools in QA.', topics: ['Test design', 'TypeScript', 'Playwright', 'API testing', 'CI runs'], roles: 'Automation tester, QA engineer' },
  { slug: 'digital-marketing', name: 'Digital Marketing', category: 'Marketing', summary: 'Plan, run and measure campaigns across search and social.', topics: ['SEO', 'Google Ads', 'Social media', 'Analytics'], roles: 'Digital marketing executive, SEO analyst' },
];
