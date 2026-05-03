import { useAuth } from "@/lib/auth";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { MapPin, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const inp = "w-full h-11 px-4 rounded-xl border border-border bg-background text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors";
const sel = "w-full h-11 px-4 rounded-xl border border-border bg-background text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors cursor-pointer";

const ROLES = [
  { value: "worker", label: "Find Work", desc: "Job seeker, freelancer" },
  { value: "employer", label: "Hire People", desc: "Post jobs, recruit" },
  { value: "buyer", label: "Buy / Browse", desc: "Shop, find services" },
  { value: "seller", label: "Sell / Offer", desc: "Sell products or services" },
];

const AP_DISTRICTS = ["Guntur", "Narasaraopet", "Palnadu", "Bapatla", "Krishna", "NTR", "Eluru", "West Godavari", "East Godavari", "Kakinada", "Visakhapatnam", "Srikakulam", "Vizianagaram", "Kurnool", "Nandyal", "Prakasam", "SPSR Nellore", "YSR Kadapa", "Tirupati", "Chittoor"];

export function Register() {
  const { login } = useAuth();
  const [, setLocation] = useLocation();
  const [selectedRoles, setSelectedRoles] = useState<string[]>(["buyer"]);

  const toggleRole = (role: string) => setSelectedRoles(prev => prev.includes(role) ? prev.filter(r => r !== role) : [...prev, role]);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    login();
    setLocation("/");
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 py-10 animate-in fade-in duration-500">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary mb-4 shadow-lg shadow-primary/30">
            <MapPin className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-display font-bold tracking-tight">Join LocalConnect</h1>
          <p className="text-muted-foreground text-sm mt-1">Connect with your local community in Guntur & Narasaraopet</p>
        </div>

        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
          <div className="bg-amber-500/8 border-b border-amber-500/20 px-6 py-3">
            <p className="text-xs text-amber-700 font-medium text-center">Demo mode — registration will auto-sign you in</p>
          </div>

          <div className="p-6">
            <form onSubmit={handleRegister} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold">Full Name <span className="text-red-500">*</span></label>
                  <input required type="text" placeholder="Aarav Patel" className={inp} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold">Phone <span className="text-red-500">*</span></label>
                  <input required type="tel" placeholder="+91 98765 43210" className={inp} />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold">District <span className="text-red-500">*</span></label>
                <select required className={sel} defaultValue="Narasaraopet">
                  {AP_DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>

              <div className="space-y-2.5">
                <label className="text-sm font-semibold">I want to <span className="text-muted-foreground font-normal">(select all that apply)</span></label>
                <div className="grid grid-cols-2 gap-2">
                  {ROLES.map(role => {
                    const active = selectedRoles.includes(role.value);
                    return (
                      <button key={role.value} type="button" onClick={() => toggleRole(role.value)}
                        className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${active ? "bg-primary/8 border-primary/40 text-foreground" : "border-border hover:border-primary/20 hover:bg-muted/40"}`}>
                        <div className={`w-4 h-4 rounded-md border-2 flex items-center justify-center shrink-0 transition-colors ${active ? "bg-primary border-primary" : "border-muted-foreground/30"}`}>
                          {active && <CheckCircle2 className="w-3 h-3 text-white" />}
                        </div>
                        <div>
                          <p className="text-xs font-bold">{role.label}</p>
                          <p className="text-xs text-muted-foreground">{role.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold">Password <span className="text-red-500">*</span></label>
                <input required type="password" placeholder="Create a strong password" className={inp} />
              </div>

              <Button type="submit" className="w-full h-11 rounded-xl btn-glow font-semibold">
                Create Account
              </Button>

              <p className="text-center text-xs text-muted-foreground">
                By registering you agree to our{" "}
                <button type="button" className="text-primary hover:underline">Terms of Service</button>{" "}
                and{" "}
                <button type="button" className="text-primary hover:underline">Privacy Policy</button>
              </p>
            </form>
          </div>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-primary font-semibold hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
