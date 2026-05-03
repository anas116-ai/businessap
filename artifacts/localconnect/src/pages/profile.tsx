import { useAuth } from "@/lib/auth";
import {
  UserCircle, MapPin, Mail, Phone, Calendar, LogOut,
  Briefcase, Star, BookmarkCheck, ShoppingBag, Wrench, Building2,
  ArrowRight, Shield, Edit3, CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@/lib/api";
import { cn } from "@/lib/utils";

interface MyApplicationsResp { applications: unknown[]; total: number; }
interface MyBookingsResp { bookings: unknown[]; total: number; }
interface BookmarksResp { bookmarks: unknown[]; total: number; }

const QUICK_ACTIONS = [
  { label: "Browse Jobs", href: "/jobs", icon: Briefcase, color: "from-blue-500 to-indigo-600", glow: "hover:shadow-blue-500/20" },
  { label: "Shop Products", href: "/products", icon: ShoppingBag, color: "from-emerald-500 to-teal-600", glow: "hover:shadow-emerald-500/20" },
  { label: "Book a Service", href: "/services", icon: Wrench, color: "from-violet-500 to-purple-600", glow: "hover:shadow-violet-500/20" },
  { label: "Find Property", href: "/properties", icon: Building2, color: "from-indigo-500 to-blue-600", glow: "hover:shadow-indigo-500/20" },
];

export function Profile() {
  const { currentUser, logout } = useAuth();

  const { data: apps } = useQuery<MyApplicationsResp>({
    queryKey: ["my-applications"],
    queryFn: () => apiGet("/my/applications"),
    enabled: !!currentUser,
  });
  const { data: bookings } = useQuery<MyBookingsResp>({
    queryKey: ["my-bookings"],
    queryFn: () => apiGet("/my/bookings"),
    enabled: !!currentUser,
  });
  const { data: bookmarks } = useQuery<BookmarksResp>({
    queryKey: ["bookmarks"],
    queryFn: () => apiGet("/bookmarks"),
    enabled: !!currentUser,
  });

  if (!currentUser) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in duration-500">
        <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
          <UserCircle className="w-10 h-10 text-primary/40" />
        </div>
        <h2 className="text-2xl font-bold mb-2">Not Logged In</h2>
        <p className="text-muted-foreground mb-6">Please log in to view your profile.</p>
        <Link href="/login"><Button className="rounded-xl">Go to Login</Button></Link>
      </div>
    );
  }

  const statItems = [
    { label: "Applications", value: apps?.total ?? (apps?.applications?.length ?? 0), icon: Briefcase, href: "/my/applications", color: "text-blue-500", bg: "bg-blue-500/10", glow: "hover:shadow-blue-500/10" },
    { label: "Bookings", value: bookings?.total ?? (bookings?.bookings?.length ?? 0), icon: Wrench, href: "/my/bookings", color: "text-violet-500", bg: "bg-violet-500/10", glow: "hover:shadow-violet-500/10" },
    { label: "Saved Items", value: bookmarks?.total ?? (bookmarks?.bookmarks?.length ?? 0), icon: BookmarkCheck, href: "/bookmarks", color: "text-primary", bg: "bg-primary/10", glow: "hover:shadow-primary/10" },
  ];

  const initials = currentUser.fullName?.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) ?? "U";

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">

      {/* Profile Hero Card */}
      <div className="bg-card border border-border/80 rounded-3xl overflow-hidden shadow-sm">
        {/* Cover banner */}
        <div className="h-36 md:h-44 bg-gradient-to-br from-primary via-orange-500 to-amber-500 relative overflow-hidden">
          <div className="absolute inset-0 opacity-15"
            style={{
              backgroundImage: `radial-gradient(circle 2px at 10% 30%, white 0%, transparent 100%),
                radial-gradient(circle 1.5px at 30% 70%, white 0%, transparent 100%),
                radial-gradient(circle 2px at 55% 20%, white 0%, transparent 100%),
                radial-gradient(circle 1.5px at 75% 60%, white 0%, transparent 100%),
                radial-gradient(circle 1px at 90% 35%, white 0%, transparent 100%)`,
            }}
          />
          <svg className="absolute inset-0 w-full h-full opacity-8" preserveAspectRatio="xMidYMid slice">
            <line x1="10%" y1="30%" x2="30%" y2="70%" stroke="white" strokeWidth="0.8"/>
            <line x1="30%" y1="70%" x2="55%" y2="20%" stroke="white" strokeWidth="0.8"/>
            <line x1="55%" y1="20%" x2="75%" y2="60%" stroke="white" strokeWidth="0.8"/>
            <line x1="75%" y1="60%" x2="90%" y2="35%" stroke="white" strokeWidth="0.8"/>
          </svg>
          <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-yellow-300/20 blur-3xl" />
          {/* Role watermark */}
          <div className="absolute right-6 bottom-2 text-7xl font-display font-black text-white/5 select-none tracking-tighter">
            {initials}
          </div>
        </div>

        <div className="px-6 md:px-8 pb-7 relative">
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 -mt-14 md:-mt-16 mb-6">
            <div className="flex items-end gap-4">
              {/* Avatar */}
              <div className="w-28 h-28 md:w-32 md:h-32 rounded-2xl bg-background border-4 border-background shadow-lg flex items-center justify-center overflow-hidden shrink-0 relative">
                {currentUser.profileImage ? (
                  <img src={currentUser.profileImage} alt={currentUser.fullName} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary to-orange-700 flex items-center justify-center">
                    <span className="text-4xl font-display font-bold text-white">{initials}</span>
                  </div>
                )}
              </div>

              <div className="mb-2 md:mb-3">
                <h1 className="text-2xl md:text-3xl font-bold font-display">{currentUser.fullName}</h1>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {currentUser.roles.map((role) => (
                    <span key={role} className="capitalize text-xs font-semibold bg-primary/10 text-primary px-2.5 py-0.5 rounded-full">
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-2 mb-2 md:mb-3">
              <Button variant="outline" size="sm" className="rounded-xl gap-2 text-xs">
                <Edit3 className="w-3.5 h-3.5" />Edit Profile
              </Button>
              <Button variant="outline" size="sm" className="rounded-xl gap-2 text-xs text-muted-foreground" onClick={logout}>
                <LogOut className="w-3.5 h-3.5" />Sign Out
              </Button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Contact info */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Contact Details</h3>
              <div className="space-y-2.5">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-primary/8 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-primary" />
                  </div>
                  <span className="font-medium">{currentUser.phone}</span>
                </div>
                {currentUser.email && (
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/8 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-blue-500" />
                    </div>
                    <span className="font-medium">{currentUser.email}</span>
                  </div>
                )}
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/8 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-emerald-500" />
                  </div>
                  <span className="text-muted-foreground">{currentUser.district}, {currentUser.state}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/8 flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4 text-amber-500" />
                  </div>
                  <span className="text-muted-foreground">Joined {format(new Date(currentUser.createdAt), "MMMM yyyy")}</span>
                </div>
              </div>
            </div>

            {/* Account status */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Account Status</h3>
              <div className="space-y-3">
                <div className="bg-emerald-500/8 border border-emerald-500/20 rounded-xl p-4 flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div className="flex-1">
                    <p className="font-semibold text-emerald-700 text-sm">Active & Verified</p>
                    <p className="text-xs text-muted-foreground">Profile visible to community members</p>
                  </div>
                  <span className="text-xs font-bold bg-emerald-500 text-white px-2.5 py-1 rounded-full">✓</span>
                </div>
                <div className="bg-muted/40 border border-border/60 rounded-xl p-4 flex items-center gap-3">
                  <Shield className="w-5 h-5 text-primary/50 shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">Trust Score</p>
                    <div className="flex items-center gap-1 mt-1">
                      {[1,2,3,4,5].map(i => (
                        <Star key={i} className={cn("w-3 h-3", i <= 4 ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30")} />
                      ))}
                      <span className="text-xs text-muted-foreground ml-1">4.0 / 5</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Activity Stats */}
      <div className="grid grid-cols-3 gap-4">
        {statItems.map((stat) => (
          <Link key={stat.href} href={stat.href}>
            <div className={cn("bg-card border border-border/80 rounded-2xl p-5 cursor-pointer text-center group transition-all hover:shadow-md hover:border-primary/30 hover:scale-[1.01]", stat.glow)}>
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3", stat.bg)}>
                <stat.icon className={cn("w-5 h-5", stat.color)} />
              </div>
              <div className="text-2xl font-bold font-display group-hover:text-primary transition-colors">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-card border border-border/80 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-1.5 h-6 rounded-full bg-primary" />
          <h2 className="font-display font-bold">Quick Actions</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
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
  );
}
