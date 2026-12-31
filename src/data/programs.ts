import { COURSE_FACTS, type CourseFacts } from './courseFacts';
import fees from './fees.json';

/** Fee in rupees. `original` must be a price the course was really sold at, as it shows a discount. */
export interface Price {
  current: number;
  original?: number;
}

const FEES: Record<string, Price | undefined> = fees.courses;
/** The fees are a stand-in until someone sets the real ones, so search engines are not told about them. */
export const FEES_ARE_FINAL = !fees.placeholder;

export const PROGRAM_CATEGORIES = ['Full stack', 'Data', 'AI', 'Cloud and security', 'Testing', 'Enterprise', 'Marketing'] as const;
export type ProgramCategory = (typeof PROGRAM_CATEGORIES)[number];

export interface Program extends CourseFacts {
  slug: string;
  name: string;
  category: ProgramCategory;
  summary: string;
  topics: string[];
  roles: string;
  weeks: number;
  /** Topics in the syllabus (syllabus.ts), including the capstone. */
  lessons: number;
  level: string;
  price?: Price;
  badge?: 'Premium' | 'Trending' | 'Hot & New';
}

const COURSES: Program[] = [
  { slug: 'ai-java-full-stack', name: 'AI + Java Full Stack', category: 'Full stack', summary: 'Build and deploy complete web applications, with AI built in, the way enterprise teams do.', topics: ['Core Java', 'Spring Boot', 'SQL', 'REST APIs', 'AI integration'], roles: 'Java developer, full stack developer', weeks: 20, lessons: 15, level: 'Beginner to career', badge: 'Premium' },
  { slug: 'ai-python-full-stack', name: 'AI + Python Full Stack', category: 'Full stack', summary: 'Go from Python basics to web frameworks, working APIs and AI features.', topics: ['Python', 'Django or FastAPI', 'SQL', 'REST APIs', 'AI features'], roles: 'Python developer, full stack developer', weeks: 20, lessons: 15, level: 'Beginner to career', badge: 'Premium' },
  { slug: 'mern-mean', name: 'MERN / MEAN', category: 'Full stack', summary: 'Use one language, JavaScript, across the browser, server and database.', topics: ['MongoDB', 'Express', 'React or Angular', 'Node.js'], roles: 'Front-end developer, MERN developer', weeks: 18, lessons: 15, level: 'Beginner to career', badge: 'Trending' },
  { slug: 'dotnet-php', name: '.NET / PHP', category: 'Full stack', summary: 'Two established back-end stacks behind business software everywhere.', topics: ['C# and ASP.NET', 'PHP', 'SQL', 'MVC'], roles: '.NET developer, PHP developer', weeks: 16, lessons: 14, level: 'Beginner to intermediate' },
  { slug: 'data-engineering', name: 'Data Engineering', category: 'Data', summary: 'Build the pipelines that move, clean and store data at scale.', topics: ['SQL', 'Python', 'Spark', 'Data warehousing', 'ETL'], roles: 'Data engineer, ETL developer', weeks: 16, lessons: 17, level: 'Intermediate', badge: 'Trending' },
  { slug: 'data-analyst', name: 'Data Analyst', category: 'Data', summary: 'Turn raw tables into dashboards and answers a manager can act on.', topics: ['Excel', 'SQL', 'Power BI', 'Statistics'], roles: 'Data analyst, BI analyst', weeks: 14, lessons: 16, level: 'Beginner friendly', badge: 'Trending' },
  { slug: 'data-science', name: 'Data Science', category: 'Data', summary: 'Explore data, test ideas and build models that predict what comes next.', topics: ['Python', 'Pandas', 'Statistics', 'Machine learning'], roles: 'Data scientist, junior ML engineer', weeks: 18, lessons: 16, level: 'Intermediate', badge: 'Premium' },
  { slug: 'oracle', name: 'Oracle SQL / PLSQL', category: 'Data', summary: 'Write the queries, procedures and packages enterprise systems run on.', topics: ['SQL', 'Joins and tuning', 'Procedures', 'Triggers', 'Packages'], roles: 'PLSQL developer, SQL developer', weeks: 12, lessons: 16, level: 'Beginner to intermediate' },
  { slug: 'snowflake', name: 'Snowflake', category: 'Data', summary: 'Design, size and share cloud data warehouses on Snowflake.', topics: ['Architecture', 'SnowSQL', 'Warehouse sizing', 'Time Travel', 'Data sharing'], roles: 'Snowflake developer, data engineer', weeks: 8, lessons: 15, level: 'Intermediate', badge: 'Hot & New' },
  { slug: 'ai-ml', name: 'AI / ML', category: 'AI', summary: 'Learn how models are trained, tested and put to work in products.', topics: ['Python', 'Supervised learning', 'Neural networks', 'Model evaluation'], roles: 'ML engineer, AI engineer', weeks: 20, lessons: 14, level: 'Intermediate', badge: 'Hot & New' },
  { slug: 'gen-ai', name: 'Gen AI', category: 'AI', summary: 'Build applications on top of large language models.', topics: ['Prompt design', 'LLM APIs', 'Embeddings', 'Retrieval'], roles: 'Gen AI developer, AI application engineer', weeks: 10, lessons: 15, level: 'Beginner to intermediate', badge: 'Hot & New' },
  { slug: 'agentic-ai', name: 'Agentic AI', category: 'AI', summary: 'Create AI systems that plan, use tools and finish multi-step work.', topics: ['Agents', 'Tool use', 'Workflows', 'Guardrails'], roles: 'AI engineer, automation engineer', weeks: 12, lessons: 19, level: 'Intermediate', badge: 'Hot & New' },
  { slug: 'devops-aws', name: 'DevOps / AWS', category: 'Cloud and security', summary: 'Ship software reliably with cloud services, containers and pipelines.', topics: ['Linux', 'AWS', 'Docker', 'Kubernetes', 'CI/CD'], roles: 'DevOps engineer, cloud engineer', weeks: 16, lessons: 19, level: 'Intermediate', badge: 'Trending' },
  { slug: 'cyber-security', name: 'Cyber Security', category: 'Cloud and security', summary: 'Find weaknesses, watch for attacks and protect systems.', topics: ['Networking', 'Vulnerability assessment', 'SIEM', 'Incident response'], roles: 'Security analyst, SOC analyst', weeks: 16, lessons: 13, level: 'Beginner to intermediate', badge: 'Trending' },
  { slug: 'playwright-genai', name: 'Playwright + Gen AI', category: 'Testing', summary: 'Automate browser tests with a modern QA tool, and use AI to help write them.', topics: ['Test design', 'TypeScript', 'Playwright', 'API testing', 'AI-assisted tests'], roles: 'Automation tester, QA engineer', weeks: 12, lessons: 15, level: 'Beginner to intermediate', badge: 'Hot & New' },
  { slug: 'rpa', name: 'RPA', category: 'Enterprise', summary: 'Automate repetitive work in operations, finance and shared services.', topics: ['Process mapping', 'UiPath workflows', 'REFramework'], roles: 'RPA developer, automation analyst', weeks: 10, lessons: 13, level: 'Beginner to intermediate', badge: 'Hot & New' },
  { slug: 'sap', name: 'SAP', category: 'Enterprise', summary: 'Learn how large companies run finance, purchasing and sales on SAP.', topics: ['ERP processes', 'SAP navigation', 'FI, MM and SD overview'], roles: 'SAP consultant, SAP support analyst', weeks: 14, lessons: 12, level: 'Beginner to intermediate' },
  { slug: 'digital-marketing', name: 'Digital Marketing', category: 'Marketing', summary: 'Plan, run and measure campaigns across search and social.', topics: ['SEO', 'Google Ads', 'Social media', 'Analytics'], roles: 'Digital marketing executive, SEO analyst', weeks: 10, lessons: 16, level: 'Beginner friendly', badge: 'Trending' },
];

export const PROGRAMS: Program[] = COURSES.map((course) => ({ ...course, price: FEES[course.slug], ...COURSE_FACTS[course.slug] }));

/** The badge also decides which row a course appears in, so the two always agree. */
export const TRENDING = PROGRAMS.filter(({ badge }) => badge === 'Trending');
export const HOT_AND_NEW = PROGRAMS.filter(({ badge }) => badge === 'Hot & New');

/** Looks courses up by slug, in the order given. Unknown slugs are skipped. */
export const programsBySlug = (slugs: readonly string[]) => slugs.flatMap((slug) => PROGRAMS.find((program) => program.slug === slug) ?? []);
