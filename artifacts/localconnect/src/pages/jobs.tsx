import { useListJobs } from "@workspace/api-client-react";
import { Link } from "wouter";
import {
  Briefcase, MapPin, Clock, IndianRupee, AlertCircle, MessageCircle,
  Plus, SlidersHorizontal, X, LocateFixed, ChevronDown, ChevronUp,
  Utensils, HeartPulse, HardHat, Sparkles, Truck, ShoppingBag,
  Shield, Car, GraduationCap, Monitor, Leaf, Landmark, Scissors,
  Wrench, Camera, Users, BookOpen, Baby, Hammer, Zap, Phone,
  DollarSign, Building, Globe, Heart, User, Store, Home, Shirt,
  BadgeIndianRupee, Factory, Bike, School, ChefHat, BadgeCheck
} from "lucide-react";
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
  BEAUTY_AND_PARLOUR: "bg-pink-500/10 text-pink-700",
  MECHANIC: "bg-zinc-500/10 text-zinc-700",
};

const CAT_ICON: Record<string, { icon: React.ComponentType<{ className?: string }>; emoji: string }> = {
  CATERING_AND_EVENTS: { icon: ChefHat, emoji: "🍽️" },
  HOTEL_AND_RESTAURANT: { icon: Utensils, emoji: "🍜" },
  COOKING_AND_TIFFIN: { icon: Utensils, emoji: "🥘" },
  BAKERY_AND_SWEETS: { icon: Utensils, emoji: "🧁" },
  MEDICAL_AND_PHARMACY: { icon: HeartPulse, emoji: "🩺" },
  HOSPITAL_STAFF: { icon: HeartPulse, emoji: "🏥" },
  LABORATORY_TECHNICIAN: { icon: HeartPulse, emoji: "🧪" },
  VETERINARY: { icon: Heart, emoji: "🐾" },
  HEALTHCARE_ASSISTANT: { icon: HeartPulse, emoji: "💊" },
  CONSTRUCTION_AND_LABOUR: { icon: HardHat, emoji: "🏗️" },
  MASONRY_AND_TILING: { icon: HardHat, emoji: "🧱" },
  CARPENTRY: { icon: Hammer, emoji: "🪚" },
  PAINTING_WORK: { icon: Sparkles, emoji: "🎨" },
  PLUMBING_WORK: { icon: Wrench, emoji: "🔧" },
  ELECTRICIAN_AND_PLUMBER: { icon: Zap, emoji: "⚡" },
  AC_AND_REFRIGERATION: { icon: Zap, emoji: "❄️" },
  SOLAR_AND_ELECTRICAL: { icon: Zap, emoji: "☀️" },
  WELDING_AND_FABRICATION: { icon: Hammer, emoji: "🔥" },
  CLEANING_AND_HOUSEKEEPING: { icon: Sparkles, emoji: "🧹" },
  COOK_DOMESTIC: { icon: Utensils, emoji: "👩‍🍳" },
  BABY_CARE: { icon: Baby, emoji: "👶" },
  ELDERLY_CARE: { icon: Heart, emoji: "🤝" },
  DELIVERY_AND_LOGISTICS: { icon: Truck, emoji: "📦" },
  DRIVING: { icon: Car, emoji: "🚗" },
  AUTO_DRIVER: { icon: Car, emoji: "🛺" },
  TRUCK_AND_HGV: { icon: Truck, emoji: "🚚" },
  COURIER_AND_POST: { icon: Truck, emoji: "📮" },
  RETAIL_AND_SALES: { icon: ShoppingBag, emoji: "🛍️" },
  MARKETING_AND_FIELD: { icon: ShoppingBag, emoji: "📣" },
  SHOWROOM_STAFF: { icon: Store, emoji: "🏪" },
  TEXTILE_AND_CLOTH: { icon: Shirt, emoji: "👕" },
  SECURITY_AND_GUARD: { icon: Shield, emoji: "🛡️" },
  WATCHMAN_AND_GATEKEEPER: { icon: Shield, emoji: "🚪" },
  DATA_ENTRY_AND_COMPUTER: { icon: Monitor, emoji: "⌨️" },
  MOBILE_REPAIR: { icon: Phone, emoji: "📱" },
  COMPUTER_HARDWARE: { icon: Monitor, emoji: "🖥️" },
  SOFTWARE_AND_IT: { icon: Monitor, emoji: "💻" },
  DIGITAL_MARKETING: { icon: Globe, emoji: "🌐" },
  CONTENT_CREATION: { icon: Camera, emoji: "🎥" },
  TEACHING_AND_TUTORING: { icon: GraduationCap, emoji: "📚" },
  SCHOOL_STAFF: { icon: BookOpen, emoji: "🏫" },
  SPOKEN_ENGLISH: { icon: BookOpen, emoji: "🗣️" },
  MUSIC_AND_DANCE: { icon: Sparkles, emoji: "🎶" },
  BEAUTY_AND_PARLOUR: { icon: Scissors, emoji: "💇" },
  BARBER_AND_SALOON: { icon: Scissors, emoji: "✂️" },
  YOGA_AND_FITNESS: { icon: Heart, emoji: "🧘" },
  SPA_AND_WELLNESS: { icon: Heart, emoji: "✨" },
  MECHANIC: { icon: Wrench, emoji: "🛠️" },
  TWO_WHEELER_MECHANIC: { icon: Bike, emoji: "🛵" },
  TRACTOR_AND_FARM_EQUIPMENT: { icon: Factory, emoji: "🚜" },
  TAILORING: { icon: Scissors, emoji: "🧵" },
  WEAVING_AND_HANDICRAFTS: { icon: Sparkles, emoji: "🧶" },
  GOLDSMITH_AND_JEWELLERY: { icon: Sparkles, emoji: "💍" },
  PRINTING_AND_PRESS: { icon: Monitor, emoji: "🖨️" },
  PHOTOGRAPHY: { icon: Camera, emoji: "📸" },
  WEDDING_SERVICES: { icon: Sparkles, emoji: "💍" },
  AGRICULTURE_WORK: { icon: Leaf, emoji: "🌾" },
  FISHING: { icon: Leaf, emoji: "🎣" },
  POULTRY_AND_DAIRY: { icon: Leaf, emoji: "🐄" },
  HORTICULTURE: { icon: Leaf, emoji: "🌿" },
  BANKING_AND_FINANCE: { icon: DollarSign, emoji: "💰" },
  INSURANCE_AGENT: { icon: DollarSign, emoji: "🧾" },
  ACCOUNTING_AND_AUDIT: { icon: DollarSign, emoji: "📊" },
  GOVERNMENT_JOBS: { icon: Building, emoji: "🏛️" },
  POLICE_AND_MILITARY: { icon: Shield, emoji: "👮" },
  OFFICE_ADMIN: { icon: Briefcase, emoji: "🗂️" },
  PART_TIME_STUDENT_JOBS: { icon: User, emoji: "🎓" },
  INTERNSHIP: { icon: User, emoji: "🧑‍💼" },
  WORK_FROM_HOME: { icon: Monitor, emoji: "🏠" },
  FRANCHISE_AND_BUSINESS: { icon: Building, emoji: "🏢" },
  NGO_AND_SOCIAL: { icon: Users, emoji: "🤝" },
  OTHER: { icon: BadgeCheck, emoji: "✨" },
};

