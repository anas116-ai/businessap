import { useListJobs } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Briefcase, MapPin, Clock, DollarSign, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function Jobs() {
  const { data, isLoading } = useListJobs();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display">Jobs Marketplace</h1>
          <p className="text-muted-foreground">Find local work opportunities or post a job.</p>
        </div>
        <Link href="/jobs/post">
          <Button className="shrink-0">Post a Job</Button>
        </Link>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-48 bg-muted rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {data?.jobs.map((job) => (
            <Link key={job.id} href={`/jobs/${job.id}`}>
              <div className="group bg-card border rounded-xl p-5 hover:border-primary/50 hover:shadow-md transition-all cursor-pointer flex flex-col h-full">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex gap-2">
                    {job.isUrgent && (
                      <Badge variant="destructive" className="text-xs">
                        <AlertCircle className="w-3 h-3 mr-1" />
                        Urgent
                      </Badge>
                    )}
                    <Badge variant="secondary" className="text-xs bg-primary/10 text-primary hover:bg-primary/20">
                      {job.category}
                    </Badge>
                  </div>
                  <div className="text-sm font-semibold text-primary flex items-center">
                    <DollarSign className="w-4 h-4 mr-0.5" />
                    {job.payAmount} / {job.payType}
                  </div>
                </div>
                
                <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors line-clamp-1">{job.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 font-medium">{job.employerName}</p>
                
                <div className="mt-auto space-y-2">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 mr-2 text-primary/70" />
                    <span className="line-clamp-1">{job.locationAddress}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Briefcase className="w-4 h-4 mr-2 text-primary/70" />
                      {job.workType}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2 text-primary/70" />
                      {job.timings}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
          {(!data?.jobs || data.jobs.length === 0) && (
            <div className="col-span-full py-12 text-center border rounded-xl bg-muted/20">
              <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-1">No jobs found</h3>
              <p className="text-muted-foreground mb-4">Try adjusting your filters or check back later.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
