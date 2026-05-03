import { useGetProduct } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import { ShoppingBag, MapPin, Tag, UserCircle, CheckCircle2, IndianRupee, MessageCircle, Phone, ChevronLeft, Share2, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookmarkButton } from "@/components/BookmarkButton";
import { PRODUCT_CATEGORY_LABELS, label } from "@/lib/categoryLabels";
import { useState } from "react";
import { cn } from "@/lib/utils";

const CONDITION_STYLE: Record<string, string> = {
  NEW: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20",
  LIKE_NEW: "bg-blue-500/10 text-blue-700 border-blue-500/20",
  GOOD: "bg-amber-500/10 text-amber-700 border-amber-500/20",
  USED: "bg-orange-500/10 text-orange-700 border-orange-500/20",
  REFURBISHED: "bg-violet-500/10 text-violet-700 border-violet-500/20",
};

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: product, isLoading } = useGetProduct(id!, { query: { enabled: !!id, queryKey: ["/api/products", id] } });
  const [activeImage, setActiveImage] = useState(0);

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto space-y-4 animate-pulse">
        <div className="h-10 bg-muted rounded-xl w-40" />
        <div className="grid md:grid-cols-2 gap-6"><div className="h-96 bg-muted rounded-2xl" /><div className="h-96 bg-muted rounded-2xl" /></div>
      </div>
    );
  }
  if (!product) return <div className="text-center py-20"><p className="font-display font-bold text-muted-foreground">Product not found</p></div>;

  const images = product.images ?? [];
  const hasImages = images.length > 0;
  const currentImage = images[activeImage];
  const finalPrice = product.discountPrice ?? product.price;
  const hasDiscount = !!product.discountPrice && product.discountPrice < product.price;
  const discountPct = hasDiscount ? Math.round(((product.price - product.discountPrice!) / product.price) * 100) : 0;
  const whatsappMsg = `Hi, I'm interested in "${product.name}" listed on LocalConnect. Is it still available?`;

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Link href="/products">
        <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors font-medium group">
          <ChevronLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />Back to Products
        </button>
      </Link>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Image gallery */}
        <div className="space-y-3">
          <div className="bg-card border border-border rounded-2xl overflow-hidden h-80 md:h-[420px] relative">
            {hasImages ? (
              <img src={currentImage} alt={product.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-muted">
                <ShoppingBag className="w-20 h-20 text-muted-foreground/20" />
              </div>
            )}
            {hasDiscount && (
              <div className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full shadow">
                {discountPct}% OFF
              </div>
            )}
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {images.map((img, i) => (
                <button key={i} onClick={() => setActiveImage(i)}
                  className={cn("w-16 h-16 rounded-xl overflow-hidden shrink-0 border-2 transition-all", i === activeImage ? "border-primary" : "border-transparent opacity-60 hover:opacity-100")}>
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="text-xs font-semibold bg-emerald-500/10 text-emerald-700 px-2.5 py-1 rounded-lg">
              {label(PRODUCT_CATEGORY_LABELS, product.category ?? "")}
            </span>
            <span className={cn("text-xs font-semibold border px-2.5 py-1 rounded-lg", CONDITION_STYLE[product.condition ?? "NEW"] ?? "bg-muted text-muted-foreground")}>
              {product.condition?.replace(/_/g, " ") ?? "NEW"}
            </span>
            {product.brand && (
              <span className="text-xs font-medium bg-muted text-muted-foreground px-2.5 py-1 rounded-lg">{product.brand}</span>
            )}
          </div>

          <h1 className="text-2xl md:text-3xl font-display font-bold tracking-tight mb-2">{product.name}</h1>

          {product.district && (
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-4">
              <MapPin className="h-3.5 w-3.5" />{product.district}
            </div>
          )}

          {/* Price */}
          <div className="p-5 bg-gradient-to-br from-muted/40 to-muted/20 rounded-2xl border border-border mb-4">
            <div className="flex items-end gap-3 mb-1">
              <span className="text-4xl font-display font-bold text-primary flex items-center">
                <IndianRupee className="h-7 w-7" />{finalPrice.toLocaleString("en-IN")}
              </span>
              {hasDiscount && (
                <span className="text-muted-foreground line-through text-lg pb-1">₹{product.price.toLocaleString("en-IN")}</span>
              )}
            </div>
            {product.isNegotiable && (
              <div className="flex items-center gap-1.5 text-sm text-amber-600 font-semibold mt-2">
                <Tag className="h-3.5 w-3.5" />Price is negotiable
              </div>
            )}
            <div className="flex items-center gap-2 text-xs text-muted-foreground mt-3 pt-3 border-t border-border">
              <Package className="h-3.5 w-3.5" />
              <span>{product.quantityAvailable} {product.unit ?? "unit(s)"} available</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 mb-4">
            <BookmarkButton type="PRODUCT" referenceId={product.id} title={product.name} description={label(PRODUCT_CATEGORY_LABELS, product.category ?? "")} />
            <button className="p-2.5 rounded-xl border border-border text-muted-foreground hover:text-foreground hover:bg-muted transition-colors" onClick={() => navigator.share?.({ title: product.name, url: window.location.href })}>
              <Share2 className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-auto">
            <a href="tel:" className="flex items-center justify-center gap-2 py-3 rounded-xl border border-border font-semibold text-sm hover:bg-muted transition-colors">
              <Phone className="h-4 w-4" />Call Seller
            </a>
            <a href={`https://wa.me/?text=${encodeURIComponent(whatsappMsg)}`} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 transition-colors font-semibold text-sm">
              <MessageCircle className="h-4 w-4" />WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Description */}
        <div className="md:col-span-2 bg-card border border-border rounded-2xl p-6">
          <h2 className="font-display font-bold text-lg mb-4">Description</h2>
          <p className="text-muted-foreground leading-relaxed text-sm whitespace-pre-wrap">{product.description || "No description provided."}</p>
        </div>

        {/* Seller */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <h3 className="font-display font-bold mb-4">Seller</h3>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center font-bold text-primary text-lg shrink-0">
              {product.sellerName?.charAt(0) ?? "S"}
            </div>
            <div>
              <p className="font-bold">{product.sellerName ?? "Local Seller"}</p>
              <div className="flex items-center gap-1 text-xs text-emerald-600 font-medium mt-0.5">
                <CheckCircle2 className="h-3 w-3" />Verified Seller
              </div>
            </div>
          </div>
          <div className="text-xs text-muted-foreground bg-muted/40 rounded-xl p-3">
            <p className="font-semibold mb-1">Safety Tips</p>
            <p>Meet in a safe public place. Check the item before paying. Don't send money in advance.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