const CAT_BG: string[] = [
  "from-orange-500 to-amber-500",
  "from-blue-500 to-indigo-500",
  "from-emerald-500 to-teal-500",
  "from-violet-500 to-purple-500",
  "from-pink-500 to-rose-500",
  "from-cyan-500 to-blue-500",
  "from-amber-500 to-yellow-500",
  "from-red-500 to-orange-500",
  "from-lime-500 to-green-500",
  "from-indigo-500 to-blue-600",
  "from-teal-500 to-cyan-500",
  "from-fuchsia-500 to-pink-500",
];

const DISTRICTS = [
  { name: "Guntur", keywords: ["guntur"], x: 54, y: 42 },
  { name: "Narasaraopet", keywords: ["narasaraopet", "narsaraopet"], x: 26, y: 54 },
  { name: "Mangalagiri", keywords: ["mangalagiri"], x: 42, y: 63 },
  { name: "Tenali", keywords: ["tenali"], x: 67, y: 68 },
  { name: "Sattenapalle", keywords: ["sattenapalle"], x: 18, y: 28 },
  { name: "Ponnur", keywords: ["ponnur"], x: 72, y: 22 },
];

function detectDistrict(address: string): string | null {
  const lower = address?.toLowerCase() ?? "";
  for (const d of DISTRICTS) {
    if (d.keywords.some(k => lower.includes(k))) return d.name;
  }
  return null;
}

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

interface JobMapProps {
  jobs: { locationAddress?: string | null }[];
  activeDistrict: string | null;
  onDistrictClick: (name: string) => void;
}

