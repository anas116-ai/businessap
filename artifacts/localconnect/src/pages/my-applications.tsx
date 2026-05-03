import { useGetMyApplications } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Briefcase, MapPin, Clock, ChevronRight, IndianRupee, Plus, CheckCircle2, Hourglass, XCircle, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/PageHeader";
import { formatDistanceToNow } from "date-fns";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";
import { useMemo } from "react";

const STATUS_STYLE: Record<string, string> = {
  PENDING: "bg-amber-500/10 text-amber-700 border border-amber-500/20",
  SHORTLISTED: "bg-blue-500/10 text-blue-700 border border-blue-500/20",
  ACCEPTED: "bg-emerald-500/10 text-emerald-700 border border-emerald-500/20",
  REJECTED: "bg-red-500/10 text-red-700 border border-red-500/20",
};

const STATUS_LABEL: Record<string, string> = {
  PENDING: "Under Review",
  SHORTLISTED: "Shortlisted ✦",
  ACCEPTED: "Accepted ✓",
  REJECTED: "Not Selected",
};

const STATUS_STAT: Array<{ key: string; label: string; icon: React.ComponentType<{ className?: string }>; color: string; bg: string }> = [
  { key: "PENDING", label: "Under Review", icon: Hourglass, color: "text-amber-500", bg: "bg-amber-500/8" },
  { key: "SHORTLISTED", label: "Shortlisted", icon: Star, color: "text-blue-500", bg: "bg-blue-500/8" },
  { key: "ACCEPTED", label: "Accepted", icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-500/8" },
  { key: "REJECTED", label: "Rejected", icon: XCircle, color: "text-red-500", bg: "bg-red-500/8" },
];

export function MyApplications() {
  const { currentUser } = useAuth();
  const { data, isLoading } = useGetMyApplications({ query: { enabled: !!currentUser, queryKey: ["/api/my/applications"] } });

  const statusCounts = useMemo(() => {
    const apps = data?.applications ?? [];
    return apps.reduce<Record<string, number>>((acc, a) => {
      acc[a.status] = (acc[a.status] || 0) + 1;
      return acc;
    }, {});
  }, [data?.applications]);

  if (!currentUser) {
    return (
      <div className="text-center py-20 animate-in fade-in duration-500">
        <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
          <Briefcase className="w-8 h-8 text-blue-500/50" />
        </div>
        <h2 className="text-xl font-display font-bold mb-2">Login Required</h2>
        <p className="text-muted-foreground mb-6">Please log in to view your job applications.</p>
        <Link href="/login"><Button className="rounded-xl">Sign In</Button></Link>
      </div>
    );
  }

  const applications = data?.applications ?? [];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader
        title="My Applications"
        subtitle="Track the status of all your job applications in one place."
        icon={<Briefcase className="h-5 w-5" />}
        gradient="blue"
        action={
          <Link href="/jobs">
            <Button variant="outline" className="rounded-xl gap-2">
              <Plus className="h-4 w-4" />Find Jobs
            </Button>
          </Link>
        }
      />

      {/* Status breakdown */}
      {!isLoading && applications.length > 0 && (
        <div className="grid grid-cols-4 divide-x divide-border/60 bg-card border border-border/80 rounded-2xl overflow-hidden shadow-sm">
          {STATUS_STAT.map(item => (
            <div key={item.key} className="flex flex-col items-center gap-1 py-4 px-2">
              <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center mb-1", item.bg)}>
                <item.icon className={cn("h-4 w-4", item.color)} />
              </div>
              <span className="text-2xl font-display font-bold">{statusCounts[item.key] ?? 0}</span>
              <span className="text-[10px] text-muted-foreground font-medium text-center leading-tight">{item.label}</span>
            </div>
          ))}
        </div>
      )}

      <div className="max-w-3xl space-y-4">
        {isLoading ? (
          [1, 2, 3].map((i) => <div key={i} className="h-28 bg-muted rounded-2xl animate-pulse" />)
        ) : (
          <>
            {applications.map((app) => (
              <Link key={app.id} href={`/jobs/${app.jobId}`}>
                <div className="bg-card border border-border rounded-2xl p-5 hover:border-primary/40 hover:shadow-md transition-all cursor-pointer group">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex gap-4 flex-1">
                      <div className="w-11 h-11 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
                        <Briefcase className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display font-bold text-base leading-tight mb-1 group-hover:text-primary transition-colors">{app.jobTitle}</h3>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                          {(app as any).employerName && (
                            <span className="font-semibold text-foreground/70">{(app as any).employerName}</span>
                          )}
                          {(app as any).locationAddress && (
                            <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{(app as any).locationAddress}</span>
                          )}
                          {(app as any).payAmount && (
                            <span className="flex items-center gap-0.5 font-semibold text-primary">
                              <IndianRupee className="h-3 w-3" />{(app as any).payAmount.toLocaleString("en-IN")}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between md:justify-end gap-4 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 mt-3 md:mt-0">
                      <div className="flex flex-col md:items-end gap-1.5">
                        <span className={cn("text-xs font-bold px-3 py-1.5 rounded-full", STATUS_STYLE[app.status] ?? "bg-muted text-muted-foreground border border-border")}>
                          {STATUS_LABEL[app.status] ?? app.status}
                        </span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          Applied {formatDistanceToNow(new Date(app.appliedAt), { addSuffix: true })}
                        </span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground hidden md:block group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                  {app.coverNote && (
                    <div className="mt-3 pt-3 border-t border-border/60">
                      <p className="text-xs text-muted-foreground line-clamp-2 italic">"{app.coverNote}"</p>
                    </div>
                  )}
                </div>
              </Link>
            ))}

            {applications.length === 0 && (
              <div className="py-20 text-center border border-dashed border-border rounded-2xl bg-muted/10">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="w-7 h-7 text-blue-500/50" />
                </div>
                <h3 className="text-lg font-display font-semibold mb-1">No applications yet</h3>
                <p className="text-muted-foreground text-sm mb-5">Start applying to jobs and track your progress here.</p>
                <Link href="/jobs"><Button className="rounded-xl">Find Jobs</Button></Link>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
