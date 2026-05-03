import { useGetProduct } from "@workspace/api-client-react";
import { useParams } from "wouter";
import { Badge } from "@/components/ui/badge";
import { ShoppingBag, MapPin, Tag, UserCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: product, isLoading } = useGetProduct(id, { query: { enabled: !!id, queryKey: ["/api/products", id] } });

  if (isLoading) {
    return <div className="space-y-4 animate-pulse max-w-4xl mx-auto">
      <div className="h-96 bg-muted rounded-xl" />
      <div className="h-40 bg-muted rounded-xl" />
    </div>;
  }

  if (!product) return <div>Product not found</div>;

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div className="bg-card border rounded-xl overflow-hidden h-[400px]">
          {product.images && product.images.length > 0 ? (
            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-muted">
              <ShoppingBag className="w-24 h-24 text-muted-foreground/30" />
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="secondary" className="bg-primary/10 text-primary">{product.category}</Badge>
            <Badge variant="outline">{product.condition}</Badge>
            {product.brand && <Badge variant="outline">{product.brand}</Badge>}
          </div>

          <h1 className="text-3xl md:text-4xl font-bold font-display mb-2">{product.name}</h1>
          
          <div className="flex items-center text-muted-foreground mb-6">
            <MapPin className="w-4 h-4 mr-1" />
            {product.district}
          </div>

          <div className="mb-8 p-6 bg-muted/30 rounded-xl border">
            <div className="text-sm text-muted-foreground mb-1">Price</div>
            <div className="flex items-end gap-3 mb-2">
              <span className="text-4xl font-bold text-primary">₹{product.price}</span>
            </div>
            {product.isNegotiable && (
              <div className="text-sm flex items-center text-amber-600 font-medium">
                <Tag className="w-4 h-4 mr-1" /> Price is negotiable
              </div>
            )}
            <div className="mt-4 pt-4 border-t text-sm">
              <span className="text-muted-foreground">Quantity Available:</span> <span className="font-medium">{product.quantityAvailable} {product.unit || "units"}</span>
            </div>
          </div>

          <div className="flex gap-4 mt-auto">
            <Button size="lg" className="flex-1 text-lg">Contact Seller</Button>
            <Button size="lg" variant="outline" className="flex-1 text-lg">Make Offer</Button>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <section className="bg-card border rounded-xl p-6">
            <h2 className="text-xl font-bold font-display mb-4">Description</h2>
            <div className="text-muted-foreground whitespace-pre-wrap leading-relaxed">
              {product.description}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="bg-card border rounded-xl p-6">
            <h2 className="font-bold font-display mb-4">Seller Information</h2>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <UserCircle className="w-8 h-8 text-primary" />
              </div>
              <div>
                <div className="font-bold">{product.sellerName}</div>
                <div className="text-sm text-muted-foreground flex items-center">
                  <ShieldCheck className="w-4 h-4 mr-1 text-green-500" />
                  Verified Seller
                </div>
              </div>
            </div>
            <Button variant="secondary" className="w-full">View Seller Profile</Button>
          </section>
        </div>
      </div>
    </div>
  );
}
