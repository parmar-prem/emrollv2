export const STAT_CARDS = [
  { key: 'clients',   label: 'Total Clients',      value: '128',      badge: { text: '112 Active', tone: 'green' },         sub: '16 in onboarding',       delta: null },
  { key: 'projects',  label: 'Active Projects',    value: '47',       badge: { text: '34 Hourly · 13 Fixed', tone: 'ink' }, sub: '6 closing this month',   delta: null },
  { key: 'employees', label: 'Total Employees',    value: '212',      badge: { text: '9 On Probation', tone: 'coral' },     sub: '3 joining next week',    delta: null },
  { key: 'revenue',   label: 'Revenue This Month', value: '$486,210', badge: null,                                          sub: 'vs $441,890 last month', delta: { dir: 'up', value: '10.0%' } },
];

export const PENDING_APPROVALS = [
  { id: 'a1', employee: 'Sarah Khanna',  project: 'Acme · Mobile App',        date: 'May 06', hours: '7.5h'  },
  { id: 'a2', employee: 'Marcus Liu',    project: 'Northwind · Brand Refresh', date: 'May 06', hours: '6.0h'  },
  { id: 'a3', employee: 'Priya Vasudev', project: 'Lumen · Internal Tools',   date: 'May 06', hours: '8.0h'  },
  { id: 'a4', employee: 'Diego Alvarez', project: 'Hatch · Onboarding Flow',  date: 'May 05', hours: '4.25h' },
  { id: 'a5', employee: 'Hannah Reilly', project: 'Acme · Mobile App',        date: 'May 05', hours: '7.0h'  },
];

export const REVENUE_CHART = [
  { month: 'Jan', value: 312, current: false },
  { month: 'Feb', value: 358, current: false },
  { month: 'Mar', value: 401, current: false },
  { month: 'Apr', value: 441, current: false },
  { month: 'May', value: 486, current: true  },
];

export const UTILISATION_ROWS = [
  { id: 'u1', name: 'Sarah Khanna',  dept: 'Engineering', logged: 168, expected: 168, status: 'On Track' },
  { id: 'u2', name: 'Marcus Liu',    dept: 'Design',      logged: 142, expected: 168, status: 'Under'    },
  { id: 'u3', name: 'Priya Vasudev', dept: 'Engineering', logged: 184, expected: 168, status: 'Over'     },
  { id: 'u4', name: 'Diego Alvarez', dept: 'Strategy',    logged: 162, expected: 168, status: 'On Track' },
  { id: 'u5', name: 'Hannah Reilly', dept: 'Engineering', logged: 171, expected: 168, status: 'On Track' },
  { id: 'u6', name: 'Owen Tanaka',   dept: 'Design',      logged: 134, expected: 168, status: 'Under'    },
  { id: 'u7', name: 'Ines Moreau',   dept: 'Operations',  logged: 165, expected: 168, status: 'On Track' },
  { id: 'u8', name: 'Felix Park',    dept: 'Engineering', logged: 192, expected: 168, status: 'Over'     },
];

export const QUICK_STATS = [
  { key: 'invites',  label: 'Invite Stats',   value: '8',  caption: 'Pending invites',         cta: 'Resend all' },
  { key: 'leaves',   label: 'Leave Requests', value: '5',  caption: 'Awaiting approval today', cta: 'Review'     },
  { key: 'expenses', label: 'Expense Claims', value: '11', caption: 'Awaiting reimbursement',  cta: 'Open queue' },
];

export const ACTIVITY_FEED = [
  { id: 'f1', who: 'Sarah K.',  what: 'submitted 3 time logs',     when: '2h ago'  },
  { id: 'f2', who: 'Marcus L.', what: 'requested PTO May 12 — 14', when: '3h ago'  },
  { id: 'f3', who: 'Priya V.',  what: 'closed project "Lumen v2"', when: '5h ago'  },
  { id: 'f4', who: 'Diego A.',  what: 'filed expense $214.50',     when: '6h ago'  },
  { id: 'f5', who: 'Hannah R.', what: 'updated client "Acme Corp"',when: '8h ago'  },
  { id: 'f6', who: 'Owen T.',   what: 'logged 6.0h on "Hatch"',    when: '10h ago' },
  { id: 'f7', who: 'Ines M.',   what: 'invited 2 new employees',   when: 'yest.'   },
  { id: 'f8', who: 'Felix P.',  what: 'completed quarterly review', when: 'yest.'   },
];

export const HOLIDAYS = [
  { id: 'h1', name: 'Buddha Purnima',   date: 'May 12', type: 'Optional' },
  { id: 'h2', name: 'Memorial Day',     date: 'May 26', type: 'Regional' },
  { id: 'h3', name: 'Eid al-Adha',      date: 'Jun 06', type: 'Optional' },
  { id: 'h4', name: 'Independence Day', date: 'Jul 04', type: 'National' },
  { id: 'h5', name: "Founders' Day",   date: 'Jul 18', type: 'Regional' },
  { id: 'h6', name: 'Labor Day',        date: 'Sep 01', type: 'National' },
  { id: 'h7', name: 'Diwali',           date: 'Oct 21', type: 'National' },
  { id: 'h8', name: 'Thanksgiving',     date: 'Nov 27', type: 'National' },
];

export const BURN_VS_PLAN = [
  { label: 'Engineering', logged: 412, target: 480 },
  { label: 'Design',      logged: 168, target: 200 },
  { label: 'Strategy',    logged: 96,  target: 120 },
];
