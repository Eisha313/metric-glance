export const revenueData = [
  { month: 'Jan', revenue: 12400 },
  { month: 'Feb', revenue: 15800 },
  { month: 'Mar', revenue: 14200 },
  { month: 'Apr', revenue: 18900 },
  { month: 'May', revenue: 21300 },
  { month: 'Jun', revenue: 19800 },
  { month: 'Jul', revenue: 24100 },
  { month: 'Aug', revenue: 22600 },
  { month: 'Sep', revenue: 26400 },
  { month: 'Oct', revenue: 28900 },
  { month: 'Nov', revenue: 31200 },
  { month: 'Dec', revenue: 34500 },
];

export const visitorData = [
  { month: 'Jan', visitors: 4200 },
  { month: 'Feb', visitors: 5100 },
  { month: 'Mar', visitors: 4800 },
  { month: 'Apr', visitors: 6200 },
  { month: 'May', visitors: 7100 },
  { month: 'Jun', visitors: 6800 },
  { month: 'Jul', visitors: 8200 },
  { month: 'Aug', visitors: 7600 },
  { month: 'Sep', visitors: 8900 },
  { month: 'Oct', visitors: 9400 },
  { month: 'Nov', visitors: 10200 },
  { month: 'Dec', visitors: 11500 },
];

export const statsData = [
  {
    title: 'Total Revenue',
    value: '$284,500',
    change: 12.5,
    changeType: 'increase' as const,
  },
  {
    title: 'Total Visitors',
    value: '89,200',
    change: 8.2,
    changeType: 'increase' as const,
  },
  {
    title: 'Conversion Rate',
    value: '3.24%',
    change: -2.1,
    changeType: 'decrease' as const,
  },
  {
    title: 'Avg. Order Value',
    value: '$156.80',
    change: 4.7,
    changeType: 'increase' as const,
  },
];

export interface Transaction {
  id: string;
  customer: string;
  email: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  date: string;
}

export const transactionsData: Transaction[] = [
  {
    id: 'TXN-001',
    customer: 'John Smith',
    email: 'john.smith@email.com',
    amount: 245.00,
    status: 'completed',
    date: '2024-01-15',
  },
  {
    id: 'TXN-002',
    customer: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    amount: 189.50,
    status: 'completed',
    date: '2024-01-14',
  },
  {
    id: 'TXN-003',
    customer: 'Michael Brown',
    email: 'm.brown@email.com',
    amount: 432.00,
    status: 'pending',
    date: '2024-01-14',
  },
  {
    id: 'TXN-004',
    customer: 'Emily Davis',
    email: 'emily.d@email.com',
    amount: 98.75,
    status: 'completed',
    date: '2024-01-13',
  },
  {
    id: 'TXN-005',
    customer: 'Robert Wilson',
    email: 'r.wilson@email.com',
    amount: 567.25,
    status: 'failed',
    date: '2024-01-13',
  },
  {
    id: 'TXN-006',
    customer: 'Lisa Anderson',
    email: 'lisa.a@email.com',
    amount: 312.00,
    status: 'completed',
    date: '2024-01-12',
  },
  {
    id: 'TXN-007',
    customer: 'David Martinez',
    email: 'd.martinez@email.com',
    amount: 178.50,
    status: 'pending',
    date: '2024-01-12',
  },
  {
    id: 'TXN-008',
    customer: 'Jennifer Taylor',
    email: 'j.taylor@email.com',
    amount: 425.00,
    status: 'completed',
    date: '2024-01-11',
  },
];
