import { useListProducts } from "@workspace/api-client-react";
import { Link } from "wouter";
import { ShoppingBag, Tag, MapPin, IndianRupee, Plus, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookmarkButton } from "@/components/BookmarkButton";
import { PageHeader } from "@/components/PageHeader";
import { PRODUCT_CATEGORY_LABELS, label } from "@/lib/categoryLabels";
import { cn } from "@/lib/utils";
import { useState, useMemo } from "react";

const CONDITION_STYLE: Record<string, string> = {
  NEW: "bg-emerald-500/10 text-emerald-700",
  LIKE_NEW: "bg-blue-500/10 text-blue-700",
  GOOD: "bg-amber-500/10 text-amber-700",
  USED: "bg-orange-500/10 text-orange-700",
  REFURBISHED: "bg-violet-500/10 text-violet-700",
};

const CONDITIONS = [
  { v: "NEW", label: "New" }, { v: "LIKE_NEW", label: "Like New" }, { v: "GOOD", label: "Good" },
  { v: "USED", label: "Used" }, { v: "REFURBISHED", label: "Refurbished" },
];

function Chip({ label: lbl, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick}
      className={cn("h-8 px-3.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0",
        active ? "bg-primary text-white shadow-sm" : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
      )}>
      {lbl}
    </button>
  );
}

