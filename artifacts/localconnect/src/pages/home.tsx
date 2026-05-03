import { useGetDashboardSummary, useGetRecentActivity, useGetCategoryCounts } from "@workspace/api-client-react";
import { Briefcase, Store, ShoppingBag, Wrench, Building2, CalendarDays, Users, AlertCircle, TrendingUp, ArrowRight, Sparkles, MapPin, Zap } from "lucide-react";
import { Link } from "wouter";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";
import { JOB_CATEGORY_LABELS, BUSINESS_CATEGORY_LABELS, SERVICE_CATEGORY_LABELS, label } from "@/lib/categoryLabels";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";

const CHART_COLORS = ["#F97316","#3B82F6","#F59E0B","#10B981","#8B5CF6","#EC4899","#06B6D4","#EF4444"];

const ACTIVITY_ICONS: Record<string, { icon: React.ComponentType<{ className?: string }>; color: string }> = {
  job: { icon: Briefcase, color: "bg-blue-500/10 text-blue-500" },
  product: { icon: ShoppingBag, color: "bg-green-500/10 text-green-500" },
  business: { icon: Store, color: "bg-orange-500/10 text-orange-500" },
  event: { icon: CalendarDays, color: "bg-pink-500/10 text-pink-500" },
};

const QUICK_ACTIONS = [
  { label: "Post a Job", href: "/jobs/post", icon: Briefcase, color: "from-blue-500 to-indigo-600", glow: "hover:shadow-blue-500/20" },
  { label: "Sell a Product", href: "/products/sell", icon: ShoppingBag, color: "from-emerald-500 to-teal-600", glow: "hover:shadow-emerald-500/20" },
  { label: "Browse Services", href: "/services", icon: Wrench, color: "from-violet-500 to-purple-600", glow: "hover:shadow-violet-500/20" },
  { label: "Find Property", href: "/properties", icon: Building2, color: "from-indigo-500 to-blue-600", glow: "hover:shadow-indigo-500/20" },
  { label: "Upcoming Events", href: "/events", icon: CalendarDays, color: "from-pink-500 to-rose-600", glow: "hover:shadow-pink-500/20" },
  { label: "Notice Board", href: "/announcements", icon: AlertCircle, color: "from-amber-500 to-orange-600", glow: "hover:shadow-amber-500/20" },
];

interface StatCardProps { label: string; value: number; icon: React.ComponentType<{ className?: string }>; color: string; bg: string; glow: string; link: string; }

function StatCard({ label, value, icon: Icon, color, bg, glow, link }: StatCardProps) {
  return (
    <Link href={link}>
      <div className={cn("group relative bg-card border border-border/80 rounded-2xl p-5 cursor-pointer card-hover overflow-hidden shadow-sm", glow)}>
        <div className={cn("absolute top-0 right-0 w-24 h-24 rounded-full -mr-8 -mt-8 opacity-25 blur-2xl transition-all duration-300 group-hover:opacity-40 group-hover:scale-125", bg)} />
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-4 shadow-sm", bg)}>
          <Icon className={cn("h-5 w-5", color)} />
        </div>
        <div className="text-3xl font-display font-bold tracking-tight">{value.toLocaleString("en-IN")}</div>
        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mt-1">{label}</div>
        <ArrowRight className={cn("absolute bottom-4 right-4 h-4 w-4 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0.5", color)} />
      </div>
    </Link>
  );
}

