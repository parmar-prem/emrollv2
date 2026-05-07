export const NAV_GROUPS = [
  {
    label: 'Projects',
    items: [
      { id: 'dashboard', label: 'Dashboard',  icon: 'grid' },
      { id: 'clients',   label: 'Clients',    icon: 'users' },
      { id: 'projects',  label: 'Projects',   icon: 'folder' },
      { id: 'invoices',  label: 'Invoices',   icon: 'list' },
      { id: 'timesheet', label: 'Timesheet',  icon: 'clock' },
      { id: 'reports',   label: 'Reports',    icon: 'chart' },
    ],
  },
  {
    label: 'HR',
    items: [
      { id: 'hrms',          label: 'HRMS',         icon: 'grid-plus' },
      { id: 'attendance',    label: 'Attendance',   icon: 'clock' },
      { id: 'holidays',      label: 'Holidays',     icon: 'calendar' },
      { id: 'users',         label: 'Users',        icon: 'user' },
      { id: 'hr-manual',     label: 'HR Manual',    icon: 'document' },
      { id: 'reimbursement', label: 'Reimbursement',icon: 'receipt' },
    ],
  },
  {
    label: 'Payroll',
    items: [
      { id: 'payroll',       label: 'Payroll',       icon: 'currency' },
      { id: 'accounts',      label: 'Accounts',      icon: 'ledger' },
      { id: 'profitability', label: 'Profitability', icon: 'trend' },
    ],
  },
];
