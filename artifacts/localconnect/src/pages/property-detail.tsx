import { useGetProperty } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import { Building2, MapPin, Bed, Bath, Square, IndianRupee, Phone, MessageCircle, ChevronLeft, Share2, Tag, CheckCircle2 } from "lucide-react";
import { BookmarkButton } from "@/components/BookmarkButton";
import { PROPERTY_TYPE_LABELS, LISTING_TYPE_LABELS, label } from "@/lib/categoryLabels";
import { useState } from "react";
import { cn } from "@/lib/utils";

const LISTING_COLOR: Record<string, string> = {
  RENT: "bg-blue-500/10 text-blue-700 border-blue-500/20",
  SALE: "bg-primary/10 text-primary border-primary/20",
  LEASE: "bg-violet-500/10 text-violet-700 border-violet-500/20",
  PG: "bg-pink-500/10 text-pink-700 border-pink-500/20",
};

export function PropertyDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: property, isLoading } = useGetProperty(id!, { query: { enabled: !!id, queryKey: ["/api/properties", id] } });
  const [activeImage, setActiveImage] = useState(0);

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto space-y-4 animate-pulse">
        <div className="h-10 bg-muted rounded-xl w-40" />
        <div className="h-72 bg-muted rounded-2xl" />
        <div className="grid md:grid-cols-3 gap-4"><div className="h-48 bg-muted rounded-2xl md:col-span-2" /><div className="h-48 bg-muted rounded-2xl" /></div>
      </div>
    );
  }
  if (!property) return <div className="text-center py-20"><p className="font-display font-bold text-muted-foreground">Property not found</p></div>;

  const images = property.images ?? [];
  const price = property.price;
  const priceFormatted = price >= 100000
    ? `${(price / 100000).toFixed(price % 100000 === 0 ? 0 : 2)}L`
    : price.toLocaleString("en-IN");
  const isRental = property.listingType === "RENT" || property.listingType === "PG";
  const whatsappMsg = `Hi, I'm interested in your property "${property.title}" listed on LocalConnect. Please share more details.`;

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Link href="/properties">
        <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors font-medium group">
          <ChevronLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />Back to Properties
        </button>
      </Link>

      {/* Image gallery */}
      <div className="space-y-3">
        <div className="bg-card border border-border rounded-2xl overflow-hidden h-72 md:h-96 relative">
          {images.length > 0 ? (
            <img src={images[activeImage]} alt={property.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-500/5 to-blue-400/5">
              <Building2 className="w-24 h-24 text-indigo-500/15" />
            </div>
          )}
          <div className="absolute top-4 left-4 flex gap-2">
            <span className={cn("text-xs font-bold border px-3 py-1.5 rounded-full shadow-sm backdrop-blur-sm bg-white/80 dark:bg-card/80", LISTING_COLOR[property.listingType ?? "RENT"])}>
              {label(LISTING_TYPE_LABELS, property.listingType ?? "")}
            </span>
            <span className="text-xs font-semibold bg-white/80 dark:bg-card/80 backdrop-blur-sm text-foreground border border-border px-2.5 py-1.5 rounded-full shadow-sm">
              {label(PROPERTY_TYPE_LABELS, property.propertyType ?? "")}
            </span>
          </div>
          <div className="absolute top-4 right-4 flex gap-2">
            <BookmarkButton type="PROPERTY" referenceId={property.id} title={property.title} description={property.address} className="bg-white/90 dark:bg-card/90 hover:bg-white shadow-sm" />
            <button className="p-2 rounded-xl bg-white/90 dark:bg-card/90 border border-border text-muted-foreground hover:text-foreground shadow-sm transition-colors" onClick={() => navigator.share?.({ title: property.title, url: window.location.href })}>
              <Share2 className="h-4 w-4" />
            </button>
          </div>
        </div>
        {images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {images.map((img, i) => (
              <button key={i} onClick={() => setActiveImage(i)}
                className={cn("w-16 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all", i === activeImage ? "border-primary" : "border-transparent opacity-60 hover:opacity-100")}>
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Main */}
        <div className="md:col-span-2 space-y-6">
          {/* Title + Price */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-baseline gap-3 mb-1">
              <span className="text-4xl font-display font-bold text-primary flex items-center">
                <IndianRupee className="h-7 w-7" />{priceFormatted}
              </span>
              {isRental && <span className="text-muted-foreground">/month</span>}
              {property.isNegotiable && (
                <span className="text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-lg flex items-center gap-1 ml-auto">
                  <Tag className="h-3 w-3" />Negotiable
                </span>
              )}
            </div>
            <h1 className="text-xl md:text-2xl font-display font-bold tracking-tight mb-2">{property.title}</h1>
            <div className="flex items-start gap-2 text-muted-foreground text-sm">
              <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />
              {property.address}, {property.district}
            </div>
          </div>

          {/* Specs */}
          {(property.bedrooms || property.bathrooms || property.areaSqft) && (
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-display font-bold text-lg mb-4">Property Details</h2>
              <div className="grid grid-cols-3 gap-4">
                {property.bedrooms && (
                  <div className="text-center p-4 bg-muted/30 rounded-xl">
                    <Bed className="h-6 w-6 mx-auto mb-2 text-primary" />
                    <p className="text-2xl font-display font-bold">{property.bedrooms}</p>
                    <p className="text-xs text-muted-foreground">Bedroom{property.bedrooms > 1 ? "s" : ""}</p>
                  </div>
                )}
                {property.bathrooms && (
                  <div className="text-center p-4 bg-muted/30 rounded-xl">
                    <Bath className="h-6 w-6 mx-auto mb-2 text-primary" />
                    <p className="text-2xl font-display font-bold">{property.bathrooms}</p>
                    <p className="text-xs text-muted-foreground">Bathroom{property.bathrooms > 1 ? "s" : ""}</p>
                  </div>
                )}
                {property.areaSqft && (
                  <div className="text-center p-4 bg-muted/30 rounded-xl">
                    <Square className="h-6 w-6 mx-auto mb-2 text-primary" />
                    <p className="text-2xl font-display font-bold">{property.areaSqft.toLocaleString("en-IN")}</p>
                    <p className="text-xs text-muted-foreground">sqft</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Amenities */}
          {property.amenities?.length > 0 && (
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-display font-bold text-lg mb-4">Amenities</h2>
              <div className="flex flex-wrap gap-2">
                {property.amenities.map((a, i) => (
                  <span key={i} className="flex items-center gap-1.5 text-sm bg-muted text-muted-foreground px-3 py-1.5 rounded-lg">
                    <CheckCircle2 className="h-3.5 w-3.5 text-primary" />{a}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Description */}
          {(property as any).description && (
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-display font-bold text-lg mb-4">Description</h2>
              <p className="text-muted-foreground leading-relaxed text-sm whitespace-pre-wrap">{(property as any).description}</p>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
            <div className="text-center mb-4">
              <div className="text-3xl font-display font-bold text-primary flex items-center justify-center">
                <IndianRupee className="h-6 w-6" />{priceFormatted}
              </div>
              {isRental && <p className="text-muted-foreground text-xs mt-0.5">per month</p>}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <a href="tel:" className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-border font-semibold text-sm hover:bg-muted transition-colors">
                <Phone className="h-4 w-4" />Call
              </a>
              <a href={`https://wa.me/?text=${encodeURIComponent(whatsappMsg)}`} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 transition-colors font-semibold text-sm">
                <MessageCircle className="h-4 w-4" />WhatsApp
              </a>
            </div>
          </div>
          <div className="bg-amber-50 dark:bg-amber-500/5 border border-amber-200/60 dark:border-amber-500/20 rounded-2xl p-4">
            <h3 className="font-display font-bold text-sm text-amber-800 dark:text-amber-400 mb-2">🏠 Rental Tips</h3>
            <ul className="text-xs text-amber-700/80 dark:text-amber-400/70 space-y-1.5">
              <li>• Visit the property before paying</li>
              <li>• Get a proper rental agreement</li>
              <li>• Verify owner documents</li>
              <li>• Check water & electricity bills</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
