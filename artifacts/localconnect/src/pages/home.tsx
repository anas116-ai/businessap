import { useGetDashboardSummary, useGetRecentActivity, useGetCategoryCounts } from "@workspace/api-client-react";
import { Briefcase, Store, ShoppingBag, Wrench, Building2, CalendarDays, Users, AlertCircle, TrendingUp } from "lucide-react";
import { Link } from "wouter";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";
import { JOB_CATEGORY_LABELS, BUSINESS_CATEGORY_LABELS, SERVICE_CATEGORY_LABELS, label } from "@/lib/categoryLabels";

const CHART_COLORS = ["#E07B39", "#0D9488", "#F59E0B", "#6366F1", "#EC4899", "#10B981", "#3B82F6", "#8B5CF6"];

const ACTIVITY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  job: Briefcase, product: ShoppingBag, business: Store, event: CalendarDays,
};

export function Home() {
  const { data: summary, isLoading: isLoadingSummary } = useGetDashboardSummary();
  const { data: recentActivity, isLoading: isLoadingActivity } = useGetRecentActivity({ limit: 8 });
  const { data: categoryCounts } = useGetCategoryCounts();

  const statCards = [
    { label: "Total Jobs", value: summary?.totalJobs || 0, icon: Briefcase, color: "text-blue-500", bg: "bg-blue-500/10", link: "/jobs" },
    { label: "Businesses", value: summary?.totalBusinesses || 0, icon: Store, color: "text-orange-500", bg: "bg-orange-500/10", link: "/businesses" },
    { label: "Products", value: summary?.totalProducts || 0, icon: ShoppingBag, color: "text-green-500", bg: "bg-green-500/10", link: "/products" },
    { label: "Services", value: summary?.totalServices || 0, icon: Wrench, color: "text-purple-500", bg: "bg-purple-500/10", link: "/services" },
    { label: "Properties", value: summary?.totalProperties || 0, icon: Building2, color: "text-indigo-500", bg: "bg-indigo-500/10", link: "/properties" },
    { label: "Events", value: summary?.totalEvents || 0, icon: CalendarDays, color: "text-pink-500", bg: "bg-pink-500/10", link: "/events" },
    { label: "Urgent Jobs", value: summary?.urgentJobsCount || 0, icon: AlertCircle, color: "text-red-500", bg: "bg-red-500/10", link: "/jobs" },
    { label: "Total Users", value: summary?.totalUsers || 0, icon: Users, color: "text-primary", bg: "bg-primary/10", link: "/profile" },
  ];

  const jobChartData = (categoryCounts?.jobCategories ?? []).slice(0, 8).map((j) => ({
    name: label(JOB_CATEGORY_LABELS, j.category).replace(/ & /, " &\n"),
    count: j.count,
  }));

  const bizChartData = (categoryCounts?.businessCategories ?? []).slice(0, 7).map((b) => ({
    name: label(BUSINESS_CATEGORY_LABELS, b.category),
    value: b.count,
  }));

  const svcChartData = (categoryCounts?.serviceCategories ?? []).slice(0, 6).map((s) => ({
    name: label(SERVICE_CATEGORY_LABELS, s.category),
    count: s.count,
  }));

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground font-display">
          Welcome to LocalConnect
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl">
          The bustling digital bazaar for your town. Find work, buy local, hire pros, and grow together.
        </p>
      </div>

      {/* Stats grid */}
      {isLoadingSummary ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="h-28 rounded-xl bg-muted animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {statCards.map((stat, i) => (
            <Link key={i} href={stat.link}>
              <div className="group bg-card border rounded-xl p-5 hover:border-primary/50 hover:shadow-md transition-all cursor-pointer relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-24 h-24 ${stat.bg} rounded-bl-full -mr-4 -mt-4 opacity-50 group-hover:scale-110 transition-transform`} />
                <div className="flex flex-col gap-3 relative z-10">
                  <div className={`${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold font-display">{stat.value.toLocaleString()}</div>
                    <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Charts */}
      {(jobChartData.length > 0 || bizChartData.length > 0) && (
        <div className="grid md:grid-cols-2 gap-6">
          {jobChartData.length > 0 && (
            <div className="bg-card border rounded-xl p-6 shadow-sm">
              <h2 className="text-lg font-bold font-display mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Jobs by Category
              </h2>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={jobChartData} margin={{ top: 4, right: 8, left: -20, bottom: 50 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-30} textAnchor="end" interval={0} />
                  <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="count" name="Jobs" radius={[4, 4, 0, 0]}>
                    {jobChartData.map((_, idx) => (
                      <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {bizChartData.length > 0 && (
            <div className="bg-card border rounded-xl p-6 shadow-sm">
              <h2 className="text-lg font-bold font-display mb-4 flex items-center gap-2">
                <Store className="h-5 w-5 text-primary" />
                Business Categories
              </h2>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={bizChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                    {bizChartData.map((_, idx) => (
                      <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}

      {/* Services chart */}
      {svcChartData.length > 0 && (
        <div className="bg-card border rounded-xl p-6 shadow-sm">
          <h2 className="text-lg font-bold font-display mb-4 flex items-center gap-2">
            <Wrench className="h-5 w-5 text-primary" />
            Services by Category
          </h2>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={svcChartData} layout="vertical" margin={{ top: 4, right: 8, left: 80, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis type="number" tick={{ fontSize: 11 }} allowDecimals={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={75} />
              <Tooltip />
              <Bar dataKey="count" name="Services" radius={[0, 4, 4, 0]}>
                {svcChartData.map((_, idx) => (
                  <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <div className="bg-card border rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold font-display mb-4 flex items-center gap-2">
            <span className="w-2 h-6 bg-primary rounded-sm inline-block"></span>
            Recent Activity
          </h2>
          {isLoadingActivity ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-muted animate-pulse" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-muted rounded w-3/4 animate-pulse" />
                    <div className="h-3 bg-muted rounded w-1/2 animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-5">
              {recentActivity?.activities.map((activity) => {
                const Icon = ACTIVITY_ICONS[activity.type as string] ?? Briefcase;
                return (
                  <div key={activity.id} className="flex gap-4 group">
                    <div className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm leading-snug">
                        <span className="font-semibold">{activity.actorName}</span>
                        <span className="text-muted-foreground"> · {activity.title?.split(":")[0]}</span>
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{activity.description}</p>
                      <p className="text-xs text-muted-foreground/50 mt-1">
                        {new Date(activity.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                      </p>
                    </div>
                  </div>
                );
              })}
              {!recentActivity?.activities.length && (
                <div className="text-center py-8 text-muted-foreground">No recent activity</div>
              )}
            </div>
          )}
        </div>

        {/* Quick links card */}
        <div className="bg-card border rounded-xl p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-xl font-bold font-display flex items-center gap-2">
            <span className="w-2 h-6 bg-secondary rounded-sm inline-block"></span>
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 gap-3 flex-1">
            {[
              { label: "Post a Job", href: "/jobs/post", icon: Briefcase, color: "bg-blue-500/10 text-blue-600 hover:bg-blue-500/20" },
              { label: "Sell a Product", href: "/products/sell", icon: ShoppingBag, color: "bg-green-500/10 text-green-600 hover:bg-green-500/20" },
              { label: "Browse Services", href: "/services", icon: Wrench, color: "bg-purple-500/10 text-purple-600 hover:bg-purple-500/20" },
              { label: "Find Properties", href: "/properties", icon: Building2, color: "bg-indigo-500/10 text-indigo-600 hover:bg-indigo-500/20" },
              { label: "Upcoming Events", href: "/events", icon: CalendarDays, color: "bg-pink-500/10 text-pink-600 hover:bg-pink-500/20" },
              { label: "Notices Board", href: "/announcements", icon: AlertCircle, color: "bg-orange-500/10 text-orange-600 hover:bg-orange-500/20" },
            ].map((item) => (
              <Link key={item.href} href={item.href}>
                <div className={`rounded-xl p-4 flex flex-col gap-2 cursor-pointer transition-colors ${item.color} h-full`}>
                  <item.icon className="h-5 w-5" />
                  <span className="text-sm font-semibold leading-tight">{item.label}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
