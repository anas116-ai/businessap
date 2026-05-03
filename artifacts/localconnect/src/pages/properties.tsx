import { useListProperties } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Building2, MapPin, Bed, Bath, Square, IndianRupee, Phone, MessageCircle, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BookmarkButton } from "@/components/BookmarkButton";
import { PROPERTY_TYPE_LABELS, LISTING_TYPE_LABELS, label } from "@/lib/categoryLabels";

export function Properties() {
  const { data, isLoading } = useListProperties();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold font-display">Real Estate</h1>
        <p className="text-muted-foreground">Find properties for rent, sale, or PG accommodation.</p>
      </div>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-80 bg-muted rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data?.properties.map((property) => (
            <div key={property.id} className="group bg-card border rounded-xl overflow-hidden hover:border-primary/50 hover:shadow-md transition-all flex flex-col h-full">
              <div className="h-48 bg-muted relative">
                {property.images && property.images.length > 0 ? (
                  <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full bg-primary/5 flex items-center justify-center">
                    <Building2 className="w-12 h-12 text-primary/20" />
                  </div>
                )}
                <div className="absolute top-3 left-3 flex gap-1.5">
                  <Badge className="bg-primary text-primary-foreground shadow text-xs">
                    {label(LISTING_TYPE_LABELS, property.listingType ?? "")}
                  </Badge>
                  <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm text-xs">
                    {label(PROPERTY_TYPE_LABELS, property.propertyType ?? "")}
                  </Badge>
                </div>
                <div className="absolute top-3 right-3">
                  <BookmarkButton
                    type="PROPERTY"
                    referenceId={property.id}
                    title={property.title}
                    description={property.address}
                    className="bg-white/90 hover:bg-white shadow-sm"
                  />
                </div>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <div className="text-2xl font-bold text-primary flex items-center mb-1">
                  <IndianRupee className="w-5 h-5 mr-0.5 shrink-0" />
                  {property.price >= 100000
                    ? `${(property.price / 100000).toFixed(property.price % 100000 === 0 ? 0 : 1)} L`
                    : property.price.toLocaleString("en-IN")}
                  {(property.listingType === "RENT" || property.listingType === "PG") && (
                    <span className="text-sm font-normal text-muted-foreground ml-1">/mo</span>
                  )}
                  {property.isNegotiable && (
                    <span className="ml-2 flex items-center text-xs text-muted-foreground font-normal bg-muted px-2 py-0.5 rounded-lg">
                      <Tag className="w-3 h-3 mr-1" /> Nego
                    </span>
                  )}
                </div>

                <Link href={`/properties/${property.id}`}>
                  <h3 className="font-bold text-base mb-1 group-hover:text-primary transition-colors line-clamp-1 cursor-pointer">{property.title}</h3>
                </Link>

                <div className="text-sm text-muted-foreground flex items-start mb-3">
                  <MapPin className="w-4 h-4 mr-1 shrink-0 mt-0.5" />
                  <span className="line-clamp-1">{property.address}, {property.district}</span>
                </div>

                {(property.bedrooms || property.bathrooms || property.areaSqft) && (
                  <div className="flex gap-3 text-sm text-muted-foreground mb-3 border-t pt-3">
                    {property.bedrooms && (
                      <div className="flex items-center gap-1">
                        <Bed className="w-4 h-4" />
                        <span className="font-medium text-foreground">{property.bedrooms} Bed</span>
                      </div>
                    )}
                    {property.bathrooms && (
                      <div className="flex items-center gap-1">
                        <Bath className="w-4 h-4" />
                        <span className="font-medium text-foreground">{property.bathrooms} Bath</span>
                      </div>
                    )}
                    {property.areaSqft && (
                      <div className="flex items-center gap-1">
                        <Square className="w-4 h-4" />
                        <span className="font-medium text-foreground">{property.areaSqft?.toLocaleString("en-IN")} sqft</span>
                      </div>
                    )}
                  </div>
                )}

                {property.amenities && property.amenities.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {property.amenities.slice(0, 3).map((a) => (
                      <span key={a} className="text-xs bg-muted px-2 py-0.5 rounded-lg text-muted-foreground">{a}</span>
                    ))}
                    {property.amenities.length > 3 && (
                      <span className="text-xs bg-muted px-2 py-0.5 rounded-lg text-muted-foreground">+{property.amenities.length - 3}</span>
                    )}
                  </div>
                )}

                <div className="flex gap-2 mt-auto pt-3 border-t">
                  <a
                    href="tel:"
                    className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium py-1.5 rounded-lg border hover:bg-muted transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" /> Call Owner
                  </a>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(`Hi, I'm interested in "${property.title}" listed on LocalConnect`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium py-1.5 rounded-lg bg-green-500/10 text-green-700 hover:bg-green-500/20 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ))}

          {(!data?.properties || data.properties.length === 0) && (
            <div className="col-span-full py-16 text-center border rounded-xl bg-muted/20">
              <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-1">No properties found</h3>
              <p className="text-muted-foreground">Check back later for new listings.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
