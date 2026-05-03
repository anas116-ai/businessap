import { useListProducts } from "@workspace/api-client-react";
import { Link } from "wouter";
import { ShoppingBag, Tag, MapPin, IndianRupee, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookmarkButton } from "@/components/BookmarkButton";
import { PRODUCT_CATEGORY_LABELS, label } from "@/lib/categoryLabels";

const CONDITION_COLOR: Record<string, string> = {
  NEW: "bg-green-500/10 text-green-700",
  LIKE_NEW: "bg-blue-500/10 text-blue-700",
  GOOD: "bg-yellow-500/10 text-yellow-700",
  USED: "bg-orange-500/10 text-orange-700",
  REFURBISHED: "bg-purple-500/10 text-purple-700",
};

export function Products() {
  const { data, isLoading } = useListProducts();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display">Products Marketplace</h1>
          <p className="text-muted-foreground">Buy and sell items locally.</p>
        </div>
        <Link href="/products/sell">
          <Button className="shrink-0">
            <Plus className="w-4 h-4 mr-2" />
            Sell a Product
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="h-64 bg-muted rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {data?.products.map((product) => (
            <div key={product.id} className="group bg-card border rounded-xl overflow-hidden hover:border-primary/50 hover:shadow-md transition-all flex flex-col h-full relative">
              <div className="h-44 bg-muted relative">
                {product.images && product.images.length > 0 ? (
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full bg-primary/5 flex items-center justify-center">
                    <ShoppingBag className="w-12 h-12 text-primary/20" />
                  </div>
                )}
                <Badge className={`absolute top-3 left-3 text-xs border-0 ${CONDITION_COLOR[product.condition ?? "NEW"] ?? "bg-muted"}`}>
                  {product.condition?.replace(/_/g, " ") ?? "NEW"}
                </Badge>
                <div className="absolute top-3 right-3">
                  <BookmarkButton
                    type="PRODUCT"
                    referenceId={product.id}
                    title={product.name}
                    description={label(PRODUCT_CATEGORY_LABELS, product.category ?? "")}
                    className="bg-white/90 hover:bg-white shadow-sm"
                  />
                </div>
                {product.discountPrice && (
                  <div className="absolute bottom-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-lg">
                    {Math.round(((product.price - product.discountPrice) / product.price) * 100)}% OFF
                  </div>
                )}
              </div>

              <div className="p-4 flex flex-col flex-1">
                <p className="text-xs text-muted-foreground mb-1">{label(PRODUCT_CATEGORY_LABELS, product.category ?? "")}</p>
                <Link href={`/products/${product.id}`}>
                  <h3 className="font-bold mb-1 group-hover:text-primary transition-colors line-clamp-2 cursor-pointer leading-snug">{product.name}</h3>
                </Link>

                <div className="mt-auto pt-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-lg font-bold text-primary flex items-center">
                        <IndianRupee className="w-4 h-4" />
                        {(product.discountPrice ?? product.price).toLocaleString("en-IN")}
                      </div>
                      {product.discountPrice && (
                        <div className="text-xs text-muted-foreground line-through">
                          ₹{product.price.toLocaleString("en-IN")}
                        </div>
                      )}
                    </div>
                    {product.isNegotiable && (
                      <div className="text-xs text-muted-foreground flex items-center bg-muted px-2 py-1 rounded-lg">
                        <Tag className="w-3 h-3 mr-1" /> Nego
                      </div>
                    )}
                  </div>
                  {product.district && (
                    <div className="text-xs text-muted-foreground flex items-center mt-1.5">
                      <MapPin className="w-3 h-3 mr-1 shrink-0" />
                      {product.district}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {(!data?.products || data.products.length === 0) && (
            <div className="col-span-full py-16 text-center border rounded-xl bg-muted/20">
              <ShoppingBag className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-1">No products found</h3>
              <p className="text-muted-foreground mb-4">Be the first to list a product in your area.</p>
              <Link href="/products/sell">
                <Button>Sell a Product</Button>
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
