import { useListProperties } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Building2, MapPin, Bed, Bath, Square, IndianRupee } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Properties() {
  const { data, isLoading } = useListProperties();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display">Real Estate</h1>
          <p className="text-muted-foreground">Find properties for rent or sale.</p>
        </div>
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
            <Link key={property.id} href={`/properties/${property.id}`}>
              <div className="group bg-card border rounded-xl overflow-hidden hover:border-primary/50 hover:shadow-md transition-all cursor-pointer flex flex-col h-full">
                <div className="h-48 bg-muted relative">
                  {property.images && property.images.length > 0 ? (
                    <img src={property.images[0]} alt={property.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full bg-primary/5 flex items-center justify-center">
                      <Building2 className="w-12 h-12 text-primary/20" />
                    </div>
                  )}
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    <Badge variant={property.listingType === 'Sale' ? 'default' : 'secondary'} className="shadow-sm">
                      For {property.listingType}
                    </Badge>
                    <Badge className="bg-background/80 text-foreground backdrop-blur-sm shadow-sm hover:bg-background/90">
                      {property.propertyType}
                    </Badge>
                  </div>
                </div>
                
                <div className="p-5 flex flex-col flex-1">
                  <div className="text-2xl font-bold text-primary flex items-center mb-2">
                    <IndianRupee className="w-5 h-5 mr-0.5" />
                    {property.price.toLocaleString()}
                    {property.listingType === 'Rent' && <span className="text-sm font-normal text-muted-foreground ml-1">/mo</span>}
                  </div>
                  
                  <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-1">{property.title}</h3>
                  
                  <div className="text-sm text-muted-foreground flex items-center mb-4">
                    <MapPin className="w-4 h-4 mr-1 shrink-0" />
                    <span className="truncate">{property.address}, {property.district}</span>
                  </div>
                  
                  <div className="mt-auto grid grid-cols-3 gap-2 border-t pt-4">
                    {property.bedrooms && (
                      <div className="flex flex-col items-center justify-center text-sm text-muted-foreground">
                        <Bed className="w-4 h-4 mb-1" />
                        <span className="font-medium text-foreground">{property.bedrooms} Bed</span>
                      </div>
                    )}
                    {property.bathrooms && (
                      <div className="flex flex-col items-center justify-center text-sm text-muted-foreground border-x">
                        <Bath className="w-4 h-4 mb-1" />
                        <span className="font-medium text-foreground">{property.bathrooms} Bath</span>
                      </div>
                    )}
                    {property.areaSqft && (
                      <div className="flex flex-col items-center justify-center text-sm text-muted-foreground">
                        <Square className="w-4 h-4 mb-1" />
                        <span className="font-medium text-foreground">{property.areaSqft} sqft</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
          {(!data?.properties || data.properties.length === 0) && (
            <div className="col-span-full py-12 text-center border rounded-xl bg-muted/20">
              <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-1">No properties found</h3>
              <p className="text-muted-foreground mb-4">Try adjusting your filters or check back later.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
