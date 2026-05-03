import { useListServices } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Wrench, Star, IndianRupee, MessageCircle, Phone, MapPin, Plus, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookmarkButton } from "@/components/BookmarkButton";
import { PageHeader } from "@/components/PageHeader";
import { SERVICE_CATEGORY_LABELS, label } from "@/lib/categoryLabels";
import { cn } from "@/lib/utils";
import { useState, useMemo } from "react";

const LOCATION_LABEL: Record<string, string> = {
  AT_HOME: "Home Visit", AT_SHOP: "At Shop", BOTH: "Home & Shop", ONLINE: "Online",
};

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

export function Services() {
  const { data, isLoading } = useListServices();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeLocType, setActiveLocType] = useState<string | null>(null);
  const [minRating, setMinRating] = useState<number | null>(null);

  const services = useMemo(() => {
    let filtered = data?.services ?? [];
    if (activeCategory) filtered = filtered.filter(s => s.category === activeCategory);
    if (activeLocType) filtered = filtered.filter(s => s.locationType === activeLocType || s.locationType === "BOTH");
    if (minRating) filtered = filtered.filter(s => (s.rating ?? 0) >= minRating);
    return filtered;
  }, [data?.services, activeCategory, activeLocType, minRating]);

  const hasActiveFilter = !!(activeCategory || activeLocType || minRating);

  const topCategories = useMemo(() => {
    if (!data?.services) return [];
    const counts = data.services.reduce<Record<string, number>>((acc, s) => { acc[s.category ?? ""] = (acc[s.category ?? ""] || 0) + 1; return acc; }, {});
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k]) => k);
  }, [data?.services]);

  return (
    <div className="space-y-0 animate-in fade-in duration-500">
      <PageHeader
        title="Local Services"
        subtitle="Find trusted professionals for plumbing, electrical, tutoring, beauty and more."
        icon={<Wrench className="h-5 w-5" />}
        gradient="purple"
        action={
          <Link href="/services/list">
            <Button className="bg-primary text-white hover:bg-primary/90 rounded-xl gap-2">
              <Plus className="h-4 w-4" />List Your Service
            </Button>
          </Link>
        }
      />

      {/* Filter bar */}
      <div className="flex flex-col gap-3 mb-6 -mt-2">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <SlidersHorizontal className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
          <Chip label="All Services" active={!activeCategory} onClick={() => setActiveCategory(null)} />
          {topCategories.map(cat => (
            <Chip key={cat} label={label(SERVICE_CATEGORY_LABELS, cat)} active={activeCategory === cat} onClick={() => setActiveCategory(prev => prev === cat ? null : cat)} />
          ))}
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-xs text-muted-foreground shrink-0 ml-0.5">Location:</span>
          {[{ v: "AT_HOME", label: "Home Visit" }, { v: "AT_SHOP", label: "At Shop" }, { v: "ONLINE", label: "Online" }].map(opt => (
            <Chip key={opt.v} label={opt.label} active={activeLocType === opt.v} onClick={() => setActiveLocType(prev => prev === opt.v ? null : opt.v)} />
          ))}
          <div className="w-px h-5 bg-border shrink-0 mx-1" />
          <span className="text-xs text-muted-foreground shrink-0">Rating:</span>
          {[{ label: "4+★", v: 4 }, { label: "3+★", v: 3 }].map(opt => (
            <button key={opt.v} onClick={() => setMinRating(prev => prev === opt.v ? null : opt.v)}
              className={cn("h-8 px-3.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all flex items-center gap-1",
                minRating === opt.v ? "bg-amber-500 text-white" : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
              )}>
              <Star className="h-3 w-3" />{opt.label}
            </button>
          ))}
          {hasActiveFilter && (
            <button onClick={() => { setActiveCategory(null); setActiveLocType(null); setMinRating(null); }}
              className="flex items-center gap-1 h-8 px-3 rounded-full text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors shrink-0 ml-1">
              <X className="h-3 w-3" />Clear
            </button>
          )}
        </div>
        {hasActiveFilter && (
          <p className="text-xs text-muted-foreground">Showing <span className="font-semibold text-foreground">{services.length}</span> of {data?.services.length} services</p>
        )}
      </div>

      {isLoading ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {[1,2,3,4,5,6].map((i) => <div key={i} className="h-56 bg-muted rounded-2xl animate-pulse" />)}
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.id} className="group bg-card border border-border rounded-2xl p-5 card-hover flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-violet-500/10 flex items-center justify-center shrink-0 overflow-hidden">
                    {service.providerImage
                      ? <img src={service.providerImage} alt={service.providerName} className="w-full h-full object-cover rounded-xl" />
                      : <Wrench className="w-5 h-5 text-violet-500" />
                    }
                  </div>
                  <div>
                    <p className="text-sm font-semibold leading-none mb-1">{service.providerName}</p>
                    <span className="text-[10px] font-semibold bg-violet-500/10 text-violet-700 px-2 py-0.5 rounded-lg">
                      {label(SERVICE_CATEGORY_LABELS, service.category ?? "")}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  {service.rating > 0 && (
                    <div className="flex items-center gap-1 bg-amber-500/10 text-amber-700 text-xs font-bold px-2 py-1 rounded-lg">
                      <Star className="w-3 h-3 fill-current" />{service.rating.toFixed(1)}
                    </div>
                  )}
                  <BookmarkButton type="SERVICE" referenceId={service.id} title={service.title} description={label(SERVICE_CATEGORY_LABELS, service.category ?? "")} />
                </div>
              </div>
              <Link href={`/services/${service.id}`}>
                <h3 className="font-display font-bold text-lg leading-snug mb-2 group-hover:text-primary transition-colors cursor-pointer">{service.title}</h3>
              </Link>
              <p className="text-sm text-muted-foreground line-clamp-2 flex-1">{service.description}</p>
              <div className="pt-4 mt-4 border-t border-border/60 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />{LOCATION_LABEL[service.locationType ?? ""] ?? service.locationType}
                  </span>
                  {service.price ? (
                    <span className="font-bold text-primary text-sm flex items-center"><IndianRupee className="w-3.5 h-3.5" />{service.price.toLocaleString("en-IN")}<span className="text-xs text-muted-foreground font-normal ml-1">onwards</span></span>
                  ) : <span className="text-xs text-muted-foreground font-medium">Price on request</span>}
                </div>
                <div className="flex gap-2">
                  <a href="tel:" onClick={e => e.stopPropagation()} className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-xl border border-border hover:bg-muted transition-colors"><Phone className="w-3.5 h-3.5" />Call</a>
                  <a href={`https://wa.me/?text=${encodeURIComponent(`Hi, I need "${service.title}" — found on LocalConnect`)}`} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-xl bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 transition-colors"><MessageCircle className="w-3.5 h-3.5" />WhatsApp</a>
                </div>
              </div>
            </div>
          ))}

          {services.length === 0 && (
            <div className="col-span-full py-20 text-center">
              <div className="w-16 h-16 rounded-2xl bg-violet-500/10 flex items-center justify-center mx-auto mb-4"><Wrench className="h-8 w-8 text-violet-500/50" /></div>
              <p className="text-lg font-display font-semibold">{hasActiveFilter ? "No services match these filters" : "No services yet"}</p>
              {hasActiveFilter && <button onClick={() => { setActiveCategory(null); setActiveLocType(null); setMinRating(null); }} className="mt-4 text-primary text-sm font-semibold hover:underline">Clear filters</button>}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
