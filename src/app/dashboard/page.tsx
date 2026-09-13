export default function Page() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight">Dashboard</h1>
      <p className="mt-2 text-foreground/60">
        Welcome back! Here&rsquo;s an overview of your activity.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {[
          { label: "Total Visits", value: "1,234" },
          { label: "Active Users", value: "56" },
          { label: "Uptime", value: "99.9%" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-foreground/10 p-6"
          >
            <p className="text-sm text-foreground/50">{stat.label}</p>
            <p className="mt-1 text-3xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-xl border border-foreground/10 p-6">
        <h2 className="text-lg font-semibold">Recent Activity</h2>
        <ul className="mt-4 divide-y divide-foreground/10">
          {[
            { action: "User signed up", time: "2 minutes ago" },
            { action: "New deployment completed", time: "1 hour ago" },
            { action: "Database backup created", time: "3 hours ago" },
            { action: "SSL certificate renewed", time: "1 day ago" },
          ].map((item) => (
            <li
              key={item.action}
              className="flex items-center justify-between py-3"
            >
              <span className="text-sm">{item.action}</span>
              <span className="text-xs text-foreground/40">{item.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

