import { useAuth } from "@/lib/auth";
import { UserCircle, MapPin, Mail, Phone, Calendar, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Link } from "wouter";

export function Profile() {
  const { currentUser, logout } = useAuth();

  if (!currentUser) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in duration-500">
        <UserCircle className="w-20 h-20 text-muted-foreground mb-4 opacity-50" />
        <h2 className="text-2xl font-bold mb-2">Not Logged In</h2>
        <p className="text-muted-foreground mb-6">Please log in to view your profile.</p>
        <Link href="/login">
          <Button>Go to Login</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="bg-card border rounded-2xl overflow-hidden shadow-sm relative">
        <div className="h-32 md:h-48 bg-gradient-to-r from-primary/80 to-secondary/80"></div>
        
        <div className="px-6 md:px-10 pb-8 relative">
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 -mt-16 md:-mt-20 mb-6">
            <div className="flex items-end gap-5">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl bg-background border-4 border-background shadow-md flex items-center justify-center overflow-hidden shrink-0">
                {currentUser.profileImage ? (
                  <img src={currentUser.profileImage} alt={currentUser.fullName} className="w-full h-full object-cover" />
                ) : (
                  <UserCircle className="w-20 h-20 text-muted-foreground/30" />
                )}
              </div>
              <div className="mb-2 md:mb-4">
                <h1 className="text-2xl md:text-4xl font-bold font-display text-foreground">{currentUser.fullName}</h1>
                <div className="flex flex-wrap gap-2 mt-2">
                  {currentUser.roles.map(role => (
                    <Badge key={role} variant="secondary" className="capitalize">{role}</Badge>
                  ))}
                </div>
              </div>
            </div>
            
            <Button variant="outline" className="md:mb-4" onClick={() => logout()}>
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold font-display mb-4 border-b pb-2">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center text-muted-foreground">
                    <Phone className="w-5 h-5 mr-3 text-primary" />
                    <span className="font-medium text-foreground">{currentUser.phone}</span>
                  </div>
                  {currentUser.email && (
                    <div className="flex items-center text-muted-foreground">
                      <Mail className="w-5 h-5 mr-3 text-primary" />
                      <span className="font-medium text-foreground">{currentUser.email}</span>
                    </div>
                  )}
                  <div className="flex items-center text-muted-foreground">
                    <MapPin className="w-5 h-5 mr-3 text-primary" />
                    <span className="font-medium text-foreground">{currentUser.district}, {currentUser.state}</span>
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <Calendar className="w-5 h-5 mr-3 text-primary" />
                    <span className="text-sm">Joined {format(new Date(currentUser.createdAt), 'MMMM yyyy')}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold font-display mb-4 border-b pb-2">Account Status</h3>
                <div className="bg-primary/5 border border-primary/20 rounded-xl p-5 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-primary mb-1">Active Account</div>
                    <p className="text-sm text-muted-foreground">Your profile is visible to others in the community.</p>
                  </div>
                  <Badge className="bg-green-500 hover:bg-green-600">Verified</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Link href="/my/applications">
          <DashboardLinkCard title="My Applications" count={0} />
        </Link>
        <Link href="/my/bookings">
          <DashboardLinkCard title="My Bookings" count={0} />
        </Link>
        <Link href="/businesses">
          <DashboardLinkCard title="Businesses" count={0} />
        </Link>
        <Link href="/products">
          <DashboardLinkCard title="Products" count={0} />
        </Link>
      </div>
    </div>
  );
}

function DashboardLinkCard({ title, count }: { title: string, count: number }) {
  return (
    <div className="bg-card border rounded-xl p-5 text-center hover:border-primary/50 transition-colors cursor-pointer h-full flex flex-col justify-center">
      <div className="text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors">{title}</div>
    </div>
  );
}
