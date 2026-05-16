export type TaskPriority = 'Low' | 'Medium' | 'High';
export type TaskStatus = 'On Track' | 'At Risk' | 'Completed';

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  dueDate: string;
  status: TaskStatus;
  progress: number;
  project: string;
  assignedTo: string;
}

export const tasks: TaskItem[] = [
  {
    id: 't1',
    title: 'Design new sprint board',
    description: 'Refine task flow, prioritize cards, and prepare stakeholder walkthrough.',
    priority: 'High',
    dueDate: 'May 21',
    status: 'At Risk',
    progress: 48,
    project: 'Workspace Refresh',
    assignedTo: 'Ava',
  },
  {
    id: 't2',
    title: 'Publish weekly roadmap',
    description: 'Compile outcomes, goals, and key metrics for product marketing.',
    priority: 'Medium',
    dueDate: 'May 23',
    status: 'On Track',
    progress: 72,
    project: 'Product Ops',
    assignedTo: 'Liam',
  },
  {
    id: 't3',
    title: 'Client feedback sync',
    description: 'Review research insights and update priorities with design team.',
    priority: 'Low',
    dueDate: 'May 24',
    status: 'On Track',
    progress: 24,
    project: 'Client Success',
    assignedTo: 'Noah',
  },
  {
    id: 't4',
    title: 'Build analytics dashboard',
    description: 'Implement chart widgets, weekly KPIs, and export flows.',
    priority: 'High',
    dueDate: 'May 26',
    status: 'At Risk',
    progress: 54,
    project: 'Insights',
    assignedTo: 'Mia',
  },
  {
    id: 't5',
    title: 'Update onboarding flow',
    description: 'Polish onboarding copy, micro animations, and feature tour.',
    priority: 'Medium',
    dueDate: 'May 28',
    status: 'On Track',
    progress: 86,
    project: 'Growth',
    assignedTo: 'Ethan',
  },
];

export const stats = [
  {
    title: 'Completed Tasks',
    value: '18',
    trend: '+14% this week',
    accent: 'from-violet-400 to-indigo-500',
  },
  {
    title: 'Focus Hours',
    value: '32h',
    trend: '+8% vs last week',
    accent: 'from-cyan-400 to-sky-500',
  },
  {
    title: 'Active Projects',
    value: '7',
    trend: '+2 projects',
    accent: 'from-slate-400 to-violet-500',
  },
  {
    title: 'Productivity',
    value: '92%',
    trend: 'Stable momentum',
    accent: 'from-fuchsia-400 to-pink-500',
  },
];

export const timelineActivity = [
  {
    time: '09:00 AM',
    title: 'Sprint planning meeting',
    detail: 'Aligned team objectives and defined priorities for the week.',
  },
  {
    time: '11:30 AM',
    title: 'Task status review',
    detail: 'Reviewed pending blockers & updated resource assignments.',
  },
  {
    time: '02:00 PM',
    title: 'Design critique',
    detail: 'Finalized visuals for the landing page and onboarding screens.',
  },
  {
    time: '04:15 PM',
    title: 'Deployment prep',
    detail: 'Ready release notes and QA handoff for the next build.',
  },
];

export const teamMembers = [
  { name: 'Ava', initials: 'AV', role: 'Product Lead' },
  { name: 'Liam', initials: 'LM', role: 'Engineer' },
  { name: 'Noah', initials: 'NH', role: 'Designer' },
  { name: 'Mia', initials: 'MA', role: 'Growth' },
];
