import { ChartColumn, CloudCog, Code, ShieldCheck, type LucideIcon } from 'lucide-react';

export interface MasterClass {
  id: string;
  title: string;
  icon: LucideIcon;
  level: string;
  summary: string;
  takeaways: string[];
}

export const MASTER_CLASSES: MasterClass[] = [
  { id: 'java', title: 'Java full stack: how a real web app is built', icon: Code, level: 'Beginners welcome', summary: 'Follow one feature from the database to the browser, and see what first-round interviews ask about it.', takeaways: ['How the layers of a web application fit together', 'Which Java topics to learn first', 'What a good portfolio project looks like'] },
  { id: 'data', title: 'Data analytics with SQL and Power BI', icon: ChartColumn, level: 'Open to any degree', summary: 'Watch a raw dataset become a dashboard, then see how analysts present it to a manager.', takeaways: ['The SQL an analyst uses every day', 'How to choose the right chart', 'How to explain a finding in plain words'] },
  { id: 'testing', title: 'Testing careers: from manual to automation', icon: ShieldCheck, level: 'Freshers and career switchers', summary: 'What QA teams do all day, where Playwright fits in, and how to prepare for QA interviews.', takeaways: ['How to think in test cases', 'What a first Playwright test looks like', 'How to write a bug report people act on'] },
  { id: 'cloud', title: 'Cloud and DevOps: your first deployment', icon: CloudCog, level: 'Basic computer knowledge', summary: 'Put a small app in a container, ship it to the cloud and see why teams automate every step.', takeaways: ['What DevOps engineers are responsible for', 'Containers explained without jargon', 'A sensible order for learning the tools'] },
];
