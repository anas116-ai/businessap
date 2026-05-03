import { useListProducts } from "@workspace/api-client-react";
import { Link } from "wouter";
import { ShoppingBag, Tag, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Products() {
  const { data, isLoading } = useListProducts();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display">Products Marketplace</h1>
          <p className="text-muted-foreground">Buy and sell items locally.</p>
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="h-64 bg-muted rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {data?.products.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`}>
              <div className="group bg-card border rounded-xl overflow-hidden hover:border-primary/50 hover:shadow-md transition-all cursor-pointer flex flex-col h-full">
                <div className="h-48 bg-muted relative">
                  {product.images && product.images.length > 0 ? (
                    <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full bg-primary/5 flex items-center justify-center">
                      <ShoppingBag className="w-12 h-12 text-primary/20" />
                    </div>
                  )}
                  <Badge variant="secondary" className="absolute top-3 left-3 bg-background/80 backdrop-blur-sm">
                    {product.condition}
                  </Badge>
                </div>
                
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors line-clamp-1">{product.name}</h3>
                  <div className="text-sm text-muted-foreground mb-3">{product.category}</div>
                  
                  <div className="mt-auto flex items-end justify-between">
                    <div>
                      <div className="text-xl font-bold text-primary">
                        ₹{product.price}
                      </div>
                      {product.isNegotiable && (
                        <div className="text-xs text-muted-foreground flex items-center mt-0.5">
                          <Tag className="w-3 h-3 mr-1" /> Negotiable
                        </div>
                      )}
                    </div>
                    
                    <div className="text-xs text-muted-foreground flex items-center bg-muted/50 px-2 py-1 rounded-md">
                      <MapPin className="w-3 h-3 mr-1 shrink-0" />
                      <span className="truncate max-w-[80px]">{product.district}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
          {(!data?.products || data.products.length === 0) && (
            <div className="col-span-full py-12 text-center border rounded-xl bg-muted/20">
              <ShoppingBag className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-1">No products found</h3>
              <p className="text-muted-foreground mb-4">Try adjusting your filters or check back later.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
