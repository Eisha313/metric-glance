export const revenueData = [
  { month: 'Jan', revenue: 45000 },
  { month: 'Feb', revenue: 52000 },
  { month: 'Mar', revenue: 48000 },
  { month: 'Apr', revenue: 61000 },
  { month: 'May', revenue: 55000 },
  { month: 'Jun', revenue: 67000 },
  { month: 'Jul', revenue: 72000 },
  { month: 'Aug', revenue: 69000 },
  { month: 'Sep', revenue: 78000 },
  { month: 'Oct', revenue: 82000 },
  { month: 'Nov', revenue: 79000 },
  { month: 'Dec', revenue: 91000 },
];

export const visitorData = [
  { month: 'Jan', visitors: 12500 },
  { month: 'Feb', visitors: 14200 },
  { month: 'Mar', visitors: 13800 },
  { month: 'Apr', visitors: 16500 },
  { month: 'May', visitors: 15200 },
  { month: 'Jun', visitors: 18900 },
  { month: 'Jul', visitors: 21000 },
  { month: 'Aug', visitors: 19500 },
  { month: 'Sep', visitors: 22800 },
  { month: 'Oct', visitors: 24500 },
  { month: 'Nov', visitors: 23200 },
  { month: 'Dec', visitors: 27800 },
];

export const statsData = {
  totalRevenue: {
    value: 739000,
    change: 12.5,
    label: 'Total Revenue',
    prefix: '$',
  },
  totalVisitors: {
    value: 229900,
    change: 8.2,
    label: 'Total Visitors',
  },
  conversionRate: {
    value: 3.24,
    change: -0.4,
    label: 'Conversion Rate',
    suffix: '%',
  },
  avgOrderValue: {
    value: 156.42,
    change: 4.1,
    label: 'Avg Order Value',
    prefix: '$',
  },
};

export const transactionsData = [
  { id: 'TXN001', customer: 'Alice Johnson', amount: 234.50, status: 'completed', date: '2024-01-15' },
  { id: 'TXN002', customer: 'Bob Smith', amount: 189.00, status: 'completed', date: '2024-01-15' },
  { id: 'TXN003', customer: 'Carol White', amount: 445.25, status: 'pending', date: '2024-01-14' },
  { id: 'TXN004', customer: 'David Brown', amount: 92.80, status: 'completed', date: '2024-01-14' },
  { id: 'TXN005', customer: 'Eva Martinez', amount: 567.00, status: 'failed', date: '2024-01-13' },
  { id: 'TXN006', customer: 'Frank Lee', amount: 123.45, status: 'completed', date: '2024-01-13' },
  { id: 'TXN007', customer: 'Grace Kim', amount: 298.90, status: 'pending', date: '2024-01-12' },
  { id: 'TXN008', customer: 'Henry Wilson', amount: 412.00, status: 'completed', date: '2024-01-12' },
];