export function Home() {
  const { currentUser } = useAuth();
  const { data: summary, isLoading: isLoadingSummary } = useGetDashboardSummary();
  const { data: recentActivity, isLoading: isLoadingActivity } = useGetRecentActivity({ limit: 6 });
  const { data: categoryCounts } = useGetCategoryCounts();

  const stats: StatCardProps[] = [
    { label: "Total Jobs", value: summary?.totalJobs || 0, icon: Briefcase, color: "text-blue-500", bg: "bg-blue-500/10", glow: "hover:shadow-blue-500/10 hover:shadow-lg", link: "/jobs" },
    { label: "Businesses", value: summary?.totalBusinesses || 0, icon: Store, color: "text-orange-500", bg: "bg-orange-500/10", glow: "hover:shadow-orange-500/10 hover:shadow-lg", link: "/businesses" },
    { label: "Products", value: summary?.totalProducts || 0, icon: ShoppingBag, color: "text-emerald-500", bg: "bg-emerald-500/10", glow: "hover:shadow-emerald-500/10 hover:shadow-lg", link: "/products" },
    { label: "Services", value: summary?.totalServices || 0, icon: Wrench, color: "text-violet-500", bg: "bg-violet-500/10", glow: "hover:shadow-violet-500/10 hover:shadow-lg", link: "/services" },
    { label: "Properties", value: summary?.totalProperties || 0, icon: Building2, color: "text-indigo-500", bg: "bg-indigo-500/10", glow: "hover:shadow-indigo-500/10 hover:shadow-lg", link: "/properties" },
    { label: "Events", value: summary?.totalEvents || 0, icon: CalendarDays, color: "text-pink-500", bg: "bg-pink-500/10", glow: "hover:shadow-pink-500/10 hover:shadow-lg", link: "/events" },
    { label: "Urgent Jobs", value: summary?.urgentJobsCount || 0, icon: AlertCircle, color: "text-red-500", bg: "bg-red-500/10", glow: "hover:shadow-red-500/10 hover:shadow-lg", link: "/jobs" },
    { label: "Total Users", value: summary?.totalUsers || 0, icon: Users, color: "text-primary", bg: "bg-primary/10", glow: "hover:shadow-primary/10 hover:shadow-lg", link: "/profile" },
  ];

  const jobChartData = (categoryCounts?.jobCategories ?? []).slice(0, 7).map((j) => ({
    name: label(JOB_CATEGORY_LABELS, j.category).split(" ")[0],
    count: j.count,
  }));

  const bizChartData = (categoryCounts?.businessCategories ?? []).slice(0, 6).map((b) => ({
    name: label(BUSINESS_CATEGORY_LABELS, b.category).split(" &")[0],
    value: b.count,
  }));

  const svcChartData = (categoryCounts?.serviceCategories ?? []).slice(0, 6).map((s) => ({
    name: label(SERVICE_CATEGORY_LABELS, s.category),
    count: s.count,
  }));

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

      {/* ── Hero Banner (motion.ai-inspired gradient + nodes) ── */}
      <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/20">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500 via-orange-400 to-amber-500" />
        {/* Node pattern overlay */}
        <div className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `radial-gradient(circle 2px at 8% 20%, white 0%, transparent 100%),
              radial-gradient(circle 1.5px at 22% 60%, white 0%, transparent 100%),
              radial-gradient(circle 2.5px at 42% 15%, white 0%, transparent 100%),
              radial-gradient(circle 1px at 58% 75%, white 0%, transparent 100%),
              radial-gradient(circle 2px at 72% 30%, white 0%, transparent 100%),
              radial-gradient(circle 1.5px at 88% 55%, white 0%, transparent 100%),
              radial-gradient(circle 1px at 35% 88%, white 0%, transparent 100%),
              radial-gradient(circle 1px at 65% 45%, white 0%, transparent 100%),
              radial-gradient(circle 2px at 15% 80%, white 0%, transparent 100%),
              radial-gradient(circle 1px at 92% 20%, white 0%, transparent 100%)`,
          }}
        />
        {/* Connection lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10" preserveAspectRatio="xMidYMid slice">
          <line x1="8%" y1="20%" x2="22%" y2="60%" stroke="white" strokeWidth="0.7"/>
          <line x1="22%" y1="60%" x2="42%" y2="15%" stroke="white" strokeWidth="0.7"/>
          <line x1="42%" y1="15%" x2="72%" y2="30%" stroke="white" strokeWidth="0.7"/>
          <line x1="72%" y1="30%" x2="88%" y2="55%" stroke="white" strokeWidth="0.7"/>
          <line x1="15%" y1="80%" x2="35%" y2="88%" stroke="white" strokeWidth="0.7"/>
          <line x1="58%" y1="75%" x2="65%" y2="45%" stroke="white" strokeWidth="0.7"/>
          <line x1="65%" y1="45%" x2="88%" y2="55%" stroke="white" strokeWidth="0.7"/>
        </svg>
        {/* Glow orbs */}
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-yellow-300/30 blur-3xl" />
        <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-red-400/20 blur-3xl" />

        {/* Big decorative watermark */}
        <div className="absolute right-8 bottom-0 top-0 flex items-center text-[120px] font-display font-black text-white/5 select-none pointer-events-none tracking-tighter">LC</div>

        {/* Content */}
        <div className="relative p-8 md:p-10 text-white">
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-3 py-1 border border-white/20">
              <MapPin className="h-3.5 w-3.5" />
              <span className="text-xs font-semibold tracking-wide">Guntur · Narasaraopet · AP</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm rounded-full px-3 py-1 border border-white/20">
              <Zap className="h-3.5 w-3.5 text-yellow-300" />
              <span className="text-xs font-semibold">Hyper-Local</span>
            </div>
          </div>

          <div className="flex items-start gap-2 mb-2">
            <Sparkles className="h-5 w-5 text-white/70 mt-1 shrink-0" />
            <span className="text-sm font-medium text-white/75 tracking-wide">{greeting}{currentUser ? `, ${currentUser.fullName.split(" ")[0]}` : ""}</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-display font-bold tracking-tight leading-tight mb-3">
            Your Community's<br className="hidden md:block" />{" "}
            <span className="text-yellow-200">Digital Marketplace</span>
          </h1>
          <p className="text-white/80 text-base md:text-lg max-w-xl leading-relaxed">
            Connect with local businesses, find work, buy and sell — everything you need, right in your neighbourhood.
          </p>

          <div className="flex flex-wrap gap-3 mt-7">
            <Link href="/jobs">
              <button className="px-6 py-2.5 bg-white text-primary rounded-xl font-bold text-sm hover:bg-white/95 transition-all shadow-lg shadow-black/10 btn-glow">
                Browse Jobs
              </button>
            </Link>
            <Link href="/businesses">
              <button className="px-6 py-2.5 bg-white/15 border border-white/30 text-white rounded-xl font-semibold text-sm hover:bg-white/25 transition-all backdrop-blur-sm">
                Explore Businesses
              </button>
            </Link>
            <Link href="/services">
              <button className="px-6 py-2.5 bg-white/15 border border-white/30 text-white rounded-xl font-semibold text-sm hover:bg-white/25 transition-all backdrop-blur-sm">
                Find Services
              </button>
            </Link>
          </div>

          {/* Stat pills */}
          {summary && (
            <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-white/15">
              {[
                { label: "Jobs", value: summary.totalJobs, href: "/jobs" },
                { label: "Businesses", value: summary.totalBusinesses, href: "/businesses" },
                { label: "Services", value: summary.totalServices, href: "/services" },
                { label: "Properties", value: summary.totalProperties, href: "/properties" },
              ].map(item => (
                <Link key={item.href} href={item.href}>
                  <div className="bg-white/10 border border-white/20 rounded-xl px-4 py-2 hover:bg-white/20 transition-colors cursor-pointer backdrop-blur-sm">
                    <span className="text-xl font-display font-bold">{item.value}</span>
                    <span className="text-white/70 text-xs ml-1.5">{item.label}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Stats Grid ── */}
      {isLoadingSummary ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1,2,3,4,5,6,7,8].map((i) => <div key={i} className="h-28 rounded-2xl bg-muted animate-pulse" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => <StatCard key={i} {...s} />)}
        </div>
      )}

      {/* ── Charts Row ── */}
      {(jobChartData.length > 0 || bizChartData.length > 0) && (
        <div className="grid md:grid-cols-2 gap-6">
          {jobChartData.length > 0 && (
            <div className="bg-card border border-border/80 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-blue-500" />
                </div>
                <h2 className="font-display font-bold">Jobs by Category</h2>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={jobChartData} margin={{ top: 0, right: 0, left: -28, bottom: 40 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(30 15% 88% / 0.8)" />
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: "hsl(240 4% 48%)" }} angle={-35} textAnchor="end" interval={0} />
                  <YAxis tick={{ fontSize: 11, fill: "hsl(240 4% 48%)" }} allowDecimals={false} />
                  <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid hsl(30 12% 89%)", fontSize: "12px", background: "white" }} />
                  <Bar dataKey="count" name="Jobs" radius={[6, 6, 0, 0]}>
                    {jobChartData.map((_, idx) => <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
          {bizChartData.length > 0 && (
            <div className="bg-card border border-border/80 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center">
                  <Store className="h-4 w-4 text-orange-500" />
                </div>
                <h2 className="font-display font-bold">Business Categories</h2>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={bizChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} innerRadius={35}>
                    {bizChartData.map((_, idx) => <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid hsl(30 12% 89%)", fontSize: "12px", background: "white" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}

      {/* ── Services Chart ── */}
      {svcChartData.length > 0 && (
        <div className="bg-card border border-border/80 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center">
              <Wrench className="h-4 w-4 text-violet-500" />
            </div>
            <h2 className="font-display font-bold">Services by Category</h2>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={svcChartData} layout="vertical" margin={{ top: 0, right: 8, left: 80, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(30 15% 88% / 0.8)" />
              <XAxis type="number" tick={{ fontSize: 11, fill: "hsl(240 4% 48%)" }} allowDecimals={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "hsl(240 4% 48%)" }} width={75} />
              <Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid hsl(30 12% 89%)", fontSize: "12px", background: "white" }} />
              <Bar dataKey="count" name="Services" radius={[0, 6, 6, 0]}>
                {svcChartData.map((_, idx) => <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* ── Activity + Quick Actions ── */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-card border border-border/80 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-1.5 h-6 rounded-full bg-primary" />
            <h2 className="font-display font-bold">Recent Activity</h2>
          </div>
          {isLoadingActivity ? (
            <div className="space-y-4">
              {[1,2,3].map((i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-9 h-9 rounded-full bg-muted animate-pulse shrink-0" />
                  <div className="flex-1 space-y-2 pt-1">
                    <div className="h-3.5 bg-muted rounded animate-pulse w-3/4" />
                    <div className="h-3 bg-muted rounded animate-pulse w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {recentActivity?.activities.map((activity) => {
                const cfg = ACTIVITY_ICONS[activity.type as string] ?? ACTIVITY_ICONS.job;
                const Icon = cfg.icon;
                return (
                  <div key={activity.id} className="flex gap-3 items-start group">
                    <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center shrink-0", cfg.color)}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold leading-snug line-clamp-1">{activity.actorName}</p>
                      <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">{activity.description}</p>
                      <p className="text-[10px] text-muted-foreground/50 mt-1">
                        {new Date(activity.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                      </p>
                    </div>
                  </div>
                );
              })}
              {!recentActivity?.activities.length && (
                <div className="text-center py-8 text-muted-foreground text-sm">No recent activity</div>
              )}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-card border border-border/80 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-1.5 h-6 rounded-full bg-secondary" />
            <h2 className="font-display font-bold">Quick Actions</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {QUICK_ACTIONS.map((item) => (
              <Link key={item.href} href={item.href}>
                <div className={cn(
                  "group relative rounded-2xl p-4 flex flex-col gap-2 cursor-pointer h-full overflow-hidden transition-all duration-200",
                  "bg-gradient-to-br text-white shadow-sm hover:shadow-lg hover:scale-[1.02]",
                  item.color, item.glow
                )}>
                  <div className="absolute inset-0 opacity-10"
                    style={{ backgroundImage: "radial-gradient(circle at 70% 20%, white 0%, transparent 60%)" }}
                  />
                  <item.icon className="h-5 w-5 text-white/90 relative" />
                  <span className="text-sm font-semibold leading-tight relative">{item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-white/60 absolute bottom-3 right-3 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
