import { Calculator, Code, Database, SquareTerminal, type LucideIcon } from 'lucide-react';

export interface Question {
  prompt: string;
  code?: string;
  options: string[];
  answer: number;
  why: string;
}

export interface Challenge {
  id: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  seconds: number;
  questions: Question[];
}

export const CHALLENGES: Challenge[] = [
  {
    id: 'aptitude',
    title: 'Aptitude sprint',
    icon: Calculator,
    summary: 'The kind of arithmetic and reasoning used in first-round tests.',
    seconds: 300,
    questions: [
      { prompt: 'A train covers 120 km in 90 minutes. What is its speed?', options: ['72 km/h', '80 km/h', '90 km/h', '108 km/h'], answer: 1, why: '90 minutes is 1.5 hours, and 120 ÷ 1.5 = 80 km/h.' },
      { prompt: 'A can finish a job in 12 days and B in 6 days. How long do they take together?', options: ['3 days', '4 days', '5 days', '9 days'], answer: 1, why: 'Together they do 1/12 + 1/6 = 1/4 of the job each day, so 4 days.' },
      { prompt: 'What comes next: 2, 6, 12, 20, 30, …?', options: ['36', '40', '42', '44'], answer: 2, why: 'The differences are 4, 6, 8, 10, so add 12 to get 42.' },
      { prompt: 'A price rises by 20% and then falls by 20%. What is the overall change?', options: ['No change', '4% decrease', '4% increase', '2% decrease'], answer: 1, why: '1.2 × 0.8 = 0.96, which is a 4% decrease.' },
      { prompt: 'The average of five numbers is 18. Four of them add up to 70. What is the fifth?', options: ['18', '20', '22', '24'], answer: 1, why: 'The total is 5 × 18 = 90, and 90 − 70 = 20.' },
    ],
  },
  {
    id: 'sql',
    title: 'SQL check',
    icon: Database,
    summary: 'Joins, grouping and the NULL traps that catch people out.',
    seconds: 240,
    questions: [
      { prompt: 'Which clause filters groups after aggregation?', options: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'], answer: 1, why: 'HAVING runs after GROUP BY, so it can use aggregate results.' },
      { prompt: 'Which join keeps every row of the left table, even without a match?', options: ['INNER JOIN', 'CROSS JOIN', 'LEFT JOIN', 'SELF JOIN'], answer: 2, why: 'LEFT JOIN keeps them all and fills missing right-hand columns with NULL.' },
      { prompt: 'Salaries are 90, 90, 80. What does DENSE_RANK() in descending order give for 80?', options: ['1', '2', '3', 'NULL'], answer: 1, why: 'The tied rows are both 1, and DENSE_RANK does not skip, so 80 is ranked 2.' },
      { prompt: 'A column has the values 10, NULL and 20. What does COUNT(column) return?', options: ['1', '2', '3', 'NULL'], answer: 1, why: 'COUNT(column) ignores NULLs. COUNT(*) would return 3.' },
      { prompt: 'Which command removes a table and its structure completely?', options: ['DELETE', 'TRUNCATE', 'DROP', 'REMOVE'], answer: 2, why: 'DROP removes the table itself. DELETE and TRUNCATE only remove rows.' },
    ],
  },
  {
    id: 'java',
    title: 'Java output',
    icon: Code,
    summary: 'Read the snippet and work out what it prints.',
    seconds: 300,
    questions: [
      { prompt: 'What does this print?', code: 'String a = "sf";\nString b = new String("sf");\nSystem.out.println(a == b);', options: ['true', 'false', 'sf', 'It does not compile'], answer: 1, why: '== compares references. new String() creates a separate object.' },
      { prompt: 'What does this print?', code: 'System.out.println(7 / 2);', options: ['3.5', '3', '4', '3.0'], answer: 1, why: 'Dividing two ints gives an int, so the fraction is dropped.' },
      { prompt: 'What does this print?', code: 'String s = "skill";\ns.toUpperCase();\nSystem.out.println(s);', options: ['SKILL', 'skill', 'Skill', 'null'], answer: 1, why: 'Strings are immutable. The new value was never assigned to s.' },
      { prompt: 'Which collection does not allow duplicates?', options: ['ArrayList', 'LinkedList', 'HashSet', 'Vector'], answer: 2, why: 'Every Set rejects duplicates. The other three are Lists.' },
      { prompt: 'What does this print?', code: 'int x = 5;\nSystem.out.println(x++ + ++x);', options: ['10', '11', '12', '13'], answer: 2, why: 'x++ gives 5 and leaves x at 6. ++x makes it 7. 5 + 7 = 12.' },
    ],
  },
  {
    id: 'python',
    title: 'Python output',
    icon: SquareTerminal,
    summary: 'Short snippets on slicing, references and defaults.',
    seconds: 240,
    questions: [
      { prompt: 'What does this print?', code: 'print("SkillFort"[::-1][:4])', options: ['Skil', 'troF', 'Fort', 'trof'], answer: 1, why: 'Reversed, the string is "troFllikS". Its first four characters are "troF".' },
      { prompt: 'What does this print?', code: 'a = [1, 2]\nb = a\nb.append(3)\nprint(len(a))', options: ['2', '3', '1', 'An error'], answer: 1, why: 'a and b are two names for the same list.' },
      { prompt: 'What does this print?', code: 'print(7 // 2, 7 % 2)', options: ['3.5 1', '3 1', '3 0', '4 1'], answer: 1, why: '// is floor division and % gives the remainder.' },
      { prompt: 'Which of these can be a dictionary key?', options: ['[1, 2]', '{1, 2}', '(1, 2)', '{"a": 1}'], answer: 2, why: 'Keys must be hashable. A tuple of numbers is, while lists, sets and dictionaries are not.' },
      { prompt: 'What does this print?', code: 'def add(x, items=[]):\n    items.append(x)\n    return items\n\nadd(1)\nprint(add(2))', options: ['[2]', '[1, 2]', '[1]', 'None'], answer: 1, why: 'The default list is created once and shared between calls.' },
    ],
  },
];
