import { useGetDashboardSummary, useGetRecentActivity, useGetCategoryCounts } from "@workspace/api-client-react";
import { Briefcase, Store, ShoppingBag, Wrench, Building2, CalendarDays, Users, AlertCircle, TrendingUp, ArrowRight, Sparkles, MapPin, Zap } from "lucide-react";
import { Link } from "wouter";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { JOB_CATEGORY_LABELS, BUSINESS_CATEGORY_LABELS, SERVICE_CATEGORY_LABELS, label } from "@/lib/categoryLabels";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";
import logoUrl from "@assets/logo.png";

const CHART_COLORS = ["#2EA3F2", "#3178EF", "#9900FF", "#F59E0B", "#10B981", "#EC4899", "#06B6D4", "#EF4444"];

const QUICK_ACTIONS = [
  { label: "Post a Job", href: "/jobs/post", icon: Briefcase, color: "from-blue-500 to-indigo-600", glow: "hover:shadow-blue-500/20" },
  { label: "Sell a Product", href: "/products/sell", icon: ShoppingBag, color: "from-emerald-500 to-teal-600", glow: "hover:shadow-emerald-500/20" },
  { label: "Browse Services", href: "/services", icon: Wrench, color: "from-violet-500 to-purple-600", glow: "hover:shadow-violet-500/20" },
  { label: "Find Property", href: "/properties", icon: Building2, color: "from-indigo-500 to-blue-600", glow: "hover:shadow-indigo-500/20" },
  { label: "Upcoming Events", href: "/events", icon: CalendarDays, color: "from-pink-500 to-rose-600", glow: "hover:shadow-pink-500/20" },
  { label: "Notice Board", href: "/announcements", icon: AlertCircle, color: "from-amber-500 to-orange-600", glow: "hover:shadow-amber-500/20" },
];

function StatCard({ label, value, icon: Icon, color, bg, glow, link }: { label: string; value: number; icon: React.ComponentType<{ className?: string }>; color: string; bg: string; glow: string; link: string; }) {
  return (
    <Link href={link}>
      <div className={cn("group relative overflow-hidden rounded-2xl border border-border/80 bg-card p-5 shadow-sm cursor-pointer card-hover", glow)}>
        <div className={cn("absolute right-0 top-0 h-24 w-24 -mr-8 -mt-8 rounded-full blur-2xl opacity-30 transition-all duration-300 group-hover:opacity-50 group-hover:scale-125", bg)} />
        <div className={cn("relative mb-4 flex h-11 w-11 items-center justify-center rounded-xl", bg)}>
          <Icon className={cn("h-5 w-5", color)} />
        </div>
        <div className="relative text-3xl font-display font-black tracking-tight">{value.toLocaleString("en-IN")}</div>
        <div className="relative mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{label}</div>
        <ArrowRight className={cn("absolute bottom-4 right-4 h-4 w-4 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100", color)} />
      </div>
    </Link>
  );
}

