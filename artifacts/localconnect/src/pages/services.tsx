import { useListServices } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Wrench, MapPin, Star, IndianRupee } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Services() {
  const { data, isLoading } = useListServices();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display">Local Services</h1>
          <p className="text-muted-foreground">Find trusted professionals for any job.</p>
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-48 bg-muted rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data?.services.map((service) => (
            <Link key={service.id} href={`/services/${service.id}`}>
              <div className="group bg-card border rounded-xl overflow-hidden hover:border-primary/50 hover:shadow-md transition-all cursor-pointer flex flex-col h-full p-5">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      {service.providerImage ? (
                        <img src={service.providerImage} alt={service.providerName} className="w-full h-full rounded-full object-cover" />
                      ) : (
                        <Wrench className="w-6 h-6 text-primary" />
                      )}
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">{service.providerName}</div>
                      <Badge variant="secondary" className="mt-1 text-[10px] py-0">{service.category}</Badge>
                    </div>
                  </div>
                  <div className="flex items-center text-amber-500 text-sm font-bold bg-amber-50 px-2 py-1 rounded-md">
                    <Star className="w-3.5 h-3.5 mr-1 fill-current" />
                    {service.rating.toFixed(1)}
                  </div>
                </div>
                
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{service.description}</p>
                
                <div className="mt-auto space-y-3 pt-4 border-t">
                  <div className="flex justify-between items-center">
                    <div className="text-sm flex items-center text-muted-foreground">
                      <MapPin className="w-4 h-4 mr-1 text-primary/70" />
                      <span className="truncate max-w-[120px]">{service.locationType}</span>
                    </div>
                    {service.price ? (
                      <div className="font-bold text-primary flex items-center">
                        <IndianRupee className="w-4 h-4 mr-0.5" />
                        {service.price} <span className="text-xs text-muted-foreground font-normal ml-1">/ {service.priceType}</span>
                      </div>
                    ) : (
                      <div className="text-sm font-medium text-muted-foreground">Price on request</div>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
          {(!data?.services || data.services.length === 0) && (
            <div className="col-span-full py-12 text-center border rounded-xl bg-muted/20">
              <Wrench className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-1">No services found</h3>
              <p className="text-muted-foreground mb-4">Try adjusting your filters or check back later.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
