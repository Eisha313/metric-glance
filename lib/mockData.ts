export interface RevenueData {
  month: string;
  revenue: number;
  visitors: number;
}

export interface Transaction {
  id: string;
  customer: string;
  email: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  date: string;
}

export interface StatsData {
  title: string;
  value: string;
  change: number;
  changeType: 'increase' | 'decrease';
  period: string;
}

export const revenueData: RevenueData[] = [
  { month: 'Jan', revenue: 45000, visitors: 12400 },
  { month: 'Feb', revenue: 52000, visitors: 14200 },
  { month: 'Mar', revenue: 48000, visitors: 13100 },
  { month: 'Apr', revenue: 61000, visitors: 15800 },
  { month: 'May', revenue: 55000, visitors: 14900 },
  { month: 'Jun', revenue: 67000, visitors: 17200 },
  { month: 'Jul', revenue: 72000, visitors: 18500 },
  { month: 'Aug', revenue: 69000, visitors: 17800 },
  { month: 'Sep', revenue: 78000, visitors: 19200 },
  { month: 'Oct', revenue: 82000, visitors: 20100 },
  { month: 'Nov', revenue: 91000, visitors: 22400 },
  { month: 'Dec', revenue: 98000, visitors: 24800 },
];

export const monthlyRevenueData = revenueData.map((d) => ({
  label: d.month,
  value: d.revenue,
}));

export const quarterlyRevenueData = [
  { label: 'Q1', value: 145000, color: 'bg-blue-500' },
  { label: 'Q2', value: 183000, color: 'bg-green-500' },
  { label: 'Q3', value: 219000, color: 'bg-purple-500' },
  { label: 'Q4', value: 271000, color: 'bg-orange-500' },
];

export const statsData: StatsData[] = [
  {
    title: 'Total Revenue',
    value: '$818,000',
    change: 12.5,
    changeType: 'increase',
    period: 'vs last year',
  },
  {
    title: 'Total Visitors',
    value: '210,400',
    change: 8.2,
    changeType: 'increase',
    period: 'vs last year',
  },
  {
    title: 'Conversion Rate',
    value: '3.24%',
    change: 0.4,
    changeType: 'increase',
    period: 'vs last month',
  },
  {
    title: 'Avg. Order Value',
    value: '$284',
    change: 2.1,
    changeType: 'decrease',
    period: 'vs last month',
  },
];

export const transactions: Transaction[] = [
  {
    id: 'TXN001',
    customer: 'John Smith',
    email: 'john@example.com',
    amount: 1250.00,
    status: 'completed',
    date: '2024-01-15',
  },
  {
    id: 'TXN002',
    customer: 'Sarah Johnson',
    email: 'sarah@example.com',
    amount: 890.50,
    status: 'completed',
    date: '2024-01-15',
  },
  {
    id: 'TXN003',
    customer: 'Mike Wilson',
    email: 'mike@example.com',
    amount: 2100.00,
    status: 'pending',
    date: '2024-01-14',
  },
  {
    id: 'TXN004',
    customer: 'Emily Brown',
    email: 'emily@example.com',
    amount: 450.75,
    status: 'completed',
    date: '2024-01-14',
  },
  {
    id: 'TXN005',
    customer: 'David Lee',
    email: 'david@example.com',
    amount: 3200.00,
    status: 'failed',
    date: '2024-01-13',
  },
  {
    id: 'TXN006',
    customer: 'Lisa Anderson',
    email: 'lisa@example.com',
    amount: 780.25,
    status: 'completed',
    date: '2024-01-13',
  },
  {
    id: 'TXN007',
    customer: 'Chris Taylor',
    email: 'chris@example.com',
    amount: 1890.00,
    status: 'pending',
    date: '2024-01-12',
  },
  {
    id: 'TXN008',
    customer: 'Amanda White',
    email: 'amanda@example.com',
    amount: 560.00,
    status: 'completed',
    date: '2024-01-12',
  },
];