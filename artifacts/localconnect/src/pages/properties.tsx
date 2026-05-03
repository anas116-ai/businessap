import { useListProperties } from "@workspace/api-client-react";
import { Link } from "wouter";
import {
  Building2, MapPin, Bed, Bath, Square, IndianRupee, Phone, MessageCircle,
  Tag, Plus, SlidersHorizontal, X, Home, Briefcase, Store, TreePine, TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookmarkButton } from "@/components/BookmarkButton";
import { PageHeader } from "@/components/PageHeader";
import { PROPERTY_TYPE_LABELS, LISTING_TYPE_LABELS, label } from "@/lib/categoryLabels";
import { cn } from "@/lib/utils";
import { useState, useMemo } from "react";

const LISTING_COLOR: Record<string, string> = {
  RENT: "bg-blue-500 text-white",
  SALE: "bg-primary text-white",
  LEASE: "bg-violet-500 text-white",
  PG: "bg-pink-500 text-white",
};

const LISTING_BG: Record<string, string> = {
  RENT: "from-blue-500 to-indigo-600",
  SALE: "from-orange-500 to-red-500",
  LEASE: "from-violet-500 to-purple-600",
  PG: "from-pink-500 to-rose-600",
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

const LISTING_TYPES = [
  { v: "RENT", label: "For Rent", icon: Home, color: "from-blue-500 to-indigo-600" },
  { v: "SALE", label: "For Sale", icon: TrendingUp, color: "from-orange-500 to-red-500" },
  { v: "LEASE", label: "For Lease", icon: Briefcase, color: "from-violet-500 to-purple-600" },
  { v: "PG", label: "PG / Hostel", icon: Building2, color: "from-pink-500 to-rose-600" },
];

const PROP_TYPES = [
  { v: "APARTMENT", label: "Apartment" }, { v: "HOUSE", label: "House" },
  { v: "SHOP", label: "Shop" }, { v: "OFFICE", label: "Office" },
  { v: "LAND", label: "Land" }, { v: "PG_HOSTEL", label: "PG/Hostel" },
];

function PropertyTypeStats({
  properties,
  activeListingType,
  onTypeClick,
}: {
  properties: { listingType?: string | null; price?: number }[];
  activeListingType: string | null;
  onTypeClick: (t: string) => void;
}) {
  const stats = useMemo(() => {
    return LISTING_TYPES.map(lt => {
      const items = properties.filter(p => p.listingType === lt.v);
      const minPrice = items.length ? Math.min(...items.map(p => p.price ?? 0)) : 0;
      return { ...lt, count: items.length, minPrice };
    });
  }, [properties]);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {stats.map(item => {
        const Icon = item.icon;
        const isActive = activeListingType === item.v;
        return (
          <button key={item.v} onClick={() => item.count > 0 && onTypeClick(item.v)}
            className={cn(
              "relative rounded-2xl p-5 flex flex-col gap-3 text-left transition-all duration-200 overflow-hidden border",
              isActive
                ? "border-transparent shadow-lg scale-[1.02]"
                : item.count > 0
                  ? "border-border/60 bg-card hover:scale-[1.01] hover:shadow-md"
                  : "border-border/30 bg-muted/20 opacity-60 cursor-default"
            )}>
            {isActive && <div className={cn("absolute inset-0 bg-gradient-to-br opacity-100", item.color)} />}
            <div className={cn(
              "relative w-9 h-9 rounded-xl flex items-center justify-center",
              isActive ? "bg-white/20" : `bg-gradient-to-br ${item.color}`
            )}>
              <Icon className={cn("h-4.5 w-4.5", isActive ? "text-white" : "text-white")} />
            </div>
            <div className="relative">
              <div className={cn("text-2xl font-display font-bold", isActive ? "text-white" : "")}>
                {item.count}
              </div>
              <div className={cn("text-xs font-semibold mt-0.5", isActive ? "text-white/80" : "text-muted-foreground")}>
                {item.label}
              </div>
              {item.count > 0 && (
                <div className={cn("text-[10px] mt-1", isActive ? "text-white/70" : "text-muted-foreground")}>
                  from ₹{item.minPrice >= 100000 ? `${(item.minPrice / 100000).toFixed(0)}L` : item.minPrice.toLocaleString("en-IN")}
                </div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}

export function Properties() {
  const { data, isLoading } = useListProperties();
  const [activeListingType, setActiveListingType] = useState<string | null>(null);
  const [activePropType, setActivePropType] = useState<string | null>(null);
  const [negotiableOnly, setNegotiableOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);

  const allProperties = useMemo(() => data?.properties ?? [], [data?.properties]);

  const properties = useMemo(() => {
    let filtered = allProperties;
    if (activeListingType) filtered = filtered.filter(p => p.listingType === activeListingType);
    if (activePropType) filtered = filtered.filter(p => p.propertyType === activePropType);
    if (negotiableOnly) filtered = filtered.filter(p => p.isNegotiable);
    if (maxPrice) filtered = filtered.filter(p => p.price <= maxPrice);
    return filtered;
  }, [allProperties, activeListingType, activePropType, negotiableOnly, maxPrice]);

  const hasActiveFilter = !!(activeListingType || activePropType || negotiableOnly || maxPrice);

  const handleTypeClick = (t: string) => setActiveListingType(prev => prev === t ? null : t);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader
        title="Real Estate"
        subtitle="Browse properties for rent, sale, PG accommodation and commercial spaces."
        icon={<Building2 className="h-5 w-5" />}
        gradient="indigo"
        action={
          <Link href="/properties/list">
            <Button className="bg-primary text-white hover:bg-primary/90 rounded-xl gap-2">
              <Plus className="h-4 w-4" />List Property
            </Button>
          </Link>
        }
      />

      {/* Property type stats — interactive */}
      {!isLoading && (
        <PropertyTypeStats
          properties={allProperties}
          activeListingType={activeListingType}
          onTypeClick={handleTypeClick}
        />
      )}

      {/* Filter bar */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <SlidersHorizontal className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
          <Chip label="All Types" active={!activeListingType} onClick={() => setActiveListingType(null)} />
          {LISTING_TYPES.map(t => (
            <Chip key={t.v} label={t.label} active={activeListingType === t.v} onClick={() => setActiveListingType(prev => prev === t.v ? null : t.v)} />
          ))}
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-xs text-muted-foreground shrink-0 ml-0.5">Type:</span>
          {PROP_TYPES.map(t => (
            <Chip key={t.v} label={t.label} active={activePropType === t.v} onClick={() => setActivePropType(prev => prev === t.v ? null : t.v)} />
          ))}
          <div className="w-px h-5 bg-border shrink-0 mx-1" />
          <button onClick={() => setNegotiableOnly(p => !p)}
            className={cn("h-8 px-3.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all flex items-center gap-1",
              negotiableOnly ? "bg-amber-500 text-white" : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
            )}>
            <Tag className="h-3 w-3" />Negotiable
          </button>
          {hasActiveFilter && (
            <button onClick={() => { setActiveListingType(null); setActivePropType(null); setNegotiableOnly(false); setMaxPrice(null); }}
              className="flex items-center gap-1 h-8 px-3 rounded-full text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors shrink-0 ml-1">
              <X className="h-3 w-3" />Clear
            </button>
          )}
        </div>
        {hasActiveFilter && (
          <p className="text-xs text-muted-foreground">Showing <span className="font-semibold text-foreground">{properties.length}</span> of {allProperties.length} properties</p>
        )}
      </div>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1,2,3,4,5,6].map((i) => <div key={i} className="h-80 bg-muted rounded-2xl animate-pulse" />)}
        </div>
      ) : properties.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <div key={property.id} className="group bg-card border border-border rounded-2xl overflow-hidden card-hover flex flex-col h-full">
              <div className="h-48 relative">
                <div className={cn("absolute inset-0 bg-gradient-to-br opacity-20", LISTING_BG[property.listingType ?? "RENT"])} />
                {property.images?.length ? (
                  <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : <div className="w-full h-full flex items-center justify-center"><Building2 className="w-14 h-14 text-indigo-500/15" /></div>}
                <div className="absolute top-3 left-3 flex gap-1.5">
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm ${LISTING_COLOR[property.listingType ?? "RENT"] ?? "bg-primary text-white"}`}>
                    {label(LISTING_TYPE_LABELS, property.listingType ?? "")}
                  </span>
                  <span className="text-[10px] font-semibold bg-white/80 text-foreground backdrop-blur-sm px-2 py-0.5 rounded-full shadow-sm">
                    {label(PROPERTY_TYPE_LABELS, property.propertyType ?? "")}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <BookmarkButton type="PROPERTY" referenceId={property.id} title={property.title} description={property.address} className="bg-white/90 hover:bg-white shadow-sm" />
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-2xl font-display font-bold text-primary flex items-center">
                    <IndianRupee className="w-5 h-5" />
                    {property.price >= 100000 ? `${(property.price / 100000).toFixed(property.price % 100000 === 0 ? 0 : 1)}L` : property.price.toLocaleString("en-IN")}
                  </span>
                  {(property.listingType === "RENT" || property.listingType === "PG") && <span className="text-sm text-muted-foreground">/month</span>}
                  {property.isNegotiable && <span className="text-[10px] text-muted-foreground bg-muted px-2 py-0.5 rounded-lg flex items-center gap-0.5 ml-auto"><Tag className="w-2.5 h-2.5" />Negotiable</span>}
                </div>
                <Link href={`/properties/${property.id}`}>
                  <h3 className="font-display font-bold text-base leading-snug group-hover:text-primary transition-colors cursor-pointer line-clamp-1 mb-1">{property.title}</h3>
                </Link>
                <div className="text-xs text-muted-foreground flex items-start gap-1 mb-3">
                  <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" /><span className="line-clamp-1">{property.address}, {property.district}</span>
                </div>
                {(property.bedrooms || property.bathrooms || property.areaSqft) && (
                  <div className="flex gap-4 text-xs text-muted-foreground mb-3 py-3 border-y border-border/60">
                    {property.bedrooms && <div className="flex items-center gap-1"><Bed className="w-3.5 h-3.5" /><span className="font-semibold text-foreground">{property.bedrooms}</span> Bed</div>}
                    {property.bathrooms && <div className="flex items-center gap-1"><Bath className="w-3.5 h-3.5" /><span className="font-semibold text-foreground">{property.bathrooms}</span> Bath</div>}
                    {property.areaSqft && <div className="flex items-center gap-1"><Square className="w-3.5 h-3.5" /><span className="font-semibold text-foreground">{property.areaSqft?.toLocaleString("en-IN")}</span> sqft</div>}
                  </div>
                )}
                {property.amenities?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {property.amenities.slice(0, 4).map(a => <span key={a} className="text-[10px] bg-muted text-muted-foreground px-2 py-0.5 rounded-lg">{a}</span>)}
                    {property.amenities.length > 4 && <span className="text-[10px] bg-muted text-muted-foreground px-2 py-0.5 rounded-lg">+{property.amenities.length - 4}</span>}
                  </div>
                )}
                <div className="flex gap-2 mt-auto">
                  <a href="tel:" className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-xl border border-border hover:bg-muted transition-colors"><Phone className="w-3.5 h-3.5" />Call Owner</a>
                  <a href={`https://wa.me/?text=${encodeURIComponent(`Hi, I'm interested in "${property.title}" on LocalConnect`)}`} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-xl bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 transition-colors"><MessageCircle className="w-3.5 h-3.5" />WhatsApp</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="col-span-full py-20 text-center">
          <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center mx-auto mb-4"><Building2 className="h-8 w-8 text-indigo-500/50" /></div>
          <p className="text-lg font-display font-semibold">{hasActiveFilter ? "No properties match these filters" : "No properties listed yet"}</p>
          {hasActiveFilter
            ? <button onClick={() => { setActiveListingType(null); setActivePropType(null); setNegotiableOnly(false); setMaxPrice(null); }} className="mt-4 text-primary text-sm font-semibold hover:underline">Clear filters</button>
            : <><p className="text-sm text-muted-foreground mt-1 mb-5">Be the first to list a property</p><Link href="/properties/list"><Button>List a Property</Button></Link></>}
        </div>
      )}
    </div>
  );
}
