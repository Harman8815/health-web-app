import Link from "next/link";

const statCards = [
  { title: "Total Balance", value: "$124,500.00", change: "+12.4%", trend: "up" },
  { title: "Income", value: "$8,200.00", change: "+5.2%", trend: "up" },
  { title: "Expenses", value: "$3,100.00", change: "-2.1%", trend: "down" },
  { title: "Savings Rate", value: "62%", change: "+8.3%", trend: "up" },
];

const recentActivity = [
  { date: "Today", description: "Salary Deposit", amount: "+$4,500.00", type: "credit" },
  { date: "Today", description: "Grocery Store", amount: "-$85.50", type: "debit" },
  { date: "Yesterday", description: "Freelance Project", amount: "+$2,100.00", type: "credit" },
  { date: "Yesterday", description: "Utility Bill", amount: "-$120.00", type: "debit" },
  { date: "Oct 24", description: "Online Subscription", amount: "-$14.99", type: "debit" },
];

export default function Dashboard() {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 font-sans dark:bg-black">
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-black/[.04] dark:bg-black/[.8] dark:border-white/[.04]">
        <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-semibold">
                W
              </div>
              <span className="text-lg font-semibold text-foreground tracking-tight">
                Wealth Dashboard
              </span>
            </div>
            <div className="flex items-center gap-4">
              <button className="h-10 px-3 items-center justify-center rounded-full border border-black/[.08] bg-white text-foreground hover:bg-[#f5f5f5] dark:border-white/[.145] dark:bg-black/[.2] dark:text-white dark:hover:bg-[#1a1a1a]">
                Notifications
              </button>
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-medium">
                JD
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col gap-6">
          {/* Welcome section */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold text-foreground tracking-tight">
                Dashboard Overview
              </h1>
              <p className="text-zinc-500 dark:text-zinc-400">
                Welcome back. Here is your financial summary.
              </p>
            </div>
            <Link
              href="/dashboard/transactions"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-black/[.08] bg-white px-4 text-sm font-medium text-foreground shadow-sm hover:bg-[#f5f5f5] dark:border-white/[.145] dark:bg-black/[.2] dark:text-white dark:hover:bg-[#1a1a1a] transition-colors"
            >
              View All Transactions
            </Link>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((stat) => (
              <div
                key={stat.title}
                className="rounded-xl border border-black/[.08] bg-white p-6 shadow-sm dark:border-white/[.145] dark:bg-black/[.2]"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                    {stat.title}
                  </h3>
                  <span className={`h-5 w-5 rounded-full flex items-center justify-center text-xs font-medium ${
                    stat.trend === "up"
                      ? "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400"
                      : "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400"
                  }`}>
                    {stat.trend === "up" ? "▲" : "▼"} {stat.change}
                  </span>
                </div>
                <div className="text-2xl font-semibold text-foreground">{stat.value}</div>
              </div>
            ))}
          </div>

          {/* Activity table */}
          <div className="rounded-xl border border-black/[.08] bg-white p-6 shadow-sm dark:border-white/[.145] dark:bg-black/[.2]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
              <span className="text-sm text-zinc-500 dark:text-zinc-400">
                Last 5 transactions
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-black/[.06] dark:border-white/[.08]">
                    <th className="pb-3 font-medium text-zinc-500 dark:text-zinc-400">Date</th>
                    <th className="pb-3 font-medium text-zinc-500 dark:text-zinc-400">Description</th>
                    <th className="pb-3 font-medium text-zinc-500 dark:text-zinc-400 text-right">Amount</th>
                    <th className="pb-3 font-medium text-zinc-500 dark:text-zinc-400">Type</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[.04] dark:divide-white/[.04]">
                  {recentActivity.map((item) => (
                    <tr key={`${item.date}-${item.description}`} className="hover:bg-[#f5f5f5]/50 dark:hover:bg-[#1a1a1a]/50 transition-colors">
                      <td className="py-3 text-zinc-600 dark:text-zinc-300">{item.date}</td>
                      <td className="py-3 text-foreground">{item.description}</td>
                      <td className="py-3 text-right">
                        <span
                          className={`font-medium ${
                            item.type === "credit"
                              ? "text-green-600 dark:text-green-400"
                              : "text-rose-600 dark:text-rose-400"
                          }`}
                        >
                          {item.amount}
                        </span>
                      </td>
                      <td className="py-3">
                        <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium ${
                          item.type === "credit"
                            ? "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400"
                            : "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400"
                        }`}>
                          {item.type === "credit" ? "Credit" : "Debit"}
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
    </div>
  );
}
