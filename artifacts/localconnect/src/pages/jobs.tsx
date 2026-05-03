import { useListJobs } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Briefcase, MapPin, Clock, IndianRupee, AlertCircle, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookmarkButton } from "@/components/BookmarkButton";
import { JOB_CATEGORY_LABELS, PAY_TYPE_LABELS, label } from "@/lib/categoryLabels";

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
            <div key={job.id} className="group bg-card border rounded-xl p-5 hover:border-primary/50 hover:shadow-md transition-all flex flex-col h-full relative">
              <div className="flex justify-between items-start mb-3">
                <div className="flex gap-2 flex-wrap">
                  {job.isUrgent && (
                    <Badge variant="destructive" className="text-xs">
                      <AlertCircle className="w-3 h-3 mr-1" />
                      Urgent
                    </Badge>
                  )}
                  <Badge variant="secondary" className="text-xs bg-primary/10 text-primary hover:bg-primary/20">
                    {label(JOB_CATEGORY_LABELS, job.category ?? "")}
                  </Badge>
                </div>
                <BookmarkButton
                  type="JOB"
                  referenceId={job.id}
                  title={job.title}
                  description={job.locationAddress}
                />
              </div>

              <Link href={`/jobs/${job.id}`}>
                <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors line-clamp-1 cursor-pointer">{job.title}</h3>
              </Link>
              <p className="text-sm text-muted-foreground mb-3 font-medium">{job.employerName}</p>

              <div className="mt-auto space-y-2">
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 mr-2 text-primary/70 shrink-0" />
                  <span className="line-clamp-1">{job.locationAddress}</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="w-4 h-4 mr-2 text-primary/70 shrink-0" />
                  <span>{job.timings}</span>
                </div>
                <div className="flex justify-between items-center pt-1">
                  <div className="flex items-center text-sm font-bold text-primary">
                    <IndianRupee className="w-4 h-4 mr-0.5" />
                    {job.payAmount?.toLocaleString("en-IN")}
                    <span className="text-muted-foreground font-normal ml-1">{label(PAY_TYPE_LABELS, job.payType ?? "")}</span>
                  </div>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(`Hi, I saw your job listing "${job.title}" on LocalConnect`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1 text-xs text-green-600 hover:text-green-700 bg-green-500/10 hover:bg-green-500/20 px-2 py-1 rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!isLoading && !data?.jobs.length && (
        <div className="text-center py-16 text-muted-foreground">
          <Briefcase className="h-12 w-12 mx-auto mb-4 opacity-30" />
          <p className="text-lg font-medium">No jobs found</p>
          <p className="text-sm mt-1">Be the first to post a job in your area</p>
        </div>
      )}
    </div>
  );
}
