// Every detail here is transcribed from the original story posters in /external/successstories.
const posters = import.meta.glob<string>('../assets/stories/*.webp', { eager: true, import: 'default' });

export const STORY_FIELDS = ['Data', 'Testing', 'Development', 'Engineering'] as const;
export type StoryField = (typeof STORY_FIELDS)[number];

export interface Story {
  slug: string;
  name: string;
  lpa: number;
  company: string;
  role: string;
  degree: string;
  year: number;
  field: StoryField;
}

const RECORDS: Story[] = [
  { slug: 'adharsh-keerthan', name: 'Adharsh Keerthan', lpa: 21, company: 'Tredence', role: 'Snowflake Developer', degree: 'B.Tech IT', year: 2012, field: 'Data' },
  { slug: 'arathy', name: 'Arathy', lpa: 14, company: 'Photon', role: 'PLSQL Developer', degree: 'BSc Computer Science', year: 2020, field: 'Data' },
  { slug: 'arulraj', name: 'Arulraj', lpa: 23, company: 'Birlasoft', role: 'PLSQL Developer', degree: 'BE ECE', year: 2014, field: 'Data' },
  { slug: 'balasubramaniam', name: 'Balasubramaniam', lpa: 15.5, company: 'PwC', role: 'Test Lead Engineer', degree: 'BE ECE', year: 2019, field: 'Testing' },
  { slug: 'bhuvaneshwari', name: 'Bhuvaneshwari', lpa: 16.3, company: 'Infosun', role: 'Java Fullstack Developer', degree: 'BE ECE', year: 2021, field: 'Development' },
  { slug: 'boobalan', name: 'Boobalan R', lpa: 14, company: 'Tata', role: 'Senior Quality Engineer', degree: 'BCA', year: 2020, field: 'Testing' },
  { slug: 'chandhini', name: 'Chandini', lpa: 15, company: 'Orion Innovation', role: 'QA Engineer', degree: 'MCA', year: 2017, field: 'Testing' },
  { slug: 'dharmaraj', name: 'Dharmaraj', lpa: 14.5, company: 'Tredence', role: 'Snowflake Developer', degree: 'BE Mechanical', year: 2015, field: 'Data' },
  { slug: 'gobi', name: 'Gobi', lpa: 16, company: 'CubeSimple', role: 'Java Developer', degree: 'B.Tech IT', year: 2019, field: 'Development' },
  { slug: 'hariharan-ragavendran', name: 'Hariharan Ragavendra', lpa: 14, company: 'IBM', role: 'Data Engineer', degree: 'BE CSE', year: 2019, field: 'Data' },
  { slug: 'harish-babu-1', name: 'Harish Babu', lpa: 19, company: 'Qualitest', role: 'Senior Engineer', degree: 'BSc Computer Science', year: 2019, field: 'Engineering' },
  { slug: 'jegan-bharathiraja', name: 'Jegan Bharathiraja', lpa: 18, company: 'Bounteous x Accolite', role: 'Associate Manager, Testing', degree: 'BE Aeronautical', year: 2015, field: 'Testing' },
  { slug: 'karthi-arumugam', name: 'Karthi Arumugam', lpa: 14, company: 'SharedPro', role: 'QA Analyst', degree: 'ME CAD', year: 2015, field: 'Testing' },
  { slug: 'maheshwaran', name: 'Maheshwaran', lpa: 14.4, company: 'Simelabs', role: 'QA Engineer', degree: 'BE ECE', year: 2012, field: 'Testing' },
  { slug: 'mathavan', name: 'Mathavan', lpa: 24, company: 'Accenture', role: 'Data Engineer', degree: 'B.Tech', year: 2014, field: 'Data' },
  { slug: 'mohana-krishna', name: 'Mohana Krishna', lpa: 14.2, company: 'EY', role: 'DevOps Engineer', degree: 'BE CS', year: 2022, field: 'Development' },
  { slug: 'mohanthi', name: 'Mohanthi', lpa: 14, company: 'Tech Data', role: 'Test Lead', degree: 'B.Tech Mechanical', year: 2019, field: 'Testing' },
  { slug: 'narendran', name: 'Narendran', lpa: 54, company: 'Amazon', role: 'Business Intel Engineer', degree: 'B.Tech CS', year: 2022, field: 'Data' },
  { slug: 'prabhu', name: 'Prabhu', lpa: 21, company: 'Encora', role: 'PLSQL Developer', degree: 'BSc', year: 2016, field: 'Data' },
  { slug: 'pradeep-r', name: 'Pradeep', lpa: 15, company: 'LanceSoft', role: 'Software Testing Engineer', degree: 'BE ECE', year: 2018, field: 'Testing' },
  { slug: 'pragadeesh', name: 'Pragadeesh', lpa: 17, company: 'Mphasis', role: 'Senior Test Engineer', degree: 'BE EEE', year: 2017, field: 'Testing' },
  { slug: 'pratibaa-sankar', name: 'Pratibaa Sankar', lpa: 18, company: 'TEKsystems', role: 'Module Lead', degree: 'BE EEE', year: 2019, field: 'Engineering' },
  { slug: 'praveen-kumar-tennati', name: 'Praveen Kumar Tennati', lpa: 16, company: 'HCLTech', role: 'Senior Technical Lead', degree: 'BE ECE', year: 2015, field: 'Engineering' },
  { slug: 'ragul', name: 'Ragul', lpa: 15.2, company: 'Quantiphi', role: 'Data Engineer', degree: 'BE Mechatronics', year: 2020, field: 'Data' },
  { slug: 'rahul-maran', name: 'Rahul Maran', lpa: 24, company: 'Fidelity Investments', role: 'PLSQL Developer', degree: 'BE ICE', year: 2017, field: 'Data' },
  { slug: 'rajasekar', name: 'Rajasekar', lpa: 14.4, company: 'Deloitte', role: 'Data Engineer', degree: 'B.Com Commerce', year: 2018, field: 'Data' },
  { slug: 'sankar', name: 'Sankar', lpa: 16, company: 'Xevyte', role: 'PLSQL Developer', degree: 'B.Tech IT', year: 2019, field: 'Data' },
  { slug: 'sesha-raja-kumaran', name: 'Sesha Raja Kumaran', lpa: 20, company: 'Qualitest', role: 'Senior Engineer', degree: 'BE', year: 2018, field: 'Engineering' },
  { slug: 'venkata-krishnan', name: 'Venkata Krishnan', lpa: 30, company: 'Moder', role: 'SQL Developer', degree: 'BE Automobile', year: 2015, field: 'Data' },
  { slug: 'vignesh-elangovan', name: 'Vignesh Elangovan', lpa: 20, company: 'Mphasis', role: 'Playwright Test Engineer', degree: 'BE EIE', year: 2018, field: 'Testing' },
];

export const STORIES = RECORDS.map((story) => ({
  ...story,
  poster: posters[`../assets/stories/${story.slug}.webp`],
  alt: `${story.name}, placed at ${story.company} as ${story.role}. Package ${story.lpa} LPA. ${story.degree}, ${story.year} passout.`,
})).sort((a, b) => b.lpa - a.lpa);

/** Job titles that each course prepares for. The posters do not say which course someone took, so neither does the page. */
const JOBS: Record<string, RegExp> = {
  'ai-java-full-stack': /java/i,
  'data-engineering': /data engineer/i,
  'data-analyst': /business intel/i,
  oracle: /sql/i,
  snowflake: /snowflake|data engineer/i,
  'devops-aws': /devops/i,
  'playwright-genai': /test|qa|quality/i,
};

export const storiesFor = (slug: string) => STORIES.filter(({ role }) => JOBS[slug]?.test(role)).slice(0, 4);
