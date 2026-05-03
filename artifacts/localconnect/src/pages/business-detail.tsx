import { useGetBusiness } from "@workspace/api-client-react";
import { useParams } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Store, MapPin, Star, Clock, CheckCircle2, Phone, Mail, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BusinessDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: business, isLoading } = useGetBusiness(id, { query: { enabled: !!id, queryKey: ["/api/businesses", id] } });

  if (isLoading) {
    return <div className="space-y-4 animate-pulse">
      <div className="h-64 bg-muted rounded-xl" />
      <div className="h-40 bg-muted rounded-xl" />
    </div>;
  }

  if (!business) return <div>Business not found</div>;

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
      <div className="bg-card border rounded-xl overflow-hidden shadow-sm mb-8">
        <div className="h-48 md:h-64 bg-muted relative">
          {business.coverImageUrl ? (
            <img src={business.coverImageUrl} alt={business.businessName} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-primary/10 flex items-center justify-center">
              <Store className="w-24 h-24 text-primary/20" />
            </div>
          )}
        </div>
        
        <div className="px-6 md:px-10 pb-8 relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 -mt-12 md:-mt-16 mb-6">
            <div className="flex items-end gap-4">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-xl bg-background border-4 border-background shadow-md flex items-center justify-center overflow-hidden shrink-0 z-10">
                {business.logoUrl ? (
                  <img src={business.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                ) : (
                  <Store className="w-12 h-12 text-primary" />
                )}
              </div>
              <div className="mb-2 md:mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-2xl md:text-3xl font-bold font-display">{business.businessName}</h1>
                  {business.isVerified && <CheckCircle2 className="w-6 h-6 text-blue-500" />}
                </div>
                <p className="text-muted-foreground font-medium">{business.category} {business.subCategory ? `• ${business.subCategory}` : ""}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 md:mb-4">
              <div className="bg-amber-500/10 text-amber-600 px-3 py-1.5 rounded-lg flex items-center font-bold">
                <Star className="w-5 h-5 mr-1 fill-current" />
                {business.rating.toFixed(1)}
              </div>
              {business.isOpen ? (
                <Badge className="bg-green-500 hover:bg-green-600 px-3 py-1.5 text-sm">Open Now</Badge>
              ) : (
                <Badge variant="secondary" className="px-3 py-1.5 text-sm">Closed</Badge>
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-8 border-t pt-8">
            <div className="md:col-span-2 space-y-8">
              <section>
                <h2 className="text-xl font-bold font-display mb-4">About the Business</h2>
                <div className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {business.description || "No description provided."}
                </div>
              </section>
            </div>
            
            <div className="space-y-6">
              <div className="bg-muted/30 border rounded-xl p-5 space-y-4">
                <h3 className="font-bold font-display text-lg mb-2">Contact Info</h3>
                
                <div className="flex items-start text-sm">
                  <MapPin className="w-5 h-5 mr-3 text-primary shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{business.district}, {business.state}</span>
                </div>
                
                {(business.openTime && business.closeTime) && (
                  <div className="flex items-start text-sm">
                    <Clock className="w-5 h-5 mr-3 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      Hours: {business.openTime} - {business.closeTime}
                    </span>
                  </div>
                )}
                
                <div className="flex items-start text-sm">
                  <Phone className="w-5 h-5 mr-3 text-primary shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Contact provider</span>
                </div>
                
                <Button className="w-full mt-4">Contact Business</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
