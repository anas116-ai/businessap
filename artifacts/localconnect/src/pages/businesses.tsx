import { useListBusinesses } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Store, MapPin, Star, Clock, CheckCircle2, Phone, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BookmarkButton } from "@/components/BookmarkButton";
import { PageHeader } from "@/components/PageHeader";
import { BUSINESS_CATEGORY_LABELS, label } from "@/lib/categoryLabels";

export function Businesses() {
  const { data, isLoading } = useListBusinesses();

  return (
    <div className="space-y-0 animate-in fade-in duration-500">
      <PageHeader
        title="Business Directory"
        subtitle="Discover, support, and connect with local businesses in your area."
        icon={<Store className="h-5 w-5" />}
        gradient="orange"
      />

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1,2,3,4,5,6].map((i) => <div key={i} className="h-72 bg-muted rounded-2xl animate-pulse" />)}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data?.businesses.map((business) => (
            <div key={business.id} className="group bg-card border border-border rounded-2xl overflow-hidden card-hover flex flex-col h-full">
              {/* Cover */}
              <div className="h-36 bg-gradient-to-br from-primary/10 to-orange-400/5 relative">
                {business.coverImageUrl ? (
                  <img src={business.coverImageUrl} alt={business.businessName} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Store className="w-12 h-12 text-primary/15" />
                  </div>
                )}
                {/* Status badge */}
                <div className="absolute top-3 right-3">
                  {business.isOpen
                    ? <span className="flex items-center gap-1 bg-emerald-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm"><span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />Open</span>
                    : <span className="bg-black/50 text-white/80 text-[10px] font-medium px-2 py-1 rounded-full backdrop-blur-sm">Closed</span>
                  }
                </div>
                {/* Bookmark */}
                <div className="absolute top-3 left-3">
                  <BookmarkButton type="BUSINESS" referenceId={business.id} title={business.businessName} description={label(BUSINESS_CATEGORY_LABELS, business.category ?? "")} className="bg-white/90 hover:bg-white shadow-sm backdrop-blur-sm" />
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1 relative">
                {/* Logo chip */}
                <div className="absolute -top-6 left-5 w-12 h-12 rounded-xl bg-white border-2 border-white shadow-md flex items-center justify-center overflow-hidden">
                  {business.logoUrl
                    ? <img src={business.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                    : <Store className="w-6 h-6 text-primary" />
                  }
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
                        <div className="flex gap-0.5">
                          {[1,2,3,4,5].map((s) => (
                            <Star key={s} className={`w-3 h-3 ${s <= Math.round(business.rating ?? 0) ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`} />
                          ))}
                        </div>
                        <span className="font-bold text-amber-600 text-xs">{business.rating.toFixed(1)}</span>
                        <span className="text-muted-foreground text-xs">({business.totalReviews})</span>
                      </div>
                    )}
                    {business.district && (
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        {business.district}, {business.state}
                      </div>
                    )}
                    {business.openTime && (
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        {business.openTime} – {business.closeTime}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-2 mt-4 pt-3 border-t border-border/60">
                  <a href="tel:" className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-xl border border-border hover:bg-muted transition-colors">
                    <Phone className="w-3.5 h-3.5" />Call
                  </a>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(`Hi, I found ${business.businessName} on LocalConnect`)}`}
                    target="_blank" rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-xl bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!isLoading && !data?.businesses.length && (
        <div className="text-center py-20 text-muted-foreground">
          <div className="w-16 h-16 rounded-2xl bg-orange-500/10 flex items-center justify-center mx-auto mb-4">
            <Store className="h-8 w-8 text-orange-500/50" />
          </div>
          <p className="text-lg font-display font-semibold">No businesses found</p>
        </div>
      )}
    </div>
  );
}
