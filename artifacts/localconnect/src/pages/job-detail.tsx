import { useGetJob, useApplyToJob } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Briefcase, MapPin, Clock, IndianRupee, AlertCircle, Users, Calendar, MessageCircle, ChevronLeft, CheckCircle2, Building2, Share2 } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { BookmarkButton } from "@/components/BookmarkButton";
import { JOB_CATEGORY_LABELS, PAY_TYPE_LABELS, label } from "@/lib/categoryLabels";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

const inputCls = "w-full h-11 px-4 rounded-xl border border-border bg-background text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors";
const textareaCls = "w-full px-4 py-3 rounded-xl border border-border bg-background text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none min-h-[110px]";

export function JobDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: job, isLoading } = useGetJob(id!, { query: { enabled: !!id, queryKey: ["/api/jobs", id] } });
  const { currentUser } = useAuth();
  const { toast } = useToast();
  const applyMutation = useApplyToJob();
  const [hasApplied, setHasApplied] = useState(false);
  const [applyOpen, setApplyOpen] = useState(false);
  const [coverNote, setCoverNote] = useState("");
  const [applicantName, setApplicantName] = useState(currentUser?.fullName ?? "");
  const [applicantPhone, setApplicantPhone] = useState(currentUser?.phone ?? "");

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto space-y-4 animate-pulse">
        <div className="h-10 bg-muted rounded-xl w-40" />
        <div className="h-56 bg-muted rounded-2xl" />
        <div className="grid md:grid-cols-3 gap-4"><div className="h-64 bg-muted rounded-2xl md:col-span-2" /><div className="h-64 bg-muted rounded-2xl" /></div>
      </div>
    );
  }
  if (!job) return (
    <div className="text-center py-20"><p className="text-xl font-display font-bold text-muted-foreground">Job not found</p><Link href="/jobs"><Button className="mt-4">← Browse Jobs</Button></Link></div>
  );

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantPhone || !coverNote) {
      toast({ title: "Please fill in all fields", variant: "destructive" });
      return;
    }
    applyMutation.mutate(
      { data: { coverNote: `Name: ${applicantName}\nPhone: ${applicantPhone}\n\n${coverNote}` } } as any,
      {
        onSuccess: () => {
          setHasApplied(true);
          setApplyOpen(false);
          toast({ title: "Application Submitted! 🎉", description: "The employer has been notified and will review your application." });
        },
        onError: () => {
          toast({ title: "Could not submit application", description: "Please try again.", variant: "destructive" });
        },
      }
    );
  };

  const whatsappMsg = `Hi, I saw your job listing "${job.title}" at ${job.employerName} on LocalConnect. I am interested to apply. Please let me know how to proceed.`;

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Back */}
      <Link href="/jobs">
        <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors font-medium group">
          <ChevronLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to Jobs
        </button>
      </Link>

      {/* Hero */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className={cn("h-3", job.isUrgent ? "bg-gradient-to-r from-red-500 to-orange-400" : "bg-gradient-to-r from-blue-500 to-indigo-600")} />
        <div className="p-6 md:p-8">
          <div className="flex flex-col md:flex-row justify-between gap-6">
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-3">
                {job.isUrgent && (
                  <span className="inline-flex items-center gap-1 bg-red-500/10 text-red-600 text-xs font-bold px-2.5 py-1 rounded-full">
                    <AlertCircle className="w-3 h-3" />URGENT
                  </span>
                )}
                <span className="inline-flex items-center bg-blue-500/10 text-blue-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                  {label(JOB_CATEGORY_LABELS, job.category ?? "")}
                </span>
                <span className="inline-flex items-center bg-muted text-muted-foreground text-xs font-medium px-2.5 py-1 rounded-full">
                  {job.workType}
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-display font-bold tracking-tight mb-2">{job.title}</h1>
              <div className="flex items-center gap-2 text-muted-foreground font-medium">
                <Building2 className="h-4 w-4 text-primary shrink-0" />
                <span>{job.employerName}</span>
              </div>
            </div>
            <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-display font-bold text-primary flex items-center">
                  <IndianRupee className="h-6 w-6" />
                  {job.payAmount?.toLocaleString("en-IN")}
                </span>
                <span className="text-muted-foreground text-sm">{label(PAY_TYPE_LABELS, job.payType ?? "")}</span>
              </div>
              <div className="flex gap-2">
                <BookmarkButton type="JOB" referenceId={job.id} title={job.title} description={job.locationAddress} />
                <button
                  onClick={() => navigator.share?.({ title: job.title, text: `Check out this job: ${job.title}`, url: window.location.href })}
                  className="p-2 rounded-xl border border-border text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <Share2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="md:col-span-2 space-y-6">
          {/* Stats strip */}
          <div className="bg-card border border-border rounded-2xl p-5 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: MapPin, label: "Location", value: job.locationAddress },
              { icon: Clock, label: "Timings", value: job.timings },
              { icon: Users, label: "Openings", value: `${(job.totalPositions ?? 1) - (job.filledPositions ?? 0)} available` },
              { icon: Calendar, label: "Posted", value: format(new Date(job.postedAt), "dd MMM yyyy") },
            ].map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <item.icon className="h-3.5 w-3.5" />{item.label}
                </span>
                <span className="text-sm font-semibold">{item.value}</span>
              </div>
            ))}
          </div>

          {/* Description */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <h2 className="font-display font-bold text-lg mb-4">Job Description</h2>
            <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap text-sm">{job.description}</p>
          </div>

          {/* Skills */}
          {job.skillsRequired && job.skillsRequired.length > 0 && (
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-display font-bold text-lg mb-4">Skills Required</h2>
              <div className="flex flex-wrap gap-2">
                {job.skillsRequired.map((skill, i) => (
                  <span key={i} className="bg-blue-500/8 text-blue-700 border border-blue-500/20 text-xs font-semibold px-3 py-1.5 rounded-lg">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Apply card */}
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
            <div className="text-center mb-5">
              <div className="text-2xl font-display font-bold text-primary flex items-center justify-center">
                <IndianRupee className="h-5 w-5" />
                {job.payAmount?.toLocaleString("en-IN")}
                <span className="text-sm font-normal text-muted-foreground ml-1">{label(PAY_TYPE_LABELS, job.payType ?? "")}</span>
              </div>
            </div>
            {hasApplied ? (
              <div className="flex items-center justify-center gap-2 bg-emerald-500/10 text-emerald-700 py-3 rounded-xl font-semibold text-sm">
                <CheckCircle2 className="h-5 w-5" />
                Application Submitted!
              </div>
            ) : (
              <Button
                className="w-full btn-glow rounded-xl h-11 font-semibold"
                onClick={() => {
                  if (!currentUser) { toast({ title: "Please log in to apply", variant: "destructive" }); return; }
                  setApplyOpen(true);
                }}
                disabled={applyMutation.isPending}
              >
                <Briefcase className="h-4 w-4 mr-2" />
                Apply Now
              </Button>
            )}
            <a
              href={`https://wa.me/?text=${encodeURIComponent(whatsappMsg)}`}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full mt-3 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 transition-colors text-sm font-semibold"
            >
              <MessageCircle className="h-4 w-4" />
              Contact via WhatsApp
            </a>
          </div>

          {/* Employer */}
          <div className="bg-card border border-border rounded-2xl p-5">
            <h3 className="font-display font-bold mb-3 text-sm">About the Employer</h3>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 font-bold text-primary">
                {job.employerName?.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-sm">{job.employerName}</p>
                <p className="text-xs text-muted-foreground">{job.locationAddress}</p>
              </div>
            </div>
          </div>

          {/* Tips */}
          <div className="bg-amber-50 dark:bg-amber-500/5 border border-amber-200/60 dark:border-amber-500/20 rounded-2xl p-5">
            <h3 className="font-display font-bold text-sm text-amber-800 dark:text-amber-400 mb-2">💡 Application Tips</h3>
            <ul className="text-xs text-amber-700/80 dark:text-amber-400/70 space-y-1.5">
              <li>• Be specific about your experience</li>
              <li>• Mention your availability clearly</li>
              <li>• Include a local reference if possible</li>
              <li>• Respond promptly to employer messages</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      <Dialog open={applyOpen} onOpenChange={setApplyOpen}>
        <DialogContent className="max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">Apply for — {job.title}</DialogTitle>
            <p className="text-sm text-muted-foreground">{job.employerName}</p>
          </DialogHeader>
          <form onSubmit={handleApplySubmit} className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <label className="text-sm font-semibold">Your Name</label>
              <input className={inputCls} value={applicantName} onChange={e => setApplicantName(e.target.value)} placeholder="Full name" required />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-semibold">Phone Number</label>
              <input className={inputCls} value={applicantPhone} onChange={e => setApplicantPhone(e.target.value)} placeholder="+91 98765 43210" required />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-semibold">Cover Note <span className="text-muted-foreground font-normal">(why you're a good fit)</span></label>
              <textarea className={textareaCls} value={coverNote} onChange={e => setCoverNote(e.target.value)} placeholder="Briefly describe your experience and why you want this role..." required />
            </div>
            <DialogFooter className="gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setApplyOpen(false)} className="rounded-xl">Cancel</Button>
              <Button type="submit" disabled={applyMutation.isPending} className="rounded-xl btn-glow">
                {applyMutation.isPending ? "Submitting..." : "Submit Application"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
