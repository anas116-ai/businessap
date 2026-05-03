import { useAuth } from "@/lib/auth";
import { UserCircle, MapPin, Mail, Phone, Calendar, LogOut, Briefcase, Star, BookmarkCheck, ShoppingBag, Wrench, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@/lib/api";

interface MyApplicationsResp { applications: unknown[]; total: number; }
interface MyBookingsResp { bookings: unknown[]; total: number; }
interface BookmarksResp { bookmarks: unknown[]; total: number; }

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
        <UserCircle className="w-20 h-20 text-muted-foreground mb-4 opacity-50" />
        <h2 className="text-2xl font-bold mb-2">Not Logged In</h2>
        <p className="text-muted-foreground mb-6">Please log in to view your profile.</p>
        <Link href="/login"><Button>Go to Login</Button></Link>
      </div>
    );
  }

  const statItems = [
    { label: "Applications Sent", value: apps?.total ?? 0, icon: Briefcase, href: "/my/applications", color: "text-blue-500 bg-blue-500/10" },
    { label: "Service Bookings", value: bookings?.total ?? 0, icon: Wrench, href: "/my/bookings", color: "text-purple-500 bg-purple-500/10" },
    { label: "Saved Items", value: bookmarks?.total ?? 0, icon: BookmarkCheck, href: "/bookmarks", color: "text-primary bg-primary/10" },
  ];

  const quickLinks = [
    { label: "Browse Jobs", href: "/jobs", icon: Briefcase },
    { label: "Shop Products", href: "/products", icon: ShoppingBag },
    { label: "Book a Service", href: "/services", icon: Wrench },
    { label: "Find Property", href: "/properties", icon: Building2 },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
      {/* Profile Card */}
      <div className="bg-card border rounded-2xl overflow-hidden shadow-sm">
        <div className="h-32 md:h-40 bg-gradient-to-br from-primary/80 via-primary/60 to-secondary/80 relative">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, white 0%, transparent 50%)" }} />
        </div>

        <div className="px-6 md:px-8 pb-8 relative">
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 -mt-14 md:-mt-16 mb-6">
            <div className="flex items-end gap-4">
              <div className="w-28 h-28 md:w-32 md:h-32 rounded-2xl bg-background border-4 border-background shadow-md flex items-center justify-center overflow-hidden shrink-0">
                {currentUser.profileImage ? (
                  <img src={currentUser.profileImage} alt={currentUser.fullName} className="w-full h-full object-cover" />
                ) : (
                  <UserCircle className="w-16 h-16 text-muted-foreground/30" />
                )}
              </div>
              <div className="mb-2 md:mb-3">
                <h1 className="text-2xl md:text-3xl font-bold font-display">{currentUser.fullName}</h1>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {currentUser.roles.map((role) => (
                    <Badge key={role} variant="secondary" className="capitalize text-xs">{role}</Badge>
                  ))}
                </div>
              </div>
            </div>
            <Button variant="outline" size="sm" className="md:mb-3 w-fit" onClick={logout}>
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3">Contact</h3>
              <div className="space-y-2.5">
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="w-4 h-4 text-primary shrink-0" />
                  <span className="font-medium">{currentUser.phone}</span>
                </div>
                {currentUser.email && (
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="w-4 h-4 text-primary shrink-0" />
                    <span className="font-medium">{currentUser.email}</span>
                  </div>
                )}
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-muted-foreground">{currentUser.district}, {currentUser.state}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-muted-foreground">Joined {format(new Date(currentUser.createdAt), "MMMM yyyy")}</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3">Account</h3>
              <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 flex items-center gap-3">
                <Star className="w-5 h-5 text-green-600 shrink-0" />
                <div>
                  <p className="font-semibold text-green-700 dark:text-green-400 text-sm">Active Account</p>
                  <p className="text-xs text-muted-foreground">Profile visible to community members</p>
                </div>
                <Badge className="ml-auto bg-green-500 text-white hover:bg-green-600 text-xs">Verified</Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Activity Stats */}
      <div className="grid grid-cols-3 gap-4">
        {statItems.map((stat) => (
          <Link key={stat.href} href={stat.href}>
            <div className="bg-card border rounded-xl p-5 hover:border-primary/40 hover:shadow-sm transition-all cursor-pointer text-center group">
              <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mx-auto mb-3`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div className="text-2xl font-bold font-display group-hover:text-primary transition-colors">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Links */}
      <div className="bg-card border rounded-xl p-6">
        <h2 className="text-lg font-bold font-display mb-4">Quick Access</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickLinks.map((item) => (
            <Link key={item.href} href={item.href}>
              <div className="flex flex-col items-center gap-2 p-4 rounded-xl border hover:border-primary/40 hover:bg-primary/5 transition-all cursor-pointer text-center group">
                <item.icon className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">{item.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
