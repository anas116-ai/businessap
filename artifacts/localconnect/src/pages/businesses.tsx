import { useListBusinesses } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Store, MapPin, Star, Clock, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Businesses() {
  const { data, isLoading } = useListBusinesses();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display">Business Directory</h1>
          <p className="text-muted-foreground">Discover and support local businesses in your area.</p>
        </div>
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
            <Link key={business.id} href={`/businesses/${business.id}`}>
              <div className="group bg-card border rounded-xl overflow-hidden hover:border-primary/50 hover:shadow-md transition-all cursor-pointer flex flex-col h-full">
                <div className="h-32 bg-muted relative">
                  {business.coverImageUrl ? (
                    <img src={business.coverImageUrl} alt={business.businessName} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-primary/5 flex items-center justify-center">
                      <Store className="w-12 h-12 text-primary/20" />
                    </div>
                  )}
                  {business.isOpen ? (
                    <Badge className="absolute top-3 right-3 bg-green-500 hover:bg-green-600">Open Now</Badge>
                  ) : (
                    <Badge variant="secondary" className="absolute top-3 right-3">Closed</Badge>
                  )}
                </div>
                
                <div className="p-5 flex flex-col flex-1 relative">
                  <div className="w-12 h-12 rounded-lg bg-background border shadow-sm flex items-center justify-center absolute -top-6 left-5 overflow-hidden">
                    {business.logoUrl ? (
                      <img src={business.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                    ) : (
                      <Store className="w-6 h-6 text-primary" />
                    )}
                  </div>
                  
                  <div className="mt-6 flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors flex items-center gap-1">
                        {business.businessName}
                        {business.isVerified && <CheckCircle2 className="w-4 h-4 text-blue-500" />}
                      </h3>
                      <p className="text-sm text-muted-foreground">{business.category}</p>
                    </div>
                  </div>
                  
                  <div className="mt-4 flex items-center gap-4 text-sm font-medium">
                    <div className="flex items-center text-amber-500">
                      <Star className="w-4 h-4 mr-1 fill-current" />
                      {business.rating.toFixed(1)} <span className="text-muted-foreground ml-1 font-normal">({business.totalReviews})</span>
                    </div>
                  </div>
                  
                  <div className="mt-auto pt-4 space-y-2">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 mr-2 text-primary/70 shrink-0" />
                      <span className="line-clamp-1">{business.district}, {business.state}</span>
                    </div>
                    {(business.openTime && business.closeTime) && (
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="w-4 h-4 mr-2 text-primary/70 shrink-0" />
                        <span>{business.openTime} - {business.closeTime}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
          {(!data?.businesses || data.businesses.length === 0) && (
            <div className="col-span-full py-12 text-center border rounded-xl bg-muted/20">
              <Store className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-1">No businesses found</h3>
              <p className="text-muted-foreground mb-4">Try adjusting your filters or check back later.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
