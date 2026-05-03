import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { useTheme } from "@/lib/theme";
import {
  Home, Briefcase, Store, ShoppingBag,
  Wrench, Building2, CalendarDays, Bell,
  UserCircle, LogOut, Menu, X, Moon, Sun, Bookmark
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { NotificationBell } from "@/components/NotificationBell";
import { GlobalSearch } from "@/components/GlobalSearch";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { currentUser, logout } = useAuth();
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggle: toggleTheme } = useTheme();

  const navItems = [
    { href: "/", label: "Dashboard", icon: Home },
    { href: "/jobs", label: "Jobs", icon: Briefcase },
    { href: "/businesses", label: "Businesses", icon: Store },
    { href: "/products", label: "Products", icon: ShoppingBag },
    { href: "/services", label: "Services", icon: Wrench },
    { href: "/properties", label: "Properties", icon: Building2 },
    { href: "/events", label: "Events", icon: CalendarDays },
    { href: "/announcements", label: "Announcements", icon: Bell },
    { href: "/bookmarks", label: "Saved", icon: Bookmark },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-3 border-b bg-card sticky top-0 z-50">
        <div className="flex items-center gap-2 text-primary font-bold text-xl font-display">
          <Store className="h-6 w-6" />
          <span>LocalConnect</span>
        </div>
        <div className="flex items-center gap-1">
          <NotificationBell />
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 -mr-1 text-foreground">
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Sidebar Desktop / Mobile Menu */}
      <aside className={cn(
        "fixed md:sticky top-0 left-0 z-40 h-[100dvh] w-64 bg-card border-r flex flex-col transition-transform duration-300 ease-in-out",
        mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        {/* Logo + dark mode toggle */}
        <div className="p-5 hidden md:flex items-center justify-between text-primary font-bold text-xl font-display border-b">
          <div className="flex items-center gap-2">
            <Store className="h-7 w-7" />
            <span>LocalConnect</span>
          </div>
          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 flex flex-col gap-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
            return (
              <Link key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)}>
                <div className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}>
                  <Icon className="h-4.5 w-4.5 h-5 w-5" />
                  {item.label}
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t mt-auto">
          {currentUser ? (
            <div className="space-y-2">
              <Link href="/profile" onClick={() => setMobileMenuOpen(false)}>
                <div className="flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer hover:bg-muted transition-colors">
                  <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0 overflow-hidden">
                    {currentUser.profileImage ? (
                      <img src={currentUser.profileImage} alt={currentUser.fullName} className="w-full h-full object-cover" />
                    ) : (
                      <UserCircle className="h-9 w-9 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-bold text-foreground truncate">{currentUser.fullName}</span>
                    <span className="text-xs text-muted-foreground truncate">{currentUser.district}</span>
                  </div>
                </div>
              </Link>
              <Button variant="outline" size="sm" className="w-full justify-start text-muted-foreground text-xs" onClick={() => { logout(); setMobileMenuOpen(false); }}>
                <LogOut className="mr-2 h-3.5 w-3.5" />
                Sign Out
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="outline" className="w-full">Log In</Button>
              </Link>
              <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Sign Up</Button>
              </Link>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-full min-h-screen relative overflow-x-hidden flex flex-col">
        {/* Desktop top bar */}
        <div className="hidden md:flex items-center gap-3 px-8 py-3 border-b bg-card/60 backdrop-blur-sm sticky top-0 z-30">
          <GlobalSearch />
          <NotificationBell />
        </div>

        {/* Mobile search bar */}
        <div className="md:hidden px-3 py-2 border-b bg-card/80">
          <GlobalSearch onClose={() => setMobileMenuOpen(false)} />
        </div>

        {/* Mobile menu overlay */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-30 md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}
        <div className="p-4 md:p-8 max-w-6xl mx-auto w-full pb-24 md:pb-8">
          {children}
        </div>
      </main>
    </div>
  );
}
