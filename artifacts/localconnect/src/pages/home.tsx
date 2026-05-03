import { useGetDashboardSummary, useGetRecentActivity } from "@workspace/api-client-react";
import { Briefcase, Store, ShoppingBag, Wrench, Building2, CalendarDays, Users, AlertCircle } from "lucide-react";
import { Link } from "wouter";

export function Home() {
  const { data: summary, isLoading: isLoadingSummary } = useGetDashboardSummary();
  const { data: recentActivity, isLoading: isLoadingActivity } = useGetRecentActivity({ limit: 5 });

  const statCards = [
    { label: "Total Jobs", value: summary?.totalJobs || 0, icon: Briefcase, color: "text-blue-500", bg: "bg-blue-500/10", link: "/jobs" },
    { label: "Businesses", value: summary?.totalBusinesses || 0, icon: Store, color: "text-orange-500", bg: "bg-orange-500/10", link: "/businesses" },
    { label: "Products", value: summary?.totalProducts || 0, icon: ShoppingBag, color: "text-green-500", bg: "bg-green-500/10", link: "/products" },
    { label: "Services", value: summary?.totalServices || 0, icon: Wrench, color: "text-purple-500", bg: "bg-purple-500/10", link: "/services" },
    { label: "Properties", value: summary?.totalProperties || 0, icon: Building2, color: "text-indigo-500", bg: "bg-indigo-500/10", link: "/properties" },
    { label: "Events", value: summary?.totalEvents || 0, icon: CalendarDays, color: "text-pink-500", bg: "bg-pink-500/10", link: "/events" },
    { label: "Urgent Jobs", value: summary?.urgentJobsCount || 0, icon: AlertCircle, color: "text-red-500", bg: "bg-red-500/10", link: "/jobs?isUrgent=true" },
    { label: "Total Users", value: summary?.totalUsers || 0, icon: Users, color: "text-primary", bg: "bg-primary/10", link: "/" },
  ];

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

      <div className="grid md:grid-cols-2 gap-8">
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
            <div className="space-y-6">
              {recentActivity?.activities.map((activity) => (
                <div key={activity.id} className="flex gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-semibold">{activity.actorName}</span> {activity.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.description}</p>
                    <p className="text-xs text-muted-foreground/60 mt-2">
                      {new Date(activity.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
              {!recentActivity?.activities.length && (
                <div className="text-center py-8 text-muted-foreground">
                  No recent activity
                </div>
              )}
            </div>
          )}
        </div>
        
        <div className="bg-card border rounded-xl p-6 shadow-sm flex flex-col items-center justify-center text-center">
          <div className="w-48 h-48 bg-primary/10 rounded-full flex items-center justify-center mb-6">
            <Store className="h-24 w-24 text-primary opacity-80" />
          </div>
          <h2 className="text-2xl font-bold font-display mb-2">Grow Your Local Presence</h2>
          <p className="text-muted-foreground mb-6 max-w-sm">
            Join thousands of local businesses and workers building the economy together.
          </p>
          <div className="flex gap-3 w-full max-w-xs">
            <Link href="/businesses" className="flex-1">
              <button className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                Explore Directory
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
