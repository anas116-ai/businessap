import { useCreateJob } from "@workspace/api-client-react";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Briefcase, ChevronLeft, Plus, X } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { JOB_CATEGORY_LABELS } from "@/lib/categoryLabels";
import { useState } from "react";

const inp = "w-full h-11 px-4 rounded-xl border border-border bg-background text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors";
const sel = "w-full h-11 px-4 rounded-xl border border-border bg-background text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors cursor-pointer";
const ta = "w-full px-4 py-3 rounded-xl border border-border bg-background text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none";

function FormSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-6 space-y-5">
      <h2 className="font-display font-bold text-base border-b border-border pb-3">{title}</h2>
      {children}
    </div>
  );
}

function Field({ label, required, hint, children }: { label: string; required?: boolean; hint?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-semibold flex items-center gap-1">
        {label}{required && <span className="text-red-500">*</span>}
        {hint && <span className="text-muted-foreground font-normal text-xs ml-1">{hint}</span>}
      </label>
      {children}
    </div>
  );
}

export function JobPost() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const createJob = useCreateJob();
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [isUrgent, setIsUrgent] = useState(false);

  const addSkill = () => {
    const s = skillInput.trim();
    if (s && !skills.includes(s)) { setSkills([...skills, s]); setSkillInput(""); }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      title: fd.get("title") as string,
      category: fd.get("category") as string,
      description: fd.get("description") as string,
      timings: fd.get("timings") as string,
      payAmount: Number(fd.get("payAmount")),
      payType: fd.get("payType") as string,
      totalPositions: Number(fd.get("totalPositions")),
      locationAddress: fd.get("locationAddress") as string,
      workType: fd.get("workType") as string,
      skillsRequired: skills,
      isUrgent,
    };
    createJob.mutate({ data }, {
      onSuccess: (job) => { toast({ title: "Job Posted! 🎉", description: "Your job is now live." }); setLocation(`/jobs/${job.id}`); },
      onError: () => toast({ title: "Failed to post", description: "Please try again.", variant: "destructive" }),
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-0 animate-in fade-in duration-500">
      <PageHeader title="Post a Job" subtitle="Find the right talent from your local community." icon={<Briefcase className="h-5 w-5" />} gradient="blue"
        action={<Link href="/jobs"><button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground font-medium"><ChevronLeft className="h-4 w-4" />Back</button></Link>}
      />

      <form onSubmit={handleSubmit} className="space-y-5">
        <FormSection title="Basic Information">
          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Job Title" required><input required name="title" className={inp} placeholder="e.g. Hotel Waiter / Delivery Boy" /></Field>
            <Field label="Category" required>
              <select required name="category" className={sel}>
                {Object.entries(JOB_CATEGORY_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </Field>
          </div>
          <Field label="Job Description" required hint="Describe duties, working environment, benefits">
            <textarea required name="description" className={ta} rows={4} placeholder="Describe the job responsibilities, requirements, and any perks..." />
          </Field>
        </FormSection>

        <FormSection title="Compensation & Type">
          <div className="grid md:grid-cols-3 gap-5">
            <Field label="Pay Amount (₹)" required>
              <input required type="number" name="payAmount" className={inp} placeholder="e.g. 15000" min={1} />
            </Field>
            <Field label="Pay Type" required>
              <select required name="payType" className={sel}>
                <option value="PER_MONTH">Per Month</option>
                <option value="PER_DAY">Per Day</option>
                <option value="PER_HOUR">Per Hour</option>
                <option value="PER_WEEK">Per Week</option>
                <option value="PER_PROJECT">Per Project</option>
                <option value="NEGOTIABLE">Negotiable</option>
              </select>
            </Field>
            <Field label="Work Type" required>
              <select required name="workType" className={sel}>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Freelance">Freelance</option>
                <option value="Internship">Internship</option>
              </select>
            </Field>
          </div>
        </FormSection>

        <FormSection title="Location & Timing">
          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Location Address" required>
              <input required name="locationAddress" className={inp} placeholder="e.g. Main Road, Narasaraopet, Guntur" />
            </Field>
            <Field label="Working Timings" required>
              <input required name="timings" className={inp} placeholder="e.g. 9 AM - 6 PM, Mon-Sat" />
            </Field>
          </div>
          <Field label="Number of Positions" required>
            <input required type="number" name="totalPositions" className={inp} defaultValue={1} min={1} style={{ maxWidth: 120 }} />
          </Field>
        </FormSection>

        <FormSection title="Skills & Tags">
          <Field label="Skills Required" hint="(press Enter or Add)">
            <div className="flex gap-2">
              <input className={inp} value={skillInput} onChange={e => setSkillInput(e.target.value)} placeholder="e.g. Communication, Driving"
                onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); addSkill(); } }} />
              <Button type="button" variant="outline" onClick={addSkill} className="rounded-xl shrink-0"><Plus className="h-4 w-4" /></Button>
            </div>
            {skills.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {skills.map(s => (
                  <span key={s} className="flex items-center gap-1.5 bg-blue-500/10 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-lg">
                    {s}<button type="button" onClick={() => setSkills(skills.filter(x => x !== s))}><X className="h-3 w-3" /></button>
                  </span>
                ))}
              </div>
            )}
          </Field>

          <label className="flex items-center gap-3 p-4 bg-red-500/5 border border-red-500/20 rounded-xl cursor-pointer hover:bg-red-500/10 transition-colors">
            <input type="checkbox" checked={isUrgent} onChange={e => setIsUrgent(e.target.checked)} className="w-4 h-4 rounded accent-red-500" />
            <div>
              <p className="text-sm font-semibold text-red-700">Mark as Urgent</p>
              <p className="text-xs text-muted-foreground">Will be highlighted with an URGENT badge in listings</p>
            </div>
          </label>
        </FormSection>

        <div className="flex justify-end gap-3 pb-6">
          <Link href="/jobs"><Button type="button" variant="outline" className="rounded-xl">Cancel</Button></Link>
          <Button type="submit" size="lg" disabled={createJob.isPending} className="rounded-xl btn-glow px-8">
            {createJob.isPending ? "Posting..." : "Post Job"}
          </Button>
        </div>
      </form>
    </div>
  );
}
