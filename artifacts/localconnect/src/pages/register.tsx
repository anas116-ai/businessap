import { useAuth } from "@/lib/auth";
import { useLocation } from "wouter";
import { Store } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Register() {
  const { login } = useAuth();
  const [, setLocation] = useLocation();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    login(); // Auto login after register
    setLocation("/");
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center animate-in fade-in duration-500 py-8">
      <div className="w-full max-w-xl bg-card border rounded-2xl shadow-xl overflow-hidden">
        <div className="p-8 text-center bg-primary/5 border-b">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg text-primary-foreground">
            <Store className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold font-display mb-2">Join LocalConnect</h1>
          <p className="text-muted-foreground">Create an account to start participating in your local economy</p>
        </div>
        
        <div className="p-8">
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Full Name</label>
                <input 
                  type="text" 
                  placeholder="Aarav Patel"
                  className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Phone Number</label>
                <input 
                  type="tel" 
                  placeholder="+91"
                  className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Primary District/City</label>
              <input 
                type="text" 
                placeholder="e.g. Pune"
                className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">I am looking to (select all that apply):</label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {['Find Work', 'Hire People', 'Buy Products', 'Sell Products', 'Find Services', 'Offer Services'].map(role => (
                  <label key={role} className="flex items-center space-x-2 border rounded-lg p-3 cursor-pointer hover:bg-muted/50">
                    <input type="checkbox" className="rounded border-primary text-primary focus:ring-primary h-4 w-4" />
                    <span className="text-sm font-medium">{role}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <div className="space-y-2 pt-2">
              <label className="text-sm font-medium">Password</label>
              <input 
                type="password" 
                className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>
            
            <Button type="submit" className="w-full mt-8" size="lg">
              Create Account
            </Button>
          </form>
          
          <div className="mt-8 text-center text-sm text-muted-foreground">
            Already have an account? <a href="/login" className="text-primary font-medium hover:underline">Sign in here</a>
          </div>
        </div>
      </div>
    </div>
  );
}
