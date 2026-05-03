import { useListBusinesses } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Store, MapPin, Star, Clock, CheckCircle2, Phone, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BookmarkButton } from "@/components/BookmarkButton";
import { BUSINESS_CATEGORY_LABELS, label } from "@/lib/categoryLabels";

export function Businesses() {
  const { data, isLoading } = useListBusinesses();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold font-display">Business Directory</h1>
        <p className="text-muted-foreground">Discover and support local businesses in your area.</p>
      </div>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-64 bg-muted rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data?.businesses.map((business) => (
            <div key={business.id} className="group bg-card border rounded-xl overflow-hidden hover:border-primary/50 hover:shadow-md transition-all flex flex-col h-full">
              <div className="h-32 bg-muted relative">
                {business.coverImageUrl ? (
                  <img src={business.coverImageUrl} alt={business.businessName} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-primary/5 flex items-center justify-center">
                    <Store className="w-12 h-12 text-primary/20" />
                  </div>
                )}
                {business.isOpen ? (
                  <Badge className="absolute top-3 right-3 bg-green-500 hover:bg-green-600 text-white">Open Now</Badge>
                ) : (
                  <Badge variant="secondary" className="absolute top-3 right-3">Closed</Badge>
                )}
                <div className="absolute top-3 left-3">
                  <BookmarkButton
                    type="BUSINESS"
                    referenceId={business.id}
                    title={business.businessName}
                    description={label(BUSINESS_CATEGORY_LABELS, business.category ?? "")}
                    className="bg-white/90 hover:bg-white shadow-sm"
                  />
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1 relative">
                <div className="w-12 h-12 rounded-lg bg-background border shadow-sm flex items-center justify-center absolute -top-6 left-5 overflow-hidden">
                  {business.logoUrl ? (
                    <img src={business.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                  ) : (
                    <Store className="w-6 h-6 text-primary" />
                  )}
                </div>

                <div className="mt-6 flex-1">
                  <Link href={`/businesses/${business.id}`}>
                    <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors flex items-center gap-1 cursor-pointer">
                      {business.businessName}
                      {business.isVerified && <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />}
                    </h3>
                  </Link>
                  <p className="text-sm text-muted-foreground mb-3">
                    {label(BUSINESS_CATEGORY_LABELS, business.category ?? "")}
                  </p>

                  <div className="space-y-1.5 text-sm">
                    {typeof business.rating === "number" && business.rating > 0 && (
                      <div className="flex items-center gap-1.5 text-amber-500">
                        <Star className="w-4 h-4 fill-amber-500" />
                        <span className="font-semibold">{business.rating.toFixed(1)}</span>
                        <span className="text-muted-foreground">({business.totalReviews} reviews)</span>
                      </div>
                    )}
                    {business.district && (
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{business.district}, {business.state}</span>
                      </div>
                    )}
                    {business.openTime && (
                      <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{business.openTime} - {business.closeTime}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-2 mt-4 pt-3 border-t">
                  <a
                    href={`tel:`}
                    className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium py-1.5 rounded-lg border hover:bg-muted transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call
                  </a>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(`Hi, I found ${business.businessName} on LocalConnect`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium py-1.5 rounded-lg bg-green-500/10 text-green-700 hover:bg-green-500/20 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!isLoading && !data?.businesses.length && (
        <div className="text-center py-16 text-muted-foreground">
          <Store className="h-12 w-12 mx-auto mb-4 opacity-30" />
          <p className="text-lg font-medium">No businesses found</p>
        </div>
      )}
    </div>
  );
}
