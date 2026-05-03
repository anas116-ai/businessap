import { useGetJob, useApplyToJob } from "@workspace/api-client-react";
import { useParams } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, DollarSign, AlertCircle, Briefcase, Users, Calendar } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export function JobDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: job, isLoading } = useGetJob(id, { query: { enabled: !!id, queryKey: ["/api/jobs", id] } });
  const { currentUser } = useAuth();
  const { toast } = useToast();
  const applyMutation = useApplyToJob();
  const [hasApplied, setHasApplied] = useState(false);

  if (isLoading) {
    return <div className="space-y-4 animate-pulse">
      <div className="h-40 bg-muted rounded-xl" />
      <div className="h-64 bg-muted rounded-xl" />
    </div>;
  }

  if (!job) return <div>Job not found</div>;

  const handleApply = () => {
    if (!currentUser) {
      toast({ title: "Login required", description: "Please log in to apply for jobs", variant: "destructive" });
      return;
    }
    
    applyMutation.mutate({ data: { coverNote: "I am interested in this role." } }, {
      onSuccess: () => {
        setHasApplied(true);
        toast({ title: "Application Submitted", description: "The employer has been notified." });
      },
      onError: () => {
        toast({ title: "Application Failed", description: "Could not submit application.", variant: "destructive" });
      }
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="bg-card border rounded-xl p-6 md:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row justify-between gap-6 mb-6">
          <div>
            <div className="flex gap-2 mb-3">
              {job.isUrgent && (
                <Badge variant="destructive">
                  <AlertCircle className="w-4 h-4 mr-1" />
                  Urgent Requirement
                </Badge>
              )}
              <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">{job.category}</Badge>
            </div>
            <h1 className="text-3xl font-bold font-display mb-2">{job.title}</h1>
            <div className="flex items-center text-lg text-muted-foreground font-medium">
              <Store className="w-5 h-5 mr-2 text-primary" />
              {job.employerName}
            </div>
          </div>
          <div className="bg-muted/50 p-4 rounded-xl flex flex-col items-start md:items-end justify-center min-w-[200px]">
            <div className="text-sm text-muted-foreground mb-1">Compensation</div>
            <div className="text-2xl font-bold text-primary flex items-center">
              <DollarSign className="w-6 h-6 mr-1" />
              {job.payAmount} <span className="text-sm text-muted-foreground font-normal ml-1">/ {job.payType}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-y mb-6">
          <div className="flex flex-col gap-1">
            <span className="text-muted-foreground text-sm flex items-center"><MapPin className="w-4 h-4 mr-1"/> Location</span>
            <span className="font-medium">{job.locationAddress}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-muted-foreground text-sm flex items-center"><Briefcase className="w-4 h-4 mr-1"/> Work Type</span>
            <span className="font-medium">{job.workType}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-muted-foreground text-sm flex items-center"><Clock className="w-4 h-4 mr-1"/> Timings</span>
            <span className="font-medium">{job.timings}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-muted-foreground text-sm flex items-center"><Users className="w-4 h-4 mr-1"/> Openings</span>
            <span className="font-medium">{job.totalPositions - job.filledPositions} available</span>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold font-display mb-3">Job Description</h3>
            <div className="text-muted-foreground whitespace-pre-wrap leading-relaxed">
              {job.description}
            </div>
          </div>

          {job.skillsRequired && job.skillsRequired.length > 0 && (
            <div>
              <h3 className="text-xl font-bold font-display mb-3">Skills Required</h3>
              <div className="flex flex-wrap gap-2">
                {job.skillsRequired.map((skill, i) => (
                  <Badge key={i} variant="outline" className="bg-background">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 pt-6 border-t flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground flex items-center">
            <Calendar className="w-4 h-4 mr-2" />
            Posted on {new Date(job.postedAt).toLocaleDateString()}
          </div>
          <Button 
            size="lg" 
            className="w-full md:w-auto px-8" 
            onClick={handleApply}
            disabled={hasApplied || applyMutation.isPending}
          >
            {applyMutation.isPending ? "Applying..." : hasApplied ? "Applied Successfully" : "Apply Now"}
          </Button>
        </div>
      </div>
    </div>
  );
}

function Store(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round" {...props}><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/></svg>;
}
