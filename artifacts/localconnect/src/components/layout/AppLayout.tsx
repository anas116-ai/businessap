import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { useTheme } from "@/lib/theme";
import {
  LayoutDashboard, Briefcase, Store, ShoppingBag,
  Wrench, Building2, CalendarDays, Bell,
  UserCircle, LogOut, Menu, X, Moon, Sun, Bookmark,
  ChevronRight
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { NotificationBell } from "@/components/NotificationBell";
import { GlobalSearch } from "@/components/GlobalSearch";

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
    <div className="flex items-center gap-2.5">
      <div className="relative w-8 h-8 shrink-0">
        <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
          <defs>
            <linearGradient id="lgLogo" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F97316"/>
              <stop offset="1" stopColor="#DC2626"/>
            </linearGradient>
          </defs>
          <rect width="32" height="32" rx="8" fill="url(#lgLogo)"/>
          <path d="M16 6C11.58 6 8 9.58 8 14C8 20 16 26 16 26C16 26 24 20 24 14C24 9.58 20.42 6 16 6Z" fill="white" fillOpacity="0.95"/>
          <circle cx="16" cy="14" r="3.5" fill="url(#lgLogo)"/>
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display font-bold text-white text-base tracking-tight leading-none">LocalConnect</span>
        <span className="text-[10px] font-medium text-orange-400/80 tracking-widest uppercase mt-0.5">Pro</span>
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
      {/* ── Mobile Header ── */}
      <header className="md:hidden flex items-center justify-between px-4 py-3 border-b bg-sidebar sticky top-0 z-50">
        <Logo />
        <div className="flex items-center gap-1">
          <NotificationBell dark />
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          >
            {theme === "dark" ? <Sun className="h-4.5 w-4.5 h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* ── Dark Sidebar ── */}
      <aside className={cn(
        "fixed md:sticky top-0 left-0 z-40 h-[100dvh] w-64 flex flex-col transition-transform duration-300 ease-in-out",
        "bg-sidebar border-r border-sidebar-border",
        mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        {/* Logo */}
        <div className="hidden md:flex items-center justify-between px-5 py-5 border-b border-sidebar-border">
          <Logo />
          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-lg text-white/40 hover:text-white/80 hover:bg-white/8 transition-colors"
            title="Toggle theme"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 flex flex-col gap-0.5">
          <p className="text-[10px] font-semibold text-white/25 uppercase tracking-widest px-3 mb-2">Menu</p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
            return (
              <Link key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)}>
                <div className={cn(
                  "nav-item",
                  isActive
                    ? "active"
                    : "text-white/55"
                )}>
                  <Icon className={cn("h-4 w-4 shrink-0", isActive ? "text-primary" : "")} />
                  <span className={isActive ? "font-semibold" : ""}>{item.label}</span>
                  {isActive && <ChevronRight className="ml-auto h-3.5 w-3.5 text-primary/60" />}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* User */}
        <div className="p-3 border-t border-sidebar-border">
          {currentUser ? (
            <div className="space-y-1">
              <Link href="/profile" onClick={() => setMobileMenuOpen(false)}>
                <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer hover:bg-white/6 transition-colors group">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-orange-600 flex items-center justify-center shrink-0 text-white font-bold text-sm">
                    {currentUser.fullName?.charAt(0) ?? "U"}
                  </div>
                  <div className="flex flex-col min-w-0 flex-1">
                    <span className="text-sm font-semibold text-white/90 truncate leading-none mb-0.5">{currentUser.fullName}</span>
                    <span className="text-xs text-white/40 truncate">{currentUser.district}</span>
                  </div>
                </div>
              </Link>
              <button
                onClick={() => { logout(); setMobileMenuOpen(false); }}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-white/40 hover:text-white/70 hover:bg-white/6 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          ) : (
            <div className="space-y-2 px-1">
              <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                <div className="w-full text-center py-2 px-3 rounded-xl border border-white/15 text-sm text-white/70 hover:bg-white/8 transition-colors cursor-pointer">
                  Log In
                </div>
              </Link>
              <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                <div className="w-full text-center py-2 px-3 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors cursor-pointer mt-1">
                  Sign Up
                </div>
              </Link>
            </div>
          )}
        </div>
      </aside>

      {/* ── Main Content ── */}
      <main className="flex-1 w-full max-w-full min-h-screen relative overflow-x-hidden flex flex-col">
        {/* Top bar — desktop */}
        <div className="hidden md:flex items-center gap-4 px-8 py-3 border-b bg-background/80 backdrop-blur-md sticky top-0 z-30">
          <GlobalSearch />
          <NotificationBell />
        </div>

        {/* Top bar — mobile search */}
        <div className="md:hidden px-3 py-2.5 border-b bg-background/90 backdrop-blur-sm">
          <GlobalSearch onClose={() => setMobileMenuOpen(false)} />
        </div>

        {/* Mobile overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden" onClick={() => setMobileMenuOpen(false)} />
        )}

        {/* Dot grid background */}
        <div className="absolute inset-0 bg-dot-grid opacity-60 pointer-events-none" />

        <div className="relative p-4 md:p-8 max-w-6xl mx-auto w-full pb-24 md:pb-10">
          {children}
        </div>
      </main>
    </div>
  );
}
