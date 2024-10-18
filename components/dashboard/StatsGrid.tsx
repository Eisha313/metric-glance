import { StatsCard } from "./StatsCard";
import { formatCurrency, formatNumber } from "@/lib/utils";
import {
  CurrencyDollarIcon,
  UsersIcon,
  ShoppingCartIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline";

const stats = [
  {
    title: "Total Revenue",
    value: formatCurrency(124500),
    change: 12.5,
    icon: <CurrencyDollarIcon className="w-5 h-5" />,
  },
  {
    title: "Total Visitors",
    value: formatNumber(45231),
    change: 8.2,
    icon: <UsersIcon className="w-5 h-5" />,
  },
  {
    title: "Total Orders",
    value: formatNumber(1234),
    change: -3.1,
    icon: <ShoppingCartIcon className="w-5 h-5" />,
  },
  {
    title: "Conversion Rate",
    value: "2.73%",
    change: 4.6,
    icon: <ChartBarIcon className="w-5 h-5" />,
  },
];

export function StatsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <StatsCard
          key={stat.title}
          title={stat.title}
          value={stat.value}
          change={stat.change}
          icon={stat.icon}
        />
      ))}
    </div>
  );
}