export function Home() {
  const { currentUser } = useAuth();
  const { data: summary, isLoading: isLoadingSummary } = useGetDashboardSummary();
  const { data: recentActivity, isLoading: isLoadingActivity } = useGetRecentActivity({ limit: 6 });
  const { data: categoryCounts } = useGetCategoryCounts();
  const stats = [
    { label: "Total Jobs", value: summary?.totalJobs || 0, icon: Briefcase, color: "text-blue-500", bg: "bg-blue-500/10", glow: "hover:shadow-blue-500/10 hover:shadow-lg", link: "/jobs" },
    { label: "Businesses", value: summary?.totalBusinesses || 0, icon: Store, color: "text-orange-500", bg: "bg-orange-500/10", glow: "hover:shadow-orange-500/10 hover:shadow-lg", link: "/businesses" },
    { label: "Products", value: summary?.totalProducts || 0, icon: ShoppingBag, color: "text-emerald-500", bg: "bg-emerald-500/10", glow: "hover:shadow-emerald-500/10 hover:shadow-lg", link: "/products" },
    { label: "Services", value: summary?.totalServices || 0, icon: Wrench, color: "text-violet-500", bg: "bg-violet-500/10", glow: "hover:shadow-violet-500/10 hover:shadow-lg", link: "/services" },
    { label: "Properties", value: summary?.totalProperties || 0, icon: Building2, color: "text-indigo-500", bg: "bg-indigo-500/10", glow: "hover:shadow-indigo-500/10 hover:shadow-lg", link: "/properties" },
    { label: "Events", value: summary?.totalEvents || 0, icon: CalendarDays, color: "text-pink-500", bg: "bg-pink-500/10", glow: "hover:shadow-pink-500/10 hover:shadow-lg", link: "/events" },
    { label: "Urgent Jobs", value: summary?.urgentJobsCount || 0, icon: AlertCircle, color: "text-red-500", bg: "bg-red-500/10", glow: "hover:shadow-red-500/10 hover:shadow-lg", link: "/jobs" },
    { label: "Total Users", value: summary?.totalUsers || 0, icon: Users, color: "text-primary", bg: "bg-primary/10", glow: "hover:shadow-primary/10 hover:shadow-lg", link: "/profile" },
  ];
  const jobChartData = (categoryCounts?.jobCategories ?? []).slice(0, 7).map((j) => ({ name: label(JOB_CATEGORY_LABELS, j.category).split(" ")[0], count: j.count }));
  const bizChartData = (categoryCounts?.businessCategories ?? []).slice(0, 6).map((b) => ({ name: label(BUSINESS_CATEGORY_LABELS, b.category).split(" &")[0], value: b.count }));
  const svcChartData = (categoryCounts?.serviceCategories ?? []).slice(0, 6).map((s) => ({ name: label(SERVICE_CATEGORY_LABELS, s.category), count: s.count }));
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#2EA3F2] text-white shadow-2xl shadow-blue-600/25">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.18),transparent_28%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.1),transparent_24%),radial-gradient(circle_at_50%_80%,rgba(255,255,255,0.08),transparent_22%)] opacity-80" />
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.9)_1px,transparent_1px)] bg-[length:26px_26px] opacity-12" />
        <div className="absolute -top-16 right-10 h-40 w-40 rounded-full bg-white/15 blur-3xl" />
        <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-sky-300/20 blur-3xl" />
        <div className="relative px-6 py-8 md:px-10 md:py-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-3 py-1.5 backdrop-blur-md">
                  <img src={logoUrl} alt="Motion style logo" className="h-4 w-4 rounded-full bg-white" />
                  <span className="text-[11px] font-semibold tracking-[0.2em] uppercase">LocalConnect Pro</span>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-3 py-1.5 backdrop-blur-md">
                  <Zap className="h-3.5 w-3.5 text-yellow-200" />
                  <span className="text-[11px] font-semibold">Motion-style dashboard</span>
                </div>
              </div>
              <div className="mt-5 flex items-start gap-3">
                <Sparkles className="mt-1.5 h-5 w-5 text-white/85" />
                <div>
                  <p className="text-sm font-medium text-white/75">{greeting}{currentUser ? `, ${currentUser.fullName.split(" ")[0]}` : ""}</p>
                  <h1 className="mt-1 font-display text-4xl font-black tracking-tight md:text-6xl">Your local market, made vivid.</h1>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-white/80 md:text-base">
                    A cleaner Motion-inspired experience for jobs, services, businesses, and community activity.
                  </p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/jobs"><button className="rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-primary shadow-lg shadow-black/10 transition-transform hover:scale-[1.02] btn-glow">Browse Jobs</button></Link>
                <Link href="/services"><button className="rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/15">Explore Services</button></Link>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
              {summary && [["Jobs", summary.totalJobs], ["Users", summary.totalUsers], ["Biz", summary.totalBusinesses]].map(([k, v]) => (
                <div key={String(k)} className="rounded-2xl bg-white/10 p-4 text-center">
                  <div className="text-3xl font-display font-black">{String(v)}</div>
                  <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">{String(k)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {isLoadingSummary ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{[1,2,3,4,5,6,7,8].map((i) => <div key={i} className="h-28 rounded-2xl bg-muted animate-pulse" />)}</div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{stats.map((s, i) => <StatCard key={i} {...s} />)}</div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-2"><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10"><TrendingUp className="h-4 w-4 text-blue-500" /></div><h2 className="font-display font-bold">Jobs by Category</h2></div>
          <ResponsiveContainer width="100%" height={200}><BarChart data={jobChartData} margin={{ top: 0, right: 0, left: -28, bottom: 40 }}><CartesianGrid strokeDasharray="3 3" stroke="hsl(30 15% 88% / 0.8)" /><XAxis dataKey="name" tick={{ fontSize: 10, fill: "hsl(240 4% 48%)" }} angle={-35} textAnchor="end" interval={0} /><YAxis tick={{ fontSize: 11, fill: "hsl(240 4% 48%)" }} allowDecimals={false} /><Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid hsl(30 12% 89%)", fontSize: "12px", background: "white" }} /><Bar dataKey="count" name="Jobs" radius={[6, 6, 0, 0]}>{jobChartData.map((_, idx) => <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />)}</Bar></BarChart></ResponsiveContainer>
        </div>
        <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-2"><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500/10"><Store className="h-4 w-4 text-orange-500" /></div><h2 className="font-display font-bold">Business Categories</h2></div>
          <ResponsiveContainer width="100%" height={200}><PieChart><Pie data={bizChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} innerRadius={35}>{bizChartData.map((_, idx) => <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />)}</Pie><Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid hsl(30 12% 89%)", fontSize: "12px", background: "white" }} /></PieChart></ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-2"><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/10"><Wrench className="h-4 w-4 text-violet-500" /></div><h2 className="font-display font-bold">Services by Category</h2></div>
        <ResponsiveContainer width="100%" height={160}><BarChart data={svcChartData} layout="vertical" margin={{ top: 0, right: 8, left: 80, bottom: 0 }}><CartesianGrid strokeDasharray="3 3" stroke="hsl(30 15% 88% / 0.8)" /><XAxis type="number" tick={{ fontSize: 11, fill: "hsl(240 4% 48%)" }} allowDecimals={false} /><YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "hsl(240 4% 48%)" }} width={75} /><Tooltip contentStyle={{ borderRadius: "10px", border: "1px solid hsl(30 12% 89%)", fontSize: "12px", background: "white" }} /><Bar dataKey="count" name="Services" radius={[0, 6, 6, 0]}>{svcChartData.map((_, idx) => <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />)}</Bar></BarChart></ResponsiveContainer>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-2"><div className="h-6 w-1.5 rounded-full bg-primary" /><h2 className="font-display font-bold">Recent Activity</h2></div>
          <div className="space-y-4">
            {isLoadingActivity ? [1,2,3].map((i) => <div key={i} className="flex gap-3"><div className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-muted" /><div className="flex-1 space-y-2 pt-1"><div className="h-3.5 w-3/4 animate-pulse rounded bg-muted" /><div className="h-3 w-1/2 animate-pulse rounded bg-muted" /></div></div>) : recentActivity?.activities.map((activity) => {
              const cfg = { icon: Briefcase, color: "bg-blue-500/10 text-blue-500" };
              const Icon = cfg.icon;
              return (
                <div key={activity.id} className="group flex items-start gap-3">
                  <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl", cfg.color)}><Icon className="h-4 w-4" /></div>
                  <div className="min-w-0 flex-1"><p className="line-clamp-1 text-sm font-semibold leading-snug">{activity.actorName}</p><p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{activity.description}</p></div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-2"><div className="h-6 w-1.5 rounded-full bg-secondary" /><h2 className="font-display font-bold">Quick Actions</h2></div>
          <div className="grid grid-cols-2 gap-3">{QUICK_ACTIONS.map((item) => <Link key={item.href} href={item.href}><div className={cn("group relative flex h-full cursor-pointer flex-col gap-2 overflow-hidden rounded-2xl bg-gradient-to-br p-4 text-white shadow-sm transition-all duration-200 hover:scale-[1.02] hover:shadow-lg", item.color, item.glow)}><div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 70% 20%, white 0%, transparent 60%)" }} /><item.icon className="relative h-5 w-5 text-white/90" /><span className="relative text-sm font-semibold leading-tight">{item.label}</span><ArrowRight className="absolute bottom-3 right-3 h-3.5 w-3.5 text-white/60 transition-transform group-hover:translate-x-0.5" /></div></Link>)}</div>
        </div>
      </div>
    </div>
  );
}
