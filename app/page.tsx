"use client";

import { useState } from "react";
import {
	LineChart,
	Line,
	BarChart,
	Bar,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	ResponsiveContainer,
} from "recharts";

// Sample data for charts
const revenueData = [
	{ month: "Jan", revenue: 4200 },
	{ month: "Feb", revenue: 5100 },
	{ month: "Mar", revenue: 4800 },
	{ month: "Apr", revenue: 6200 },
	{ month: "May", revenue: 5900 },
	{ month: "Jun", revenue: 7100 },
];

const visitorData = [
	{ day: "Mon", visitors: 120 },
	{ day: "Tue", visitors: 145 },
	{ day: "Wed", visitors: 132 },
	{ day: "Thu", visitors: 178 },
	{ day: "Fri", visitors: 165 },
	{ day: "Sat", visitors: 89 },
	{ day: "Sun", visitors: 76 },
];

// Sample transactions data
const initialTransactions = [
	{ id: 1, customer: "Alice Johnson", amount: 249.99, date: "2024-01-15", status: "Completed" },
	{ id: 2, customer: "Bob Smith", amount: 89.50, date: "2024-01-14", status: "Pending" },
	{ id: 3, customer: "Carol White", amount: 512.00, date: "2024-01-14", status: "Completed" },
	{ id: 4, customer: "David Brown", amount: 175.25, date: "2024-01-13", status: "Completed" },
	{ id: 5, customer: "Eva Martinez", amount: 320.00, date: "2024-01-12", status: "Refunded" },
];

type SortKey = "customer" | "amount" | "date" | "status";
type SortOrder = "asc" | "desc";

// Stats Card Component
function StatsCard({ title, value, change, isPositive }: {
	title: string;
	value: string;
	change: string;
	isPositive: boolean;
}) {
	return (
		<div className="bg-white rounded-lg shadow p-6">
			<h3 className="text-sm font-medium text-gray-500">{title}</h3>
			<div className="mt-2 flex items-baseline gap-2">
				<p className="text-2xl font-semibold text-gray-900">{value}</p>
				<span className={`text-sm font-medium ${isPositive ? "text-green-600" : "text-red-600"}`}>
					{isPositive ? "↑" : "↓"} {change}
				</span>
			</div>
		</div>
	);
}

export default function Dashboard() {
	const [transactions, setTransactions] = useState(initialTransactions);
	const [sortKey, setSortKey] = useState<SortKey>("date");
	const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

	// Handle table sorting
	const handleSort = (key: SortKey) => {
		const newOrder = sortKey === key && sortOrder === "asc" ? "desc" : "asc";
		setSortKey(key);
		setSortOrder(newOrder);

		const sorted = [...transactions].sort((a, b) => {
			let comparison = 0;
			if (key === "amount") {
				comparison = a.amount - b.amount;
			} else {
				comparison = a[key].localeCompare(b[key]);
			}
			return newOrder === "asc" ? comparison : -comparison;
		});
		setTransactions(sorted);
	};

	const getSortIndicator = (key: SortKey) => {
		if (sortKey !== key) return null;
		return sortOrder === "asc" ? " ↑" : " ↓";
	};

	return (
		<main className="min-h-screen bg-gray-100 p-8">
			<div className="max-w-7xl mx-auto">
				<h1 className="text-3xl font-bold text-gray-900 mb-8">Metric Glance</h1>

				{/* Stats Cards */}
				<div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
					<StatsCard title="Total Revenue" value="$33,300" change="12.5%" isPositive={true} />
					<StatsCard title="Total Orders" value="284" change="8.2%" isPositive={true} />
					<StatsCard title="Avg Order Value" value="$117.25" change="3.1%" isPositive={false} />
					<StatsCard title="Weekly Visitors" value="905" change="15.4%" isPositive={true} />
				</div>

				{/* Charts */}
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
					{/* Revenue Line Chart */}
					<div className="bg-white rounded-lg shadow p-6">
						<h2 className="text-lg font-semibold text-gray-900 mb-4">Revenue Trend</h2>
						<ResponsiveContainer width="100%" height={250}>
							<LineChart data={revenueData}>
								<CartesianGrid strokeDasharray="3 3" />
								<XAxis dataKey="month" />
								<YAxis />
								<Tooltip formatter={(value) => [`$${value}`, "Revenue"]} />
								<Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} />
							</LineChart>
						</ResponsiveContainer>
					</div>

					{/* Visitors Bar Chart */}
					<div className="bg-white rounded-lg shadow p-6">
						<h2 className="text-lg font-semibold text-gray-900 mb-4">Weekly Visitors</h2>
						<ResponsiveContainer width="100%" height={250}>
							<BarChart data={visitorData}>
								<CartesianGrid strokeDasharray="3 3" />
								<XAxis dataKey="day" />
								<YAxis />
								<Tooltip />
								<Bar dataKey="visitors" fill="#10b981" />
							</BarChart>
						</ResponsiveContainer>
					</div>
				</div>

				{/* Transactions Table */}
				<div className="bg-white rounded-lg shadow">
					<div className="p-6 border-b border-gray-200">
						<h2 className="text-lg font-semibold text-gray-900">Recent Transactions</h2>
					</div>
					<div className="overflow-x-auto">
						<table className="w-full">
							<thead className="bg-gray-50">
								<tr>
									<th
										className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
										onClick={() => handleSort("customer")}
									>
										Customer{getSortIndicator("customer")}
									</th>
									<th
										className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
										onClick={() => handleSort("amount")}
									>
										Amount{getSortIndicator("amount")}
									</th>
									<th
										className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
										onClick={() => handleSort("date")}
									>
										Date{getSortIndicator("date")}
									</th>
									<th
										className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
										onClick={() => handleSort("status")}
									>
										Status{getSortIndicator("status")}
									</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-gray-200">
								{transactions.map((transaction) => (
									<tr key={transaction.id} className="hover:bg-gray-50">
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
											{transaction.customer}
										</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
											${transaction.amount.toFixed(2)}
										</td>
										<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
											{transaction.date}
										</td>
										<td className="px-6 py-4 whitespace-nowrap">
											<span
												className={`px-2 py-1 text-xs font-medium rounded-full ${
													transaction.status === "Completed"
														? "bg-green-100 text-green-800"
														: transaction.status === "Pending"
														? "bg-yellow-100 text-yellow-800"
														: "bg-red-100 text-red-800"
												}`}
											>
												{transaction.status}
											</span>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		</main>
	);
}
