import { useListJobs } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Briefcase, MapPin, Clock, IndianRupee, AlertCircle, MessageCircle, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookmarkButton } from "@/components/BookmarkButton";
import { PageHeader } from "@/components/PageHeader";
import { JOB_CATEGORY_LABELS, PAY_TYPE_LABELS, label } from "@/lib/categoryLabels";
import { cn } from "@/lib/utils";

const CATEGORY_COLOR: Record<string, string> = {
  CATERING_AND_EVENTS: "bg-orange-500/10 text-orange-700",
  HOTEL_AND_RESTAURANT: "bg-amber-500/10 text-amber-700",
  MEDICAL_AND_PHARMACY: "bg-red-500/10 text-red-700",
  CONSTRUCTION_AND_LABOUR: "bg-stone-500/10 text-stone-700",
  CLEANING_AND_HOUSEKEEPING: "bg-cyan-500/10 text-cyan-700",
  DELIVERY_AND_LOGISTICS: "bg-blue-500/10 text-blue-700",
  RETAIL_AND_SALES: "bg-green-500/10 text-green-700",
  SECURITY_AND_GUARD: "bg-slate-500/10 text-slate-700",
  DRIVING: "bg-indigo-500/10 text-indigo-700",
  TEACHING_AND_TUTORING: "bg-violet-500/10 text-violet-700",
  DATA_ENTRY_AND_COMPUTER: "bg-purple-500/10 text-purple-700",
  AGRICULTURE_WORK: "bg-lime-500/10 text-lime-700",
};

export function Jobs() {
  const { data, isLoading } = useListJobs();

  return (
    <div className="space-y-0 animate-in fade-in duration-500">
      <PageHeader
        title="Jobs Marketplace"
        subtitle="Find local work or post an opportunity — connect with your community."
        icon={<Briefcase className="h-5 w-5" />}
        gradient="blue"
        action={
          <Link href="/jobs/post">
            <Button className="bg-primary text-white hover:bg-primary/90 shadow-sm btn-glow rounded-xl gap-2">
              <Plus className="h-4 w-4" />
              Post a Job
            </Button>
          </Link>
        }
      />

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1,2,3,4,5,6].map((i) => <div key={i} className="h-52 bg-muted rounded-2xl animate-pulse" />)}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {data?.jobs.map((job) => (
            <div key={job.id} className="group relative bg-card border border-border rounded-2xl p-5 card-hover flex flex-col h-full overflow-hidden">
              {/* Urgency stripe */}
              {job.isUrgent && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-red-500 to-orange-400 rounded-t-2xl" />
              )}

              <div className="flex justify-between items-start mb-3">
                <div className="flex gap-2 flex-wrap">
                  {job.isUrgent && (
                    <Badge className="bg-red-500/10 text-red-600 border-0 text-[10px] font-bold gap-1">
                      <AlertCircle className="w-2.5 h-2.5" />
                      URGENT
                    </Badge>
                  )}
                  <span className={cn(
                    "inline-flex items-center text-[11px] font-semibold px-2 py-0.5 rounded-lg",
                    CATEGORY_COLOR[job.category ?? ""] ?? "bg-primary/10 text-primary"
                  )}>
                    {label(JOB_CATEGORY_LABELS, job.category ?? "")}
                  </span>
                </div>
                <BookmarkButton type="JOB" referenceId={job.id} title={job.title} description={job.locationAddress} />
              </div>

              <Link href={`/jobs/${job.id}`}>
                <h3 className="font-display font-bold text-lg leading-snug mb-1 group-hover:text-primary transition-colors cursor-pointer line-clamp-2">{job.title}</h3>
              </Link>
              <p className="text-sm text-muted-foreground font-medium mb-4">{job.employerName}</p>

              <div className="mt-auto space-y-2 pt-3 border-t border-border/60">
                <div className="flex items-center text-xs text-muted-foreground">
                  <MapPin className="w-3.5 h-3.5 mr-1.5 text-primary/60 shrink-0" />
                  <span className="line-clamp-1">{job.locationAddress}</span>
                </div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <Clock className="w-3.5 h-3.5 mr-1.5 text-primary/60 shrink-0" />
                  <span>{job.timings}</span>
                </div>
                <div className="flex justify-between items-center pt-1">
                  <div className="flex items-center font-bold text-primary text-sm">
                    <IndianRupee className="w-3.5 h-3.5" />
                    {job.payAmount?.toLocaleString("en-IN")}
                    <span className="text-muted-foreground font-normal text-xs ml-1">{label(PAY_TYPE_LABELS, job.payType ?? "")}</span>
                  </div>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(`Hi, I saw your job "${job.title}" on LocalConnect`)}`}
                    target="_blank" rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-500/10 hover:bg-emerald-500/20 px-2.5 py-1 rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-3 h-3" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!isLoading && !data?.jobs.length && (
        <div className="text-center py-20 text-muted-foreground">
          <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
            <Briefcase className="h-8 w-8 text-blue-500/50" />
          </div>
          <p className="text-lg font-display font-semibold">No jobs found</p>
          <p className="text-sm mt-1">Be the first to post a job in your area</p>
        </div>
      )}
    </div>
  );
}