function JobMap({ jobs, activeDistrict, onDistrictClick }: JobMapProps) {
  const districtCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const job of jobs) {
      const d = detectDistrict(job.locationAddress ?? "");
      if (d) counts[d] = (counts[d] || 0) + 1;
    }
    return counts;
  }, [jobs]);

  const total = jobs.length;

  return (
    <div className="bg-card border border-border/80 rounded-3xl overflow-hidden shadow-sm">
      <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-border/60">
        <div>
          <h2 className="font-display font-bold text-lg">Jobs by Location</h2>
          <p className="text-sm text-muted-foreground">Click a district pin to filter jobs</p>
        </div>
        <div className="flex items-center gap-2">
          {activeDistrict && (
            <button onClick={() => onDistrictClick(activeDistrict)}
              className="flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground bg-muted/60 rounded-full px-3 py-1.5 transition-colors">
              <X className="h-3 w-3" />{activeDistrict}
            </button>
          )}
          <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground bg-muted/50 rounded-full px-3 py-1.5">
            <LocateFixed className="h-3.5 w-3.5 text-primary" />
            {total} live jobs
          </div>
        </div>
      </div>

      <div className="relative bg-gradient-to-br from-sky-500 via-blue-500 to-indigo-600 min-h-[320px]">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-15" style={{
          backgroundImage: `radial-gradient(circle at 30% 30%, rgba(255,255,255,.25) 0, transparent 40%), radial-gradient(circle at 70% 70%, rgba(255,255,255,.18) 0, transparent 45%)`,
        }} />
        <svg className="absolute inset-0 w-full h-full opacity-15" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M10 70 C 20 55, 30 55, 40 40 S 60 20, 70 30 S 85 55, 90 40" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="1.8 2.2" />
          <path d="M12 35 C 22 25, 35 20, 45 28 S 58 48, 72 42 S 84 28, 92 20" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="1.8 2.2" />
          {DISTRICTS.map((d, i) => DISTRICTS.slice(i + 1).map((d2) => (
            <line key={`${d.name}-${d2.name}`} x1={`${d.x}%`} y1={`${d.y}%`} x2={`${d2.x}%`} y2={`${d2.y}%`} stroke="white" strokeWidth="0.3" opacity="0.4" />
          )))}
        </svg>

        {/* District pins */}
        {DISTRICTS.map((pin, idx) => {
          const count = districtCounts[pin.name] ?? 0;
          const isActive = activeDistrict === pin.name;
          const hasJobs = count > 0;
          return (
            <div key={pin.name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${pin.x}%`, top: `${pin.y}%` }}>
              <button onClick={() => hasJobs && onDistrictClick(pin.name)} className={cn("relative group focus:outline-none", !hasJobs && "cursor-default")}>
                {/* Glow ring */}
                {isActive && <div className="absolute inset-0 rounded-full animate-ping bg-white/30 scale-150" />}
                <div className={cn(
                  "relative w-14 h-14 rounded-full border-2 flex flex-col items-center justify-center text-white shadow-lg transition-all duration-200",
                  isActive
                    ? "bg-white/30 border-white scale-110 shadow-xl"
                    : hasJobs
                      ? "bg-white/16 border-white/30 backdrop-blur-md hover:bg-white/28 hover:scale-105"
                      : "bg-white/8 border-white/15 backdrop-blur-sm opacity-60"
                )}>
                  <MapPin className="h-4 w-4" />
                  <span className="text-[11px] font-bold leading-none mt-0.5">{count || "—"}</span>
                </div>
                <div className={cn(
                  "mt-1.5 text-center",
                  isActive ? "opacity-100" : "opacity-80 group-hover:opacity-100 transition-opacity"
                )}>
                  <div className={cn(
                    "text-[11px] font-semibold rounded-full px-2 py-0.5 inline-block border backdrop-blur-sm",
                    isActive ? "bg-white text-blue-700 border-white" : "bg-black/15 text-white border-white/15"
                  )}>{pin.name}</div>
                </div>
              </button>
            </div>
          );
        })}

        {/* Legend pills */}
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
          {["Click pin to filter", "Recruiting now", "Walk-in available"].map((item) => (
            <span key={item} className="text-[11px] font-semibold px-3 py-1.5 rounded-full bg-black/15 border border-white/15 text-white backdrop-blur-sm">{item}</span>
          ))}
        </div>
      </div>

      {/* District breakdown row */}
      <div className="px-4 py-3 flex gap-2 overflow-x-auto scrollbar-none border-t border-border/60 bg-muted/20">
        {DISTRICTS.map((d) => {
          const count = districtCounts[d.name] ?? 0;
          return (
            <button key={d.name} onClick={() => count > 0 && onDistrictClick(d.name)}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-xl text-sm shrink-0 transition-all",
                activeDistrict === d.name
                  ? "bg-primary text-white"
                  : count > 0
                    ? "bg-muted hover:bg-muted/80 text-foreground"
                    : "bg-muted/40 text-muted-foreground cursor-default"
              )}>
              <span className="font-semibold">{d.name}</span>
              <span className={cn("text-xs font-bold px-1.5 py-0.5 rounded-md", activeDistrict === d.name ? "bg-white/20" : "bg-background")}>
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function JobCategoriesGrid({
  jobs,
  activeCategory,
  onCategoryClick,
}: {
  jobs: { category?: string | null }[];
  activeCategory: string | null;
  onCategoryClick: (cat: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const categoryCounts = useMemo(() => {
    return jobs.reduce<Record<string, number>>((acc, j) => {
      if (j.category) acc[j.category] = (acc[j.category] || 0) + 1;
      return acc;
    }, {});
  }, [jobs]);

  const allCategories = Object.keys(JOB_CATEGORY_LABELS);
  const withJobs = allCategories.filter(c => (categoryCounts[c] ?? 0) > 0).sort((a, b) => (categoryCounts[b] ?? 0) - (categoryCounts[a] ?? 0));
  const withoutJobs = allCategories.filter(c => !(categoryCounts[c] ?? 0));
  const sorted = [...withJobs, ...withoutJobs];
  const visible = expanded ? sorted : sorted.slice(0, 20);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-card p-5 shadow-xl shadow-primary/5">
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-fuchsia-500/5" />
      <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl" />
      <div className="relative flex items-center justify-between mb-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] font-semibold text-primary mb-2">
            <Sparkles className="h-3.5 w-3.5" />
            72 neon job categories
          </div>
          <h2 className="font-display font-bold text-xl md:text-2xl">Browse All Job Types</h2>
          <p className="text-sm text-muted-foreground">{allCategories.length} categories · {jobs.length} live jobs in Guntur area</p>
        </div>
        {activeCategory && (
          <button onClick={() => onCategoryClick(activeCategory)}
            className="flex items-center gap-1 text-xs font-semibold text-foreground bg-background/80 border border-border rounded-full px-3 py-1.5 transition-colors hover:border-primary/30 hover:text-primary">
            <X className="h-3 w-3" />Clear
          </button>
        )}
      </div>

      <div className="relative grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3">
        {visible.map((cat, idx) => {
          const meta = CAT_ICON[cat] ?? { icon: Briefcase, emoji: "🔹" };
          const Icon = meta.icon;
          const count = categoryCounts[cat] ?? 0;
          const isActive = activeCategory === cat;
          const gradient = CAT_BG[idx % CAT_BG.length];
          return (
            <button key={cat} onClick={() => onCategoryClick(cat)}
              className={cn(
                "group relative flex flex-col items-center gap-2.5 p-3 rounded-2xl text-center transition-all duration-200 border min-h-[132px] overflow-hidden",
                isActive
                  ? "border-primary/40 bg-primary/10 shadow-lg shadow-primary/15 scale-[1.03]"
                  : count > 0
                    ? "border-border/60 bg-gradient-to-br from-background to-muted/20 hover:scale-[1.02] hover:border-primary/30 hover:shadow-md hover:shadow-primary/10"
                    : "border-border/30 bg-muted/20 opacity-70 cursor-default"
              )}>
              <div className={cn("absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-gradient-to-br", gradient)} />
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.45),_transparent_35%)]" />
              <div className={cn(
                "relative w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-lg border border-white/20 shadow-lg",
                isActive ? `bg-gradient-to-br ${gradient}` : count > 0 ? `bg-gradient-to-br ${gradient} opacity-90` : "bg-muted"
              )}>
                <span className="leading-none text-base">{meta.emoji}</span>
                <Icon className="absolute h-4 w-4 text-white/95 drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]" />
              </div>
              <span className={cn("relative text-[10px] font-semibold leading-tight line-clamp-2", isActive ? "text-primary" : count > 0 ? "text-foreground" : "text-muted-foreground")}>
                {label(JOB_CATEGORY_LABELS, cat).replace(" & ", " &\n")}
              </span>
              {count > 0 && (
                <span className={cn("relative text-[10px] font-bold px-1.5 py-0.5 rounded-md", isActive ? "bg-primary text-white" : "bg-primary/10 text-primary")}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <button onClick={() => setExpanded(p => !p)}
        className="relative mt-4 w-full flex items-center justify-center gap-2 py-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors">
        {expanded ? <><ChevronUp className="h-4 w-4" />Show less</> : <><ChevronDown className="h-4 w-4" />Show all {allCategories.length} categories</>}
      </button>
    </div>
  );
}

export function Jobs() {
  const { data, isLoading } = useListJobs();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activePayType, setActivePayType] = useState<string | null>(null);
  const [activeWorkType, setActiveWorkType] = useState<string | null>(null);
  const [urgentOnly, setUrgentOnly] = useState(false);
  const [activeDistrict, setActiveDistrict] = useState<string | null>(null);

  const allJobs = useMemo(() => data?.jobs ?? [], [data?.jobs]);

  const jobs = useMemo(() => {
    let filtered = allJobs;
    if (activeCategory) filtered = filtered.filter(j => j.category === activeCategory);
    if (activePayType) filtered = filtered.filter(j => j.payType === activePayType);
    if (activeWorkType) filtered = filtered.filter(j => j.workType === activeWorkType);
    if (urgentOnly) filtered = filtered.filter(j => j.isUrgent);
    if (activeDistrict) filtered = filtered.filter(j => detectDistrict(j.locationAddress ?? "") === activeDistrict);
    return filtered;
  }, [allJobs, activeCategory, activePayType, activeWorkType, urgentOnly, activeDistrict]);

  const hasActiveFilter = !!(activeCategory || activePayType || activeWorkType || urgentOnly || activeDistrict);

  const clearAll = () => {
    setActiveCategory(null);
    setActivePayType(null);
    setActiveWorkType(null);
    setUrgentOnly(false);
    setActiveDistrict(null);
  };

  const handleDistrictClick = (name: string) => {
    setActiveDistrict(prev => prev === name ? null : name);
  };

  const handleCategoryClick = (cat: string) => {
    setActiveCategory(prev => prev === cat ? null : cat);
  };

  const topCategories = useMemo(() => {
    if (!allJobs.length) return [];
    const counts = allJobs.reduce<Record<string, number>>((acc, j) => { acc[j.category ?? ""] = (acc[j.category ?? ""] || 0) + 1; return acc; }, {});
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k]) => k);
  }, [allJobs]);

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

      {/* Interactive map */}
      {!isLoading && (
        <JobMap
          jobs={allJobs}
          activeDistrict={activeDistrict}
          onDistrictClick={handleDistrictClick}
        />
      )}

      {/* Category grid */}
      {!isLoading && (
        <JobCategoriesGrid
          jobs={allJobs}
          activeCategory={activeCategory}
          onCategoryClick={handleCategoryClick}
        />
      )}

      {/* Filter chips */}
      <div className="flex flex-col gap-3">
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
            <button onClick={clearAll}
              className="flex items-center gap-1 h-8 px-3 rounded-full text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors shrink-0 ml-1">
              <X className="h-3 w-3" />Clear all
            </button>
          )}
        </div>

        {hasActiveFilter && (
          <div className="flex items-center gap-2 flex-wrap">
            <p className="text-xs text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{jobs.length}</span> of {allJobs.length} jobs
            </p>
            {activeDistrict && (
              <span className="flex items-center gap-1 text-xs font-semibold bg-blue-500/10 text-blue-700 rounded-full px-2.5 py-1">
                <MapPin className="h-3 w-3" />{activeDistrict}
              </span>
            )}
            {activeCategory && (
              <span className="flex items-center gap-1 text-xs font-semibold bg-primary/10 text-primary rounded-full px-2.5 py-1">
                {label(JOB_CATEGORY_LABELS, activeCategory)}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Jobs grid */}
      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1,2,3,4,5,6].map((i) => <div key={i} className="h-52 bg-muted rounded-2xl animate-pulse" />)}
        </div>
      ) : jobs.length > 0 ? (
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
      ) : (
        <div className="text-center py-20 text-muted-foreground">
          <div className="w-16 h-16 rounded-2xl bg-blue-500/10 flex items-center justify-center mx-auto mb-4">
            <Briefcase className="h-8 w-8 text-blue-500/50" />
          </div>
          <p className="text-lg font-display font-semibold">{hasActiveFilter ? "No jobs match these filters" : "No jobs found"}</p>
          <p className="text-sm mt-1">{hasActiveFilter ? "Try adjusting your filters" : "Be the first to post a job in your area"}</p>
          {hasActiveFilter && (
            <button onClick={clearAll} className="mt-4 text-primary text-sm font-semibold hover:underline">
              Clear all filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}
