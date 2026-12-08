
import {
  Activity,
  Apple,
  Droplets,
  Weight,
  ArrowUpRight,
} from "lucide-react";

const stats = [
  {
    title: "Body Weight",
    value: "80.0",
    unit: "kg",
    note: "Latest measurement",
    icon: Weight,
  },
  {
    title: "Calories",
    value: "2,450",
    unit: "kcal",
    note: "Daily consumption",
    icon: Apple,
  },
  {
    title: "Water Intake",
    value: "2.1",
    unit: "L",
    note: "Daily hydration",
    icon: Droplets,
  },
  {
    title: "Activity",
    value: "65",
    unit: "min",
    note: "Today's movement",
    icon: Activity,
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Page heading */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-400">Overview / Dashboard</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Your health progress at a glance.
          </p>
        </div>

        <button className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium hover:bg-gray-50">
          Last 7 days
        </button>
      </div>

      {/* Statistics */}
      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-gray-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{stat.title}</p>
                <Icon size={19} className="text-emerald-600" />
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-3xl font-bold">{stat.value}</span>
                <span className="text-sm text-gray-400">{stat.unit}</span>
              </div>

              <p className="mt-2 text-xs text-gray-400">{stat.note}</p>
            </div>
          );
        })}
      </section>

      {/* Main content */}
      <section className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold">Health Overview</h2>
              <p className="mt-1 text-sm text-gray-400">
                Track your weekly consistency.
              </p>
            </div>
            <ArrowUpRight size={20} className="text-gray-400" />
          </div>

          <div className="mt-8 flex h-52 items-end justify-between gap-4">
            {[45, 65, 55, 80, 60, 90, 70].map((height, index) => (
              <div key={index} className="flex h-full flex-1 flex-col justify-end gap-3">
                <div
                  className="w-full rounded-t-md bg-emerald-500/80"
                  style={{ height: `${height}%` }}
                />
                <span className="text-center text-xs text-gray-400">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="font-semibold">Today's Progress</h2>
          <p className="mt-1 text-sm text-gray-400">
            Daily nutrition target
          </p>

          <div className="mt-8">
            <div className="flex items-end justify-between">
              <span className="text-3xl font-bold">2,450</span>
              <span className="text-sm text-gray-400">/ 2,800 kcal</span>
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-gray-100">
              <div className="h-full w-[87.5%] rounded-full bg-emerald-500" />
            </div>

            <p className="mt-3 text-xs text-gray-400">
              350 kcal remaining
            </p>
          </div>
        </div>
      </section>

      {/* Quick access */}
      <section>
        <h2 className="mb-4 font-semibold">Health Management</h2>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            ["Health", "/health", "Manage body measurements"],
            ["Nutrition", "/nutrition", "Track food and nutrients"],
            ["Fitness", "/fitness", "Manage workouts"],
            ["Analytics", "/analytics", "Review your progress"],
          ].map(([title, href, description]) => (
            <a
              key={href}
              href={href}
              className="rounded-xl border border-gray-200 bg-white p-5 transition hover:border-emerald-300 hover:shadow-sm"
            >
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-gray-400">{description}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
