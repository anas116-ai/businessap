import { useListJobs } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Briefcase, MapPin, Clock, IndianRupee, AlertCircle, MessageCircle, Plus, SlidersHorizontal, X, MapPinned, LocateFixed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookmarkButton } from "@/components/BookmarkButton";
import { PageHeader } from "@/components/PageHeader";
import { JOB_CATEGORY_LABELS, PAY_TYPE_LABELS, label } from "@/lib/categoryLabels";
import { cn } from "@/lib/utils";
import { useState, useMemo } from "react";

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

const DEFAULT_DISTRICT_PINS = [
  { name: "Guntur", jobs: 18, x: 54, y: 42, tone: "from-orange-500 to-red-500" },
  { name: "Narasaraopet", jobs: 11, x: 26, y: 54, tone: "from-blue-500 to-indigo-500" },
  { name: "Mangalagiri", jobs: 8, x: 42, y: 63, tone: "from-emerald-500 to-teal-500" },
  { name: "Tenali", jobs: 7, x: 67, y: 68, tone: "from-violet-500 to-purple-500" },
  { name: "Sattenapalle", jobs: 6, x: 18, y: 28, tone: "from-amber-500 to-orange-500" },
  { name: "Ponnur", jobs: 5, x: 72, y: 22, tone: "from-pink-500 to-rose-500" },
];

function Chip({ label: lbl, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick}
      className={cn("h-8 px-3.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0",
        active ? "bg-primary text-white shadow-sm" : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
      )}>
      {lbl}
    </button>
  );
}

