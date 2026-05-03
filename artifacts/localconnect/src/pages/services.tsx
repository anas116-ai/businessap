import { useListServices } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Wrench, Star, IndianRupee, MessageCircle, Phone, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { BookmarkButton } from "@/components/BookmarkButton";
import { SERVICE_CATEGORY_LABELS, label } from "@/lib/categoryLabels";

const LOCATION_TYPE_LABEL: Record<string, string> = {
  AT_HOME: "Home Visit",
  AT_SHOP: "At Shop",
  BOTH: "Home / Shop",
  ONLINE: "Online",
};

export function Services() {
  const { data, isLoading } = useListServices();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold font-display">Local Services</h1>
        <p className="text-muted-foreground">Find trusted professionals for any job.</p>
      </div>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-56 bg-muted rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data?.services.map((service) => (
            <div key={service.id} className="group bg-card border rounded-xl overflow-hidden hover:border-primary/50 hover:shadow-md transition-all flex flex-col h-full">
              <div className="p-5 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 overflow-hidden">
                      {service.providerImage ? (
                        <img src={service.providerImage} alt={service.providerName} className="w-full h-full rounded-full object-cover" />
                      ) : (
                        <Wrench className="w-6 h-6 text-primary" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{service.providerName}</p>
                      <Badge variant="secondary" className="mt-0.5 text-[10px] py-0 px-1.5">
                        {label(SERVICE_CATEGORY_LABELS, service.category ?? "")}
                      </Badge>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {service.rating > 0 && (
                      <div className="flex items-center text-amber-500 text-sm font-bold bg-amber-50 dark:bg-amber-500/10 px-2 py-1 rounded-lg">
                        <Star className="w-3.5 h-3.5 mr-1 fill-current" />
                        {service.rating.toFixed(1)}
                      </div>
                    )}
                    <BookmarkButton
                      type="SERVICE"
                      referenceId={service.id}
                      title={service.title}
                      description={label(SERVICE_CATEGORY_LABELS, service.category ?? "")}
                    />
                  </div>
                </div>

                <Link href={`/services/${service.id}`}>
                  <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors cursor-pointer">{service.title}</h3>
                </Link>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">{service.description}</p>

                <div className="space-y-3 pt-4 border-t">
                  <div className="flex justify-between items-center">
                    <div className="text-sm flex items-center text-muted-foreground">
                      <MapPin className="w-4 h-4 mr-1 text-primary/70 shrink-0" />
                      {LOCATION_TYPE_LABEL[service.locationType ?? ""] ?? service.locationType}
                    </div>
                    {service.price ? (
                      <div className="font-bold text-primary flex items-center text-sm">
                        <IndianRupee className="w-3.5 h-3.5 mr-0.5" />
                        {service.price.toLocaleString("en-IN")}
                        <span className="text-xs text-muted-foreground font-normal ml-1">onwards</span>
                      </div>
                    ) : (
                      <span className="text-sm font-medium text-muted-foreground">Price on request</span>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <a
                      href="tel:"
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium py-1.5 rounded-lg border hover:bg-muted transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" /> Call
                    </a>
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(`Hi, I need help with "${service.title}" that I found on LocalConnect`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium py-1.5 rounded-lg bg-green-500/10 text-green-700 hover:bg-green-500/20 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {(!data?.services || data.services.length === 0) && (
            <div className="col-span-full py-16 text-center border rounded-xl bg-muted/20">
              <Wrench className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-1">No services found</h3>
              <p className="text-muted-foreground">Be the first to offer a service in your area.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
