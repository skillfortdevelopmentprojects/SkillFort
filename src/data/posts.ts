export interface Post {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  sections: { heading: string; text: string }[];
}

export const POSTS: Post[] = [
  {
    slug: 'non-it-to-it-roadmap',
    category: 'Career switch',
    title: 'Moving from non-IT to IT: a realistic roadmap',
    excerpt: 'You can switch without quitting your job. Here is how to choose a role, find the time and use the experience you already have.',
    sections: [
      { heading: 'Pick a role that values your background', text: 'A support executive already knows how to follow a problem to its cause, which is most of a testing job. Someone from accounts reads numbers all day, which is a head start in data analysis. The fastest switch uses what you know as a bridge. Write down five things you do every week, then ask which IT role needs them.' },
      { heading: 'Study around your job', text: 'Two focused hours a day beats a heroic weekend that you cannot repeat. Look for a batch that starts before or after your shift, and keep one longer block each week for project work. Tell your family what you are doing, because protected time is easier to keep.' },
      { heading: 'Build one thing you can show', text: 'Choose a problem from your current job and solve it with your new skill. A dashboard of call volumes or a small tool that cleans a spreadsheet says more than a list of topics. It also gives you an interview story that nobody else has.' },
      { heading: 'Tell a clear story', text: 'Interviewers will ask why you want to move. Have an answer that is specific and true, and connect it to the role. Reliability, communication and knowing how customers behave are all strengths. Say so plainly.' },
    ],
  },
  {
    slug: 'explain-a-career-gap',
    category: 'Interviews',
    title: 'How to explain a career gap in an interview',
    excerpt: 'A gap does not end your chances. A calm, honest answer and recent work to back it up will carry you a long way.',
    sections: [
      { heading: 'Be brief and truthful', text: 'Give the reason in one or two sentences and stop. You do not owe anyone your medical history or family details. Never cover a gap with invented experience, because background checks compare your dates with official records.' },
      { heading: 'Show what you have done recently', text: 'The real worry behind the question is whether your skills are current. Answer that one directly. Mention the course you finished, the project you built and what you learned from it, then offer to walk through it.' },
      { heading: 'Practise the turn', text: 'The hardest part is moving from the gap to the role. Try: “That is behind me now. Since then I have been working on data pipelines, and that is why this job caught my eye.” Say it aloud until it feels ordinary.' },
    ],
  },
  {
    slug: 'java-or-python',
    category: 'Choosing a course',
    title: 'Java or Python full stack: which should you pick?',
    excerpt: 'Both lead to good first jobs. The right choice depends on the companies you want and the way you like to learn.',
    sections: [
      { heading: 'Where Java leads', text: 'Banks, insurers and large service companies run a great deal of Java. If you are aiming for enterprise teams, Java with Spring Boot is a natural fit. Its strict types feel slow at first, but they catch mistakes early and make large codebases easier to follow.' },
      { heading: 'Where Python leads', text: 'Python is common in data, automation and AI work, and in smaller product teams. It is quick to read and write, so beginners see results sooner. It also keeps the door open if you later move towards data engineering or machine learning.' },
      { heading: 'How to decide', text: 'Write the same small program in both, such as a to-do list with a database. Notice which one you want to keep working on. Then search job boards in your city for each, and count the openings that match your experience.' },
    ],
  },
  {
    slug: 'what-qa-interviewers-test',
    category: 'Interviews',
    title: 'What interviewers look for in testing roles',
    excerpt: 'Definitions will not get you through a QA interview. Curiosity, structure and clear reporting will.',
    sections: [
      { heading: 'Think like a user', text: 'You may be handed a login page or a payment form and asked to test it. Resist listing everything at once. Say who the users are and what must never go wrong, then work outwards from there to the odd cases.' },
      { heading: 'Know one tool properly', text: 'If your resume says Playwright, be ready to describe a test you wrote: what it checked, how it found elements and what made it fail. One tool you understand is worth more than six you have only installed.' },
      { heading: 'Report it so someone can fix it', text: 'Interviewers often ask you to describe a defect. Give the steps, what you expected, what happened and how serious it is. Then explain your reasoning on priority, because that conversation is a daily part of the job.' },
    ],
  },
  {
    slug: 'sql-patterns-for-interviews',
    category: 'Skills',
    title: 'Four SQL patterns worth knowing by heart',
    excerpt: 'Most screening rounds are built from the same few ideas. Learn these and unfamiliar questions start to look familiar.',
    sections: [
      { heading: 'Join, then group', text: 'Total sales per customer, employees per department, orders per month: all of these are a join followed by GROUP BY. Before you write one, say how many rows you expect back. It is the quickest way to spot a bad join.' },
      { heading: 'Rank within a group', text: 'For the top earner in each department, use ROW_NUMBER() or DENSE_RANK() with PARTITION BY department and ORDER BY salary DESC, then keep rank 1 in an outer query. Choose DENSE_RANK if ties should all appear.' },
      { heading: 'Find what is missing', text: 'Customers with no orders is a LEFT JOIN with WHERE orders.id IS NULL, or a NOT EXISTS subquery. Take care with NOT IN, because a single NULL in the list makes it return nothing.' },
      { heading: 'Spot duplicates', text: 'GROUP BY the columns that should be unique and add HAVING COUNT(*) > 1. Interviewers usually follow with “now delete the extras”, which brings you back to ROW_NUMBER().' },
    ],
  },
  {
    slug: 'resume-that-gets-read',
    category: 'Resumes',
    title: 'Write a resume that survives the first thirty seconds',
    excerpt: 'Recruiters skim. Put the evidence where their eyes land, and leave out anything you cannot defend.',
    sections: [
      { heading: 'Lead with what you can do', text: 'Open with two lines that name your target role and your strongest skills. Skip the objective about seeking a challenging position. Everyone has that sentence, and nobody reads it.' },
      { heading: 'Describe results, not duties', text: '“Responsible for reports” tells a recruiter very little. “Rebuilt the weekly sales report in Power BI, so the team stopped copying data by hand” shows a problem, an action and an outcome.' },
      { heading: 'Match the job, honestly', text: 'Use the words from the job description wherever they are true for you, and reorder your skills to fit. Do not add tools you have never used. A single follow-up question will expose it, and it will cast doubt on everything else.' },
    ],
  },
];

export const readingMinutes = (post: Post) =>
  Math.max(1, Math.round(post.sections.reduce((total, s) => total + s.text.split(' ').length, 0) / 180));