function JobMap({ totalJobs }: { totalJobs: number }) {
  return (
    <div className="bg-card border border-border/80 rounded-3xl p-5 shadow-sm overflow-hidden relative">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="font-display font-bold text-lg">Jobs by Location</h2>
          <p className="text-sm text-muted-foreground">Visual job hotspots across Guntur district</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground bg-muted/50 rounded-full px-3 py-1.5">
          <LocateFixed className="h-3.5 w-3.5 text-primary" />
          {totalJobs.toLocaleString("en-IN")} live jobs
        </div>
      </div>

      <div className="relative rounded-3xl bg-gradient-to-br from-sky-500 via-blue-500 to-indigo-600 min-h-[340px] overflow-hidden bg-nodes">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 30% 30%, rgba(255,255,255,.25) 0, transparent 40%), radial-gradient(circle at 70% 70%, rgba(255,255,255,.18) 0, transparent 45%)" }} />
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M10 70 C 20 55, 30 55, 40 40 S 60 20, 70 30 S 85 55, 90 40" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="1.8 2.2" />
          <path d="M12 35 C 22 25, 35 20, 45 28 S 58 48, 72 42 S 84 28, 92 20" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="1.8 2.2" />
        </svg>

        {DEFAULT_DISTRICT_PINS.map((pin) => (
          <div
            key={pin.name}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
          >
            <div className="relative group">
              <div className={cn("absolute inset-0 rounded-full blur-xl opacity-50 scale-150 bg-gradient-to-br", pin.tone)} />
              <div className="relative w-14 h-14 rounded-full bg-white/16 border border-white/25 backdrop-blur-md shadow-lg flex flex-col items-center justify-center text-white">
                <MapPin className="h-4 w-4" />
                <span className="text-[10px] font-bold leading-none mt-0.5">{pin.jobs}</span>
              </div>
              <div className="mt-2 text-center text-white">
                <div className="text-xs font-semibold bg-black/15 backdrop-blur-md border border-white/15 rounded-full px-2 py-1 inline-block">{pin.name}</div>
              </div>
            </div>
          </div>
        ))}

        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
          {["Recruiting now", "Near you", "Walk-in", "Urgent"].map((item) => (
            <span key={item} className="text-[11px] font-semibold px-3 py-1.5 rounded-full bg-white/12 border border-white/15 text-white backdrop-blur-sm">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Jobs() {
  const { data, isLoading } = useListJobs();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activePayType, setActivePayType] = useState<string | null>(null);
  const [activeWorkType, setActiveWorkType] = useState<string | null>(null);
  const [urgentOnly, setUrgentOnly] = useState(false);

  const jobs = useMemo(() => {
    let filtered = data?.jobs ?? [];
    if (activeCategory) filtered = filtered.filter(j => j.category === activeCategory);
    if (activePayType) filtered = filtered.filter(j => j.payType === activePayType);
    if (activeWorkType) filtered = filtered.filter(j => j.workType === activeWorkType);
    if (urgentOnly) filtered = filtered.filter(j => j.isUrgent);
    return filtered;
  }, [data?.jobs, activeCategory, activePayType, activeWorkType, urgentOnly]);

  const hasActiveFilter = !!(activeCategory || activePayType || activeWorkType || urgentOnly);

  const topCategories = useMemo(() => {
    if (!data?.jobs) return [];
    const counts = data.jobs.reduce<Record<string, number>>((acc, j) => { acc[j.category ?? ""] = (acc[j.category ?? ""] || 0) + 1; return acc; }, {});
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k]) => k);
  }, [data?.jobs]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader
        title="Jobs Marketplace"
        subtitle="Find local work or post an opportunity — connect with your community."
        icon={<Briefcase className="h-5 w-5" />}
        gradient="blue"
        action={
          <Link href="/jobs/post">
            <Button className="bg-primary text-white hover:bg-primary/90 shadow-sm btn-glow rounded-xl gap-2">
              <Plus className="h-4 w-4" />Post a Job
            </Button>
          </Link>
        }
      />

      <JobMap totalJobs={data?.jobs.length ?? 0} />

      <div className="flex flex-col gap-3 mb-6 -mt-1">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <SlidersHorizontal className="h-3.5 w-3.5 text-muted-foreground shrink-0 ml-0.5" />
          <Chip label="All Categories" active={!activeCategory} onClick={() => setActiveCategory(null)} />
          {topCategories.map(cat => (
            <Chip key={cat} label={label(JOB_CATEGORY_LABELS, cat)} active={activeCategory === cat} onClick={() => setActiveCategory(prev => prev === cat ? null : cat)} />
          ))}
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {[
            { label: "Full-time", v: "Full-time" },
            { label: "Part-time", v: "Part-time" },
            { label: "Contract", v: "Contract" },
            { label: "Freelance", v: "Freelance" },
          ].map(opt => (
            <Chip key={opt.v} label={opt.label} active={activeWorkType === opt.v} onClick={() => setActiveWorkType(prev => prev === opt.v ? null : opt.v)} />
          ))}
          <div className="w-px h-5 bg-border shrink-0 mx-1" />
          {[
            { label: "Monthly", v: "PER_MONTH" },
            { label: "Daily", v: "PER_DAY" },
            { label: "Per Hour", v: "PER_HOUR" },
          ].map(opt => (
            <Chip key={opt.v} label={opt.label} active={activePayType === opt.v} onClick={() => setActivePayType(prev => prev === opt.v ? null : opt.v)} />
          ))}
          <div className="w-px h-5 bg-border shrink-0 mx-1" />
          <button onClick={() => setUrgentOnly(p => !p)}
            className={cn("h-8 px-3.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0 flex items-center gap-1.5",
              urgentOnly ? "bg-red-500 text-white" : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
            )}>
            <AlertCircle className="h-3 w-3" />Urgent Only
          </button>
          {hasActiveFilter && (
            <button onClick={() => { setActiveCategory(null); setActivePayType(null); setActiveWorkType(null); setUrgentOnly(false); }}
              className="flex items-center gap-1 h-8 px-3 rounded-full text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors shrink-0 ml-1">
              <X className="h-3 w-3" />Clear
            </button>
          )}
        </div>

        {hasActiveFilter && (
          <p className="text-xs text-muted-foreground">Showing <span className="font-semibold text-foreground">{jobs.length}</span> of {data?.jobs.length} jobs</p>
        )}
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1,2,3,4,5,6].map((i) => <div key={i} className="h-52 bg-muted rounded-2xl animate-pulse" />)}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <div key={job.id} className="group relative bg-card border border-border rounded-2xl p-5 card-hover flex flex-col h-full overflow-hidden">
              {job.isUrgent && <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-red-500 to-orange-400 rounded-t-2xl" />}
              <div className="flex justify-between items-start mb-3">
                <div className="flex gap-2 flex-wrap">
                  {job.isUrgent && (
                    <span className="inline-flex items-center gap-1 bg-red-500/10 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded-lg">
                      <AlertCircle className="w-2.5 h-2.5" />URGENT
                    </span>
                  )}
                  <span className={cn("inline-flex items-center text-[11px] font-semibold px-2 py-0.5 rounded-lg", CATEGORY_COLOR[job.category ?? ""] ?? "bg-primary/10 text-primary")}>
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
                  <a href={`https://wa.me/?text=${encodeURIComponent(`Hi, I saw your job "${job.title}" on LocalConnect`)}`} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}
                    className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-500/10 hover:bg-emerald-500/20 px-2.5 py-1 rounded-lg transition-colors">
                    <MessageCircle className="w-3 h-3" />WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!isLoading && jobs.length === 0 && (
        <div className="text-center py-20 text-muted-foreground">
          <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
            <Briefcase className="h-8 w-8 text-blue-500/50" />
          </div>
          <p className="text-lg font-display font-semibold">{hasActiveFilter ? "No jobs match these filters" : "No jobs found"}</p>
          <p className="text-sm mt-1">{hasActiveFilter ? "Try adjusting your filters" : "Be the first to post a job in your area"}</p>
          {hasActiveFilter && (
            <button onClick={() => { setActiveCategory(null); setActivePayType(null); setActiveWorkType(null); setUrgentOnly(false); }} className="mt-4 text-primary text-sm font-semibold hover:underline">
              Clear all filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
