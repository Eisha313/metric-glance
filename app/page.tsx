import StatsGrid from '@/components/dashboard/StatsGrid';
import LineChart from '@/components/dashboard/LineChart';
import BarChart from '@/components/dashboard/BarChart';
import TransactionsTable from '@/components/dashboard/TransactionsTable';
import DateRangeSelector from '@/components/dashboard/DateRangeSelector';
import FilterPanel from '@/components/dashboard/FilterPanel';

export default function Home() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Track your key business metrics at a glance</p>
        </div>
        <DateRangeSelector />
      </div>

      <FilterPanel />

      <StatsGrid />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LineChart />
        <BarChart />
      </div>

      <TransactionsTable />
    </div>
  );
}