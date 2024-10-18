import { ArrowUpIcon, ArrowDownIcon } from "@heroicons/react/24/solid";
import { cn, formatPercentage } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string;
  change: number;
  changeLabel?: string;
  icon?: React.ReactNode;
}

export function StatsCard({
  title,
  value,
  change,
  changeLabel = "vs last period",
  icon,
}: StatsCardProps) {
  const isPositive = change >= 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-500">{title}</span>
        {icon && (
          <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
            {icon}
          </div>
        )}
      </div>
      <div className="mt-4">
        <span className="text-3xl font-bold text-gray-900">{value}</span>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <div
          className={cn(
            "flex items-center gap-1 px-2 py-1 rounded-full text-sm font-medium",
            isPositive
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
          )}
        >
          {isPositive ? (
            <ArrowUpIcon className="w-3 h-3" />
          ) : (
            <ArrowDownIcon className="w-3 h-3" />
          )}
          <span>{formatPercentage(change)}</span>
        </div>
        <span className="text-sm text-gray-500">{changeLabel}</span>
      </div>
    </div>
  );
}
