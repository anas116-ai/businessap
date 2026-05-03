import { useListBusinesses } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Store, MapPin, Star, Clock, CheckCircle2, Phone, MessageCircle, Plus, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookmarkButton } from "@/components/BookmarkButton";
import { PageHeader } from "@/components/PageHeader";
import { BUSINESS_CATEGORY_LABELS, label } from "@/lib/categoryLabels";
import { cn } from "@/lib/utils";
import { useState, useMemo } from "react";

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

export function Businesses() {
  const { data, isLoading } = useListBusinesses();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [openOnly, setOpenOnly] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [minRating, setMinRating] = useState<number | null>(null);

  const businesses = useMemo(() => {
    let filtered = data?.businesses ?? [];
    if (activeCategory) filtered = filtered.filter(b => b.category === activeCategory);
    if (openOnly) filtered = filtered.filter(b => b.isOpen);
    if (verifiedOnly) filtered = filtered.filter(b => b.isVerified);
    if (minRating) filtered = filtered.filter(b => (b.rating ?? 0) >= minRating);
    return filtered;
  }, [data?.businesses, activeCategory, openOnly, verifiedOnly, minRating]);

  const hasActiveFilter = !!(activeCategory || openOnly || verifiedOnly || minRating);

  const topCategories = useMemo(() => {
    if (!data?.businesses) return [];
    const counts = data.businesses.reduce<Record<string, number>>((acc, b) => { acc[b.category ?? ""] = (acc[b.category ?? ""] || 0) + 1; return acc; }, {});
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([k]) => k);
  }, [data?.businesses]);

  return (
    <div className="space-y-0 animate-in fade-in duration-500">
      <PageHeader
        title="Business Directory"
        subtitle="Discover, support, and connect with local businesses in your area."
        icon={<Store className="h-5 w-5" />}
        gradient="orange"
        action={
          <Link href="/businesses/register">
            <Button className="bg-primary text-white hover:bg-primary/90 rounded-xl gap-2">
              <Plus className="h-4 w-4" />Register Business
            </Button>
          </Link>
        }
      />

      {/* Filter bar */}
      <div className="flex flex-col gap-3 mb-6 -mt-2">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <SlidersHorizontal className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
          <Chip label="All Categories" active={!activeCategory} onClick={() => setActiveCategory(null)} />
          {topCategories.map(cat => (
            <Chip key={cat} label={label(BUSINESS_CATEGORY_LABELS, cat)} active={activeCategory === cat} onClick={() => setActiveCategory(prev => prev === cat ? null : cat)} />
          ))}
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <button onClick={() => setOpenOnly(p => !p)}
            className={cn("h-8 px-3.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all flex items-center gap-1.5",
              openOnly ? "bg-emerald-500 text-white" : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
            )}>
            <span className={cn("w-1.5 h-1.5 rounded-full", openOnly ? "bg-white" : "bg-emerald-500")} />Open Now
          </button>
          <button onClick={() => setVerifiedOnly(p => !p)}
            className={cn("h-8 px-3.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all flex items-center gap-1.5",
              verifiedOnly ? "bg-blue-500 text-white" : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
            )}>
            <CheckCircle2 className="h-3 w-3" />Verified
          </button>
          <div className="w-px h-5 bg-border shrink-0 mx-1" />
          {[{ label: "4+ Stars", v: 4 }, { label: "3+ Stars", v: 3 }].map(opt => (
            <button key={opt.v} onClick={() => setMinRating(prev => prev === opt.v ? null : opt.v)}
              className={cn("h-8 px-3.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all flex items-center gap-1",
                minRating === opt.v ? "bg-amber-500 text-white" : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
              )}>
              <Star className="h-3 w-3" />{opt.label}
            </button>
          ))}
          {hasActiveFilter && (
            <button onClick={() => { setActiveCategory(null); setOpenOnly(false); setVerifiedOnly(false); setMinRating(null); }}
              className="flex items-center gap-1 h-8 px-3 rounded-full text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors shrink-0 ml-1">
              <X className="h-3 w-3" />Clear
            </button>
          )}
        </div>
        {hasActiveFilter && (
          <p className="text-xs text-muted-foreground">Showing <span className="font-semibold text-foreground">{businesses.length}</span> of {data?.businesses.length} businesses</p>
        )}
      </div>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1,2,3,4,5,6].map((i) => <div key={i} className="h-72 bg-muted rounded-2xl animate-pulse" />)}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {businesses.map((business) => (
            <div key={business.id} className="group bg-card border border-border rounded-2xl overflow-hidden card-hover flex flex-col h-full">
              <div className="h-36 bg-gradient-to-br from-primary/10 to-orange-400/5 relative">
                {business.coverImageUrl ? (
                  <img src={business.coverImageUrl} alt={business.businessName} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center"><Store className="w-12 h-12 text-primary/15" /></div>
                )}
                <div className="absolute top-3 right-3">
                  {business.isOpen
                    ? <span className="flex items-center gap-1 bg-emerald-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm"><span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />Open</span>
                    : <span className="bg-black/50 text-white/80 text-[10px] font-medium px-2 py-1 rounded-full backdrop-blur-sm">Closed</span>
                  }
                </div>
                <div className="absolute top-3 left-3">
                  <BookmarkButton type="BUSINESS" referenceId={business.id} title={business.businessName} description={label(BUSINESS_CATEGORY_LABELS, business.category ?? "")} className="bg-white/90 hover:bg-white shadow-sm backdrop-blur-sm" />
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1 relative">
                <div className="absolute -top-6 left-5 w-12 h-12 rounded-xl bg-white border-2 border-white shadow-md flex items-center justify-center overflow-hidden">
                  {business.logoUrl ? <img src={business.logoUrl} alt="Logo" className="w-full h-full object-cover" /> : <Store className="w-6 h-6 text-primary" />}
                </div>
                <div className="mt-6 flex-1">
                  <Link href={`/businesses/${business.id}`}>
                    <h3 className="font-display font-bold text-lg leading-snug group-hover:text-primary transition-colors cursor-pointer flex items-center gap-1.5 mb-0.5">
                      {business.businessName}
                      {business.isVerified && <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />}
                    </h3>
                  </Link>
                  <p className="text-xs font-semibold text-muted-foreground mb-3">{label(BUSINESS_CATEGORY_LABELS, business.category ?? "")}</p>
                  <div className="space-y-1.5">
                    {typeof business.rating === "number" && business.rating > 0 && (
                      <div className="flex items-center gap-1.5 text-sm">
                        <div className="flex gap-0.5">{[1,2,3,4,5].map((s) => <Star key={s} className={`w-3 h-3 ${s <= Math.round(business.rating ?? 0) ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`} />)}</div>
                        <span className="font-bold text-amber-600 text-xs">{business.rating.toFixed(1)}</span>
                        <span className="text-muted-foreground text-xs">({business.totalReviews})</span>
                      </div>
                    )}
                    {business.district && (
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin className="w-3.5 h-3.5 shrink-0" />{business.district}, {business.state}</div>
                    )}
                    {business.openTime && (
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground"><Clock className="w-3.5 h-3.5 shrink-0" />{business.openTime} – {business.closeTime}</div>
                    )}
                  </div>
                </div>
                <div className="flex gap-2 mt-4 pt-3 border-t border-border/60">
                  <a href="tel:" className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-xl border border-border hover:bg-muted transition-colors"><Phone className="w-3.5 h-3.5" />Call</a>
                  <a href={`https://wa.me/?text=${encodeURIComponent(`Hi, I found ${business.businessName} on LocalConnect`)}`} target="_blank" rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-xl bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 transition-colors">
                    <MessageCircle className="w-3.5 h-3.5" />WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!isLoading && businesses.length === 0 && (
        <div className="text-center py-20 text-muted-foreground">
          <div className="w-16 h-16 rounded-2xl bg-orange-500/10 flex items-center justify-center mx-auto mb-4"><Store className="h-8 w-8 text-orange-500/50" /></div>
          <p className="text-lg font-display font-semibold">{hasActiveFilter ? "No businesses match these filters" : "No businesses found"}</p>
          {hasActiveFilter && <button onClick={() => { setActiveCategory(null); setOpenOnly(false); setVerifiedOnly(false); setMinRating(null); }} className="mt-4 text-primary text-sm font-semibold hover:underline">Clear all filters</button>}
        </div>
      )}
    </div>
  );
}
