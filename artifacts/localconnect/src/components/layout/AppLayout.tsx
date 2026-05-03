import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { 
  Home, Briefcase, Store, ShoppingBag, 
  Wrench, Building2, CalendarDays, Bell,
  UserCircle, LogOut, LogIn, Menu, X
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { currentUser, logout } = useAuth();
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Dashboard", icon: Home },
    { href: "/jobs", label: "Jobs", icon: Briefcase },
    { href: "/businesses", label: "Businesses", icon: Store },
    { href: "/products", label: "Products", icon: ShoppingBag },
    { href: "/services", label: "Services", icon: Wrench },
    { href: "/properties", label: "Properties", icon: Building2 },
    { href: "/events", label: "Events", icon: CalendarDays },
    { href: "/announcements", label: "Announcements", icon: Bell },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-4 border-b bg-card sticky top-0 z-50">
        <div className="flex items-center gap-2 text-primary font-bold text-xl font-display">
          <Store className="h-6 w-6" />
          <span>LocalConnect</span>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 -mr-2 text-foreground">
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Sidebar Desktop / Mobile Menu */}
      <aside className={cn(
        "fixed md:sticky top-0 left-0 z-40 h-[100dvh] w-64 bg-card border-r flex flex-col transition-transform duration-300 ease-in-out",
        mobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      )}>
        <div className="p-6 hidden md:flex items-center gap-2 text-primary font-bold text-2xl font-display">
          <Store className="h-8 w-8" />
          <span>LocalConnect</span>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 md:py-0 px-4 flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href || (item.href !== "/" && location.startsWith(item.href));
            return (
              <Link key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)}>
                <div className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer",
                  isActive 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}>
                  <Icon className="h-5 w-5" />
                  {item.label}
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t mt-auto">
          {currentUser ? (
            <div className="space-y-4">
              <Link href="/profile" onClick={() => setMobileMenuOpen(false)}>
                <div className="flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer hover:bg-muted transition-colors">
                  <UserCircle className="h-10 w-10 text-muted-foreground" />
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-foreground">{currentUser.fullName}</span>
                    <span className="text-xs text-muted-foreground truncate max-w-[120px]">{currentUser.district}</span>
                  </div>
                </div>
              </Link>
              <Button variant="outline" className="w-full justify-start text-muted-foreground" onClick={() => { logout(); setMobileMenuOpen(false); }}>
                <LogOut className="mr-2 h-4 w-4" />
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
      <main className="flex-1 w-full max-w-full min-h-screen relative overflow-x-hidden">
        {/* Mobile menu overlay */}
        {mobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-30 md:hidden" 
            onClick={() => setMobileMenuOpen(false)}
          />
        )}
        <div className="p-4 md:p-8 max-w-6xl mx-auto pb-24 md:pb-8">
          {children}
        </div>
      </main>
    </div>
  );
}
