import { useGetMyApplications } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Briefcase, Calendar, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";
import { useAuth } from "@/lib/auth";

export function MyApplications() {
  const { currentUser } = useAuth();
  const { data, isLoading } = useGetMyApplications({ query: { enabled: !!currentUser, queryKey: ["/api/my/applications"] } });

  if (!currentUser) {
    return (
      <div className="text-center py-20 animate-in fade-in duration-500">
        <Briefcase className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
        <h2 className="text-2xl font-bold mb-2">Login Required</h2>
        <p className="text-muted-foreground mb-6">Please log in to view your job applications.</p>
        <Link href="/login" className="text-primary hover:underline">Go to Login</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold font-display">My Applications</h1>
        <p className="text-muted-foreground">Track the status of your job applications.</p>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 bg-muted rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {data?.applications.map((app) => (
            <Link key={app.id} href={`/jobs/${app.jobId}`}>
              <div className="bg-card border rounded-xl p-5 hover:border-primary/50 hover:shadow-md transition-all cursor-pointer flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Briefcase className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg leading-tight mb-1">{app.jobTitle}</h3>
                    <div className="text-sm text-muted-foreground flex items-center gap-4">
                      <span className="flex items-center">
                        <Calendar className="w-3.5 h-3.5 mr-1" />
                        Applied {formatDistanceToNow(new Date(app.appliedAt), { addSuffix: true })}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant={app.status === 'Pending' ? 'secondary' : app.status === 'Accepted' ? 'default' : 'destructive'} 
                    className={app.status === 'Accepted' ? 'bg-green-500 hover:bg-green-600' : ''}>
                    {app.status}
                  </Badge>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </div>
              </div>
            </Link>
          ))}
          {(!data?.applications || data.applications.length === 0) && (
            <div className="py-16 text-center border rounded-xl bg-muted/20">
              <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-1">No applications yet</h3>
              <p className="text-muted-foreground mb-4">You haven't applied to any jobs.</p>
              <Link href="/jobs" className="text-primary hover:underline">Browse Jobs</Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
