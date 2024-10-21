import { DataPoint } from '@/components/dashboard/LineChart';

export const revenueData: DataPoint[] = [
  { name: 'Jan', value: 42000, previousValue: 38000 },
  { name: 'Feb', value: 48000, previousValue: 42000 },
  { name: 'Mar', value: 45000, previousValue: 44000 },
  { name: 'Apr', value: 52000, previousValue: 48000 },
  { name: 'May', value: 58000, previousValue: 51000 },
  { name: 'Jun', value: 64000, previousValue: 55000 },
  { name: 'Jul', value: 71000, previousValue: 62000 },
];

export const visitorsData: DataPoint[] = [
  { name: 'Jan', value: 12400, previousValue: 10200 },
  { name: 'Feb', value: 14800, previousValue: 11500 },
  { name: 'Mar', value: 13200, previousValue: 12800 },
  { name: 'Apr', value: 16500, previousValue: 14200 },
  { name: 'May', value: 18900, previousValue: 15800 },
  { name: 'Jun', value: 21200, previousValue: 17400 },
  { name: 'Jul', value: 24500, previousValue: 19600 },
];

export const statsData = [
  {
    title: 'Total Revenue',
    value: '$71,240',
    change: 12.5,
    changeType: 'increase' as const,
  },
  {
    title: 'Active Users',
    value: '24,521',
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
    value: '$142.50',
    change: 4.8,
    changeType: 'increase' as const,
  },
];