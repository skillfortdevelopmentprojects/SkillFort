import { Bug, Code, Database, MessagesSquare, SquareTerminal, type LucideIcon } from 'lucide-react';

export interface LearningTrack {
  id: string;
  title: string;
  icon: LucideIcon;
  intro: string;
  questions: { q: string; a: string }[];
}

export const LEARNING_TRACKS: LearningTrack[] = [
  {
    id: 'sql',
    title: 'SQL',
    icon: Database,
    intro: 'Developers, testers and analysts all get asked SQL. If you only prepare one topic, make it this one.',
    questions: [
      { q: 'What is the difference between WHERE and HAVING?', a: 'WHERE filters rows before they are grouped. HAVING filters groups after GROUP BY has run, so it can use aggregates such as COUNT(*) > 5. WHERE cannot.' },
      { q: 'How do you find the second-highest salary?', a: 'Rank the distinct salaries and pick the second: SELECT salary FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS r FROM employees) t WHERE r = 2. DENSE_RANK matters here because two people may share the top salary.' },
      { q: 'What does a LEFT JOIN return?', a: 'Every row from the left table, with matching values from the right table. Where nothing matches, the right-hand columns are NULL. An INNER JOIN would drop those rows.' },
      { q: 'What is the difference between RANK and DENSE_RANK?', a: 'Both give tied rows the same number. RANK then skips ahead (1, 1, 3), while DENSE_RANK does not (1, 1, 2).' },
      { q: 'Why does WHERE column = NULL return nothing?', a: 'NULL means unknown, so comparing anything with it gives unknown rather than true. Use IS NULL or IS NOT NULL.' },
    ],
  },
  {
    id: 'java',
    title: 'Core Java',
    icon: Code,
    intro: 'The fundamentals that open almost every Java interview, before anyone mentions Spring.',
    questions: [
      { q: 'What is the difference between == and equals()?', a: 'For objects, == checks whether two references point to the same object. equals() checks whether they are equal in value, if the class overrides it. String does, so compare strings with equals().' },
      { q: 'Why is String immutable?', a: 'It lets the JVM share literals in the string pool, makes strings safe to use across threads, and keeps their hash codes stable as map keys. Methods such as toUpperCase() return a new String.' },
      { q: 'When would you use an interface instead of an abstract class?', a: 'Use an interface to describe what unrelated classes can do, since a class can implement several. Use an abstract class when closely related classes share state or code.' },
      { q: 'How does HashMap find a value?', a: 'It uses the key’s hashCode() to choose a bucket, then equals() to find the exact key within it. That is why you must override both methods together.' },
      { q: 'What is the difference between checked and unchecked exceptions?', a: 'The compiler makes you catch or declare checked exceptions, such as IOException. Unchecked ones extend RuntimeException and usually point to a bug, such as a null reference.' },
    ],
  },
  {
    id: 'python',
    title: 'Python',
    icon: SquareTerminal,
    intro: 'A friendly first language, and a common one in data, automation and AI roles.',
    questions: [
      { q: 'What is the difference between a list and a tuple?', a: 'A list can be changed after you create it and a tuple cannot. A tuple of hashable items can also be a dictionary key, which a list never can.' },
      { q: 'What is a list comprehension?', a: 'A compact way to build a list from an iterable: [n * n for n in range(10) if n % 2 == 0] gives the squares of the even numbers below ten.' },
      { q: 'Why is a mutable default argument a problem?', a: 'Defaults are created once, when the function is defined. With def add(x, items=[]), every call shares the same list. Use None as the default and create the list inside.' },
      { q: 'What do *args and **kwargs do?', a: '*args collects extra positional arguments into a tuple. **kwargs collects extra keyword arguments into a dictionary.' },
      { q: 'What is a generator?', a: 'A function that uses yield to hand back one value at a time. It keeps only its current state in memory, which suits large files and long sequences.' },
    ],
  },
  {
    id: 'testing',
    title: 'Software testing',
    icon: Bug,
    intro: 'QA interviews look for how you think. Use these to practise explaining, not reciting.',
    questions: [
      { q: 'What is the difference between severity and priority?', a: 'Severity is how badly a defect affects the system. Priority is how soon it should be fixed. A wrong logo on the home page is low severity but high priority.' },
      { q: 'What is the difference between smoke and regression testing?', a: 'A smoke test is a quick check that a new build is stable enough to test. Regression testing is a broader check that a change has not broken what already worked.' },
      { q: 'How would you test a login page?', a: 'Start with valid details, then wrong and empty ones. Move on to field limits, password masking, lockout, session timeout, keyboard use, and behaviour on a slow network.' },
      { q: 'What belongs in a good bug report?', a: 'A clear title, steps to reproduce, expected and actual results, the environment and build, and a screenshot or log. Another person should be able to repeat it without asking you.' },
      { q: 'When should a test not be automated?', a: 'When it runs rarely, when the feature is still changing, or when it needs human judgement, such as whether a layout feels right.' },
    ],
  },
  {
    id: 'hr',
    title: 'HR rounds',
    icon: MessagesSquare,
    intro: 'Short, honest and specific beats polished. Say these answers aloud until they sound like you.',
    questions: [
      { q: 'Tell me about yourself.', a: 'Keep it under ninety seconds: what you do now, one or two things you have built or handled, and why this role is the next step. Leave out what the resume already says.' },
      { q: 'How do I explain a career gap?', a: 'Give the reason in a sentence, then talk about what you have done since, such as a course, a project or practice. Be truthful, because background checks will confirm your dates.' },
      { q: 'Why do you want to move from non-IT to IT?', a: 'Point to something real: a process you wanted to automate, or data you started to analyse. Then connect a strength from your current job to the new role.' },
      { q: 'What salary do you expect?', a: 'Research the range for the role and city first. Give a range you would accept, and say you are open to discussing the full package.' },
      { q: 'Do you have any questions for us?', a: 'Always ask one or two. What the first three months look like, or how the team reviews work, both show that you are picturing yourself in the job.' },
    ],
  },
];