export function Products() {
  const { data, isLoading } = useListProducts();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeCondition, setActiveCondition] = useState<string | null>(null);
  const [negotiableOnly, setNegotiableOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);

  const products = useMemo(() => {
    let filtered = data?.products ?? [];
    if (activeCategory) filtered = filtered.filter(p => p.category === activeCategory);
    if (activeCondition) filtered = filtered.filter(p => p.condition === activeCondition);
    if (negotiableOnly) filtered = filtered.filter(p => p.isNegotiable);
    if (maxPrice) filtered = filtered.filter(p => (p.discountPrice ?? p.price) <= maxPrice);
    return filtered;
  }, [data?.products, activeCategory, activeCondition, negotiableOnly, maxPrice]);

  const hasActiveFilter = !!(activeCategory || activeCondition || negotiableOnly || maxPrice);

  const topCategories = useMemo(() => {
    if (!data?.products) return [];
    const counts = data.products.reduce<Record<string, number>>((acc, p) => { acc[p.category ?? ""] = (acc[p.category ?? ""] || 0) + 1; return acc; }, {});
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 7).map(([k]) => k);
  }, [data?.products]);

  return (
    <div className="space-y-0 animate-in fade-in duration-500">
      <PageHeader
        title="Products Marketplace"
        subtitle="Buy and sell items locally — fresh produce, electronics, furniture and more."
        icon={<ShoppingBag className="h-5 w-5" />}
        gradient="green"
        action={
          <Link href="/products/sell">
            <Button className="bg-primary text-white hover:bg-primary/90 rounded-xl gap-2">
              <Plus className="h-4 w-4" />Sell a Product
            </Button>
          </Link>
        }
      />

      {/* Filter bar */}
      <div className="flex flex-col gap-3 mb-6 -mt-2">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <SlidersHorizontal className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
          <Chip label="All" active={!activeCategory} onClick={() => setActiveCategory(null)} />
          {topCategories.map(cat => (
            <Chip key={cat} label={label(PRODUCT_CATEGORY_LABELS, cat)} active={activeCategory === cat} onClick={() => setActiveCategory(prev => prev === cat ? null : cat)} />
          ))}
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-xs text-muted-foreground shrink-0 ml-0.5">Condition:</span>
          {CONDITIONS.map(c => (
            <Chip key={c.v} label={c.label} active={activeCondition === c.v} onClick={() => setActiveCondition(prev => prev === c.v ? null : c.v)} />
          ))}
          <div className="w-px h-5 bg-border shrink-0 mx-1" />
          <button onClick={() => setNegotiableOnly(p => !p)}
            className={cn("h-8 px-3.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all flex items-center gap-1",
              negotiableOnly ? "bg-amber-500 text-white" : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
            )}>
            <Tag className="h-3 w-3" />Negotiable
          </button>
          <div className="w-px h-5 bg-border shrink-0 mx-1" />
          {[{ label: "Under ₹500", v: 500 }, { label: "Under ₹2,000", v: 2000 }, { label: "Under ₹10,000", v: 10000 }].map(opt => (
            <button key={opt.v} onClick={() => setMaxPrice(prev => prev === opt.v ? null : opt.v)}
              className={cn("h-8 px-3.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all",
                maxPrice === opt.v ? "bg-primary text-white" : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
              )}>
              {opt.label}
            </button>
          ))}
          {hasActiveFilter && (
            <button onClick={() => { setActiveCategory(null); setActiveCondition(null); setNegotiableOnly(false); setMaxPrice(null); }}
              className="flex items-center gap-1 h-8 px-3 rounded-full text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors shrink-0 ml-1">
              <X className="h-3 w-3" />Clear
            </button>
          )}
        </div>
        {hasActiveFilter && (
          <p className="text-xs text-muted-foreground">Showing <span className="font-semibold text-foreground">{products.length}</span> of {data?.products.length} products</p>
        )}
      </div>

      {isLoading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[1,2,3,4,5,6,7,8].map((i) => <div key={i} className="h-64 bg-muted rounded-2xl animate-pulse" />)}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div key={product.id} className="group bg-card border border-border rounded-2xl overflow-hidden card-hover flex flex-col h-full">
              <div className="relative h-44 bg-gradient-to-br from-emerald-500/5 to-teal-400/5">
                {product.images?.length ? (
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center"><ShoppingBag className="w-12 h-12 text-emerald-500/20" /></div>
                )}
                <div className="absolute top-2.5 left-2.5">
                  <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-lg", CONDITION_STYLE[product.condition ?? "NEW"] ?? "bg-muted text-muted-foreground")}>
                    {product.condition?.replace(/_/g, " ") ?? "NEW"}
                  </span>
                </div>
                <div className="absolute top-2 right-2">
                  <BookmarkButton type="PRODUCT" referenceId={product.id} title={product.name} description={label(PRODUCT_CATEGORY_LABELS, product.category ?? "")} className="bg-white/90 hover:bg-white shadow-sm" />
                </div>
                {product.discountPrice && (
                  <div className="absolute bottom-2.5 left-2.5 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow">
                    {Math.round(((product.price - product.discountPrice) / product.price) * 100)}% OFF
                  </div>
                )}
              </div>
              <div className="p-4 flex flex-col flex-1">
                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">{label(PRODUCT_CATEGORY_LABELS, product.category ?? "")}</p>
                <Link href={`/products/${product.id}`}>
                  <h3 className="font-display font-semibold leading-snug mb-2 group-hover:text-primary transition-colors cursor-pointer line-clamp-2">{product.name}</h3>
                </Link>
                <div className="mt-auto">
                  <div className="flex items-end justify-between">
                    <div>
                      <div className="flex items-center font-bold text-primary text-lg leading-none">
                        <IndianRupee className="w-4 h-4" />{(product.discountPrice ?? product.price).toLocaleString("en-IN")}
                      </div>
                      {product.discountPrice && <div className="text-xs text-muted-foreground line-through mt-0.5">₹{product.price.toLocaleString("en-IN")}</div>}
                    </div>
                    {product.isNegotiable && <span className="text-[10px] text-muted-foreground flex items-center gap-0.5 bg-muted px-2 py-1 rounded-lg"><Tag className="w-2.5 h-2.5" />Nego</span>}
                  </div>
                  {product.district && <div className="text-[10px] text-muted-foreground flex items-center gap-1 mt-2"><MapPin className="w-3 h-3 shrink-0" />{product.district}</div>}
                </div>
              </div>
            </div>
          ))}

          {products.length === 0 && (
            <div className="col-span-full py-20 text-center">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-4"><ShoppingBag className="h-8 w-8 text-emerald-500/50" /></div>
              <p className="text-lg font-display font-semibold">{hasActiveFilter ? "No products match these filters" : "No products listed yet"}</p>
              {hasActiveFilter ? <button onClick={() => { setActiveCategory(null); setActiveCondition(null); setNegotiableOnly(false); setMaxPrice(null); }} className="mt-4 text-primary text-sm font-semibold hover:underline">Clear all filters</button>
                : <><p className="text-sm text-muted-foreground mt-1 mb-5">Be the first to sell something locally</p><Link href="/products/sell"><Button>Sell a Product</Button></Link></>}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
