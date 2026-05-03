import { useAuth } from "@/lib/auth";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { MapPin, Sparkles } from "lucide-react";

const inp = "w-full h-11 px-4 rounded-xl border border-border bg-background text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors";

export function Login() {
  const { login } = useAuth();
  const [, setLocation] = useLocation();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login();
    setLocation("/");
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 animate-in fade-in duration-500 bg-mesh">
      <div className="w-full max-w-md relative">
        <div className="absolute -inset-8 bg-gradient-to-br from-orange-500/15 via-fuchsia-500/10 to-cyan-500/10 blur-3xl rounded-full" />
        <div className="relative text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 mb-4 shadow-lg shadow-primary/30 border border-white/20">
            <MapPin className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-display font-bold tracking-tight">Welcome back</h1>
          <p className="text-muted-foreground text-sm mt-1">Sign in to LocalConnect Pro</p>
        </div>

        <div className="relative glass border border-border/70 rounded-3xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-pink-500/15 border-b border-white/10 px-6 py-3">
            <p className="text-xs text-foreground/80 font-medium text-center flex items-center justify-center gap-2"><Sparkles className="h-3.5 w-3.5 text-primary" />Demo mode — any credentials will sign you in as Aarav Patel</p>
          </div>
          <div className="p-6">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1.5"><label className="text-sm font-semibold">Phone Number</label><input type="tel" defaultValue="+91 9876543210" className={inp} placeholder="+91 98765 43210" /></div>
              <div className="space-y-1.5"><div className="flex items-center justify-between"><label className="text-sm font-semibold">Password</label><button type="button" className="text-xs text-primary hover:underline font-medium">Forgot password?</button></div><input type="password" defaultValue="password123" className={inp} placeholder="••••••••" /></div>
              <Button type="submit" className="w-full h-11 rounded-xl btn-glow font-semibold mt-2">Sign In</Button>
            </form>
            <div className="relative my-5"><div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div><div className="relative flex justify-center"><span className="bg-card text-xs text-muted-foreground px-3">or continue with</span></div></div>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => { login(); setLocation("/"); }} className="flex items-center justify-center gap-2 h-10 rounded-xl border border-border text-sm font-medium hover:bg-muted transition-colors">Google</button>
              <button onClick={() => { login(); setLocation("/"); }} className="flex items-center justify-center gap-2 h-10 rounded-xl border border-border text-sm font-medium hover:bg-muted transition-colors">Apple</button>
            </div>
          </div>
        </div>
        <p className="text-center text-sm text-muted-foreground mt-6">Don't have an account? <Link href="/register" className="text-primary font-semibold hover:underline">Create account</Link></p>
      </div>
    </div>
  );
}
