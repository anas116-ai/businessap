import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { useTheme } from "@/lib/theme";
import { LayoutDashboard, Briefcase, Store, ShoppingBag, Wrench, Building2, CalendarDays, Bell, UserCircle, LogOut, Menu, X, Moon, Sun, Bookmark, ChevronRight, MapPin } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { NotificationBell } from "@/components/NotificationBell";
import { GlobalSearch } from "@/components/GlobalSearch";
import logoUrl from "@assets/logo.png";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/jobs", label: "Jobs", icon: Briefcase },
  { href: "/businesses", label: "Businesses", icon: Store },
  { href: "/products", label: "Products", icon: ShoppingBag },
  { href: "/services", label: "Services", icon: Wrench },
  { href: "/properties", label: "Properties", icon: Building2 },
  { href: "/events", label: "Events", icon: CalendarDays },
  { href: "/announcements", label: "Notice Board", icon: Bell },
  { href: "/bookmarks", label: "Saved", icon: Bookmark },
];

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative w-10 h-10 shrink-0 rounded-xl overflow-hidden bg-white shadow-lg shadow-black/10 border border-white/10">
        <img src={logoUrl} alt="Motion AI style logo" className="h-full w-full object-cover" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display font-bold text-white text-[15px] tracking-tight leading-none">LocalConnect</span>
        <div className="flex items-center gap-1 mt-0.5">
          <MapPin className="w-2.5 h-2.5 text-orange-400/70" />
          <span className="text-[9px] font-semibold text-orange-400/80 tracking-[0.2em] uppercase">Guntur · AP</span>
        </div>
      </div>
    </div>
  );
}

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { currentUser, logout } = useAuth();
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggle: toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <header className="md:hidden flex items-center justify-between px-4 py-3 border-b bg-sidebar sticky top-0 z-50">
        <Logo />
        <div className="flex items-center gap-1">
          <NotificationBell dark />
          <button onClick={toggleTheme} className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors">{theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}</button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors">{mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
        </div>
      </header>

      <aside className={cn("fixed md:sticky top-0 left-0 z-40 h-[100dvh] w-64 flex flex-col transition-transform duration-300 ease-in-out", "bg-sidebar border-r border-sidebar-border", mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0")}>
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-orange-500/8 blur-3xl pointer-events-none" />
        <div className="absolute bottom-16 left-0 w-32 h-32 rounded-full bg-orange-400/5 blur-2xl pointer-events-none" />
        <div className="hidden md:flex items-center justify-between px-5 py-5 border-b border-sidebar-border relative">
          <Logo />
          <button onClick={toggleTheme} className="p-1.5 rounded-lg text-white/35 hover:text-white/75 hover:bg-white/8 transition-colors" title="Toggle theme">{theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}</button>
        </div>
        <nav className="flex-1 overflow-y-auto py-4 px-3 flex flex-col gap-0.5 relative">
          <p className="text-[10px] font-semibold text-white/20 uppercase tracking-widest px-3 mb-2">Menu</p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
            return (
              <Link key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)}>
                <div className={cn("nav-item", isActive ? "active" : "text-white/50")}>
                  <Icon className={cn("h-4 w-4 shrink-0", isActive ? "text-primary" : "")} />
                  <span className={isActive ? "font-semibold text-sm" : "text-sm"}>{item.label}</span>
                  {isActive && <ChevronRight className="ml-auto h-3.5 w-3.5 text-primary/50" />}
                </div>
              </Link>
            );
          })}
          <div className="border-t border-sidebar-border/50 my-2 mx-3" />
          <p className="text-[10px] font-semibold text-white/20 uppercase tracking-widest px-3 mb-1">My Account</p>
          <Link href="/my/applications" onClick={() => setMobileMenuOpen(false)}><div className={cn("nav-item", location.startsWith("/my/applications") ? "active" : "text-white/50")}><Briefcase className={cn("h-4 w-4 shrink-0", location.startsWith("/my/applications") ? "text-primary" : "")} /><span className="text-sm">My Applications</span></div></Link>
          <Link href="/my/bookings" onClick={() => setMobileMenuOpen(false)}><div className={cn("nav-item", location.startsWith("/my/bookings") ? "active" : "text-white/50")}><CalendarDays className={cn("h-4 w-4 shrink-0", location.startsWith("/my/bookings") ? "text-primary" : "")} /><span className="text-sm">My Bookings</span></div></Link>
        </nav>
        <div className="p-3 border-t border-sidebar-border relative">
          {currentUser ? (
            <div className="space-y-1">
              <Link href="/profile" onClick={() => setMobileMenuOpen(false)}>
                <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer hover:bg-white/6 transition-colors group">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-orange-700 flex items-center justify-center shrink-0 text-white font-bold text-sm shadow-sm shadow-primary/20">{currentUser.fullName?.charAt(0) ?? "U"}</div>
                  <div className="flex flex-col min-w-0 flex-1"><span className="text-sm font-semibold text-white/90 truncate leading-none mb-0.5">{currentUser.fullName}</span><span className="text-xs text-white/35 truncate">{currentUser.district}</span></div>
                  <UserCircle className="h-4 w-4 text-white/25 group-hover:text-white/50 transition-colors" />
                </div>
              </Link>
              <button onClick={() => { logout(); setMobileMenuOpen(false); }} className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-white/35 hover:text-white/65 hover:bg-white/6 transition-colors"><LogOut className="h-4 w-4" />Sign Out</button>
            </div>
          ) : (<div className="space-y-2 px-1"><Link href="/login" onClick={() => setMobileMenuOpen(false)}><div className="w-full text-center py-2 px-3 rounded-xl border border-white/15 text-sm text-white/65 hover:bg-white/8 transition-colors cursor-pointer">Log In</div></Link><Link href="/register" onClick={() => setMobileMenuOpen(false)}><div className="w-full text-center py-2 px-3 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors cursor-pointer mt-1 shadow-sm shadow-primary/30">Sign Up Free</div></Link></div>)}
        </div>
      </aside>

      <main className="flex-1 w-full max-w-full min-h-screen relative overflow-x-hidden flex flex-col bg-mesh">
        <div className="hidden md:flex items-center gap-4 px-8 py-3 border-b border-border/60 bg-background/60 backdrop-blur-md sticky top-0 z-30">
          <GlobalSearch />
          <NotificationBell />
        </div>
        <div className="md:hidden px-3 py-2.5 border-b border-border/60 bg-background/80 backdrop-blur-sm"><GlobalSearch onClose={() => setMobileMenuOpen(false)} /></div>
        {mobileMenuOpen && <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden" onClick={() => setMobileMenuOpen(false)} />}
        <div className="absolute inset-0 bg-dot-grid opacity-40 pointer-events-none" />
        <div className="relative p-4 md:p-8 max-w-6xl mx-auto w-full pb-24 md:pb-10">{children}</div>
      </main>
    </div>
  );
}
