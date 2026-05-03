import { useListProducts } from "@workspace/api-client-react";
import { Link } from "wouter";
import {
  ShoppingBag, Tag, MapPin, IndianRupee, Plus, SlidersHorizontal, X,
  Percent, Package, Star, ChevronDown, ChevronUp
} from "lucide-react";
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

const PRODUCT_EMOJI: Record<string, string> = {
  GROCERY_AND_VEGETABLES: "🥦",
  FRUITS: "🍎",
  DAIRY_AND_EGGS: "🥛",
  MEAT_AND_FISH: "🐟",
  CLOTHING_AND_APPAREL: "👗",
  ELECTRONICS_AND_GADGETS: "📱",
  FURNITURE: "🛋️",
  BOOKS_AND_STATIONERY: "📚",
  MEDICINES: "💊",
  AGRICULTURAL_PRODUCTS: "🌾",
  SEEDS_AND_FERTILIZERS: "🌱",
  TOOLS_AND_HARDWARE: "🔧",
  BEAUTY_PRODUCTS: "💄",
  TOYS_AND_KIDS: "🧸",
  SPORTS: "⚽",
  VEHICLES_PARTS: "🚗",
  SECOND_HAND_GOODS: "♻️",
  OTHER: "✨",
};

const CAT_GRADIENTS = [
  "from-emerald-500 to-teal-600",
  "from-blue-500 to-indigo-600",
  "from-orange-500 to-amber-600",
  "from-violet-500 to-purple-600",
  "from-pink-500 to-rose-600",
  "from-cyan-500 to-blue-600",
  "from-lime-500 to-green-600",
  "from-red-500 to-orange-600",
  "from-amber-500 to-yellow-600",
  "from-indigo-500 to-blue-700",
  "from-teal-500 to-cyan-600",
  "from-fuchsia-500 to-pink-600",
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

function ProductCategoriesGrid({
  products,
  activeCategory,
  onCategoryClick,
}: {
  products: { category?: string | null }[];
  activeCategory: string | null;
  onCategoryClick: (cat: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const categoryCounts = useMemo(() => {
    return products.reduce<Record<string, number>>((acc, p) => {
      if (p.category) acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    }, {});
  }, [products]);

  const allCategories = Object.keys(PRODUCT_CATEGORY_LABELS);
  const withProducts = allCategories.filter(c => (categoryCounts[c] ?? 0) > 0).sort((a, b) => (categoryCounts[b] ?? 0) - (categoryCounts[a] ?? 0));
  const withoutProducts = allCategories.filter(c => !(categoryCounts[c] ?? 0));
  const sorted = [...withProducts, ...withoutProducts];
  const visible = expanded ? sorted : sorted.slice(0, 14);

  return (
    <div className="bg-card border border-border/80 rounded-3xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display font-bold text-lg">Browse All Categories</h2>
          <p className="text-sm text-muted-foreground">{allCategories.length} categories · {products.length} items listed</p>
        </div>
        {activeCategory && (
          <button onClick={() => onCategoryClick(activeCategory)}
            className="flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground bg-muted/60 rounded-full px-3 py-1.5 transition-colors">
            <X className="h-3 w-3" />Clear
          </button>
        )}
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-3">
        {visible.map((cat, idx) => {
          const count = categoryCounts[cat] ?? 0;
          const isActive = activeCategory === cat;
          const gradient = CAT_GRADIENTS[idx % CAT_GRADIENTS.length];
          const emoji = PRODUCT_EMOJI[cat] ?? "📦";
          return (
            <button key={cat} onClick={() => count > 0 && onCategoryClick(cat)}
              className={cn(
                "flex flex-col items-center gap-2.5 p-3 rounded-2xl text-center transition-all duration-200 border min-h-[120px]",
                isActive
                  ? "border-primary/30 bg-primary/5 shadow-sm scale-[1.03]"
                  : count > 0
                    ? "border-border/60 bg-card hover:bg-muted/40 hover:scale-[1.02] hover:border-primary/20 cursor-pointer"
                    : "border-border/30 bg-muted/20 opacity-60 cursor-default"
              )}>
              <div className={cn(
                "w-11 h-11 rounded-xl flex items-center justify-center shrink-0 text-xl",
                isActive ? `bg-gradient-to-br ${gradient} shadow-sm` : count > 0 ? `bg-gradient-to-br ${gradient} opacity-80` : "bg-muted"
              )}>
                <span className="leading-none">{emoji}</span>
              </div>
              <span className={cn("text-[10px] font-semibold leading-tight line-clamp-2", isActive ? "text-primary" : count > 0 ? "text-foreground" : "text-muted-foreground")}>
                {label(PRODUCT_CATEGORY_LABELS, cat).replace(" & ", " &\n")}
              </span>
              {count > 0 && (
                <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded-md", isActive ? "bg-primary text-white" : "bg-primary/10 text-primary")}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {sorted.length > 14 && (
        <button onClick={() => setExpanded(p => !p)}
          className="mt-4 w-full flex items-center justify-center gap-2 py-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors">
          {expanded ? <><ChevronUp className="h-4 w-4" />Show less</> : <><ChevronDown className="h-4 w-4" />Show all {allCategories.length} categories</>}
        </button>
      )}
    </div>
  );
}

export function Products() {
  const { data, isLoading } = useListProducts();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeCondition, setActiveCondition] = useState<string | null>(null);
  const [negotiableOnly, setNegotiableOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);

  const allProducts = useMemo(() => data?.products ?? [], [data?.products]);

  const products = useMemo(() => {
    let filtered = allProducts;
    if (activeCategory) filtered = filtered.filter(p => p.category === activeCategory);
    if (activeCondition) filtered = filtered.filter(p => p.condition === activeCondition);
    if (negotiableOnly) filtered = filtered.filter(p => p.isNegotiable);
    if (maxPrice) filtered = filtered.filter(p => (p.discountPrice ?? p.price) <= maxPrice);
    return filtered;
  }, [allProducts, activeCategory, activeCondition, negotiableOnly, maxPrice]);

  const hasActiveFilter = !!(activeCategory || activeCondition || negotiableOnly || maxPrice);

  const stats = useMemo(() => {
    const discounted = allProducts.filter(p => !!p.discountPrice).length;
    const negotiable = allProducts.filter(p => p.isNegotiable).length;
    return { discounted, negotiable };
  }, [allProducts]);

  const topCategories = useMemo(() => {
    if (!allProducts.length) return [];
    const counts = allProducts.reduce<Record<string, number>>((acc, p) => { acc[p.category ?? ""] = (acc[p.category ?? ""] || 0) + 1; return acc; }, {});
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 7).map(([k]) => k);
  }, [allProducts]);

  const handleCategoryClick = (cat: string) => setActiveCategory(prev => prev === cat ? null : cat);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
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

      {/* Stats strip */}
      {!isLoading && (
        <div className="grid grid-cols-3 divide-x divide-border/60 bg-card border border-border/80 rounded-2xl overflow-hidden shadow-sm">
          {[
            { icon: Package, label: "Total Listed", value: allProducts.length, color: "text-emerald-500", bg: "bg-emerald-500/8" },
            { icon: Percent, label: "On Discount", value: stats.discounted, color: "text-red-500", bg: "bg-red-500/8" },
            { icon: Tag, label: "Negotiable", value: stats.negotiable, color: "text-amber-500", bg: "bg-amber-500/8" },
          ].map(item => (
            <div key={item.label} className="flex flex-col items-center gap-1 py-4 px-3">
              <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center mb-1", item.bg)}>
                <item.icon className={cn("h-4 w-4", item.color)} />
              </div>
              <span className="text-2xl font-display font-bold">{item.value}</span>
              <span className="text-xs text-muted-foreground font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Category grid */}
      {!isLoading && (
        <ProductCategoriesGrid
          products={allProducts}
          activeCategory={activeCategory}
          onCategoryClick={handleCategoryClick}
        />
      )}

      {/* Filter bar */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <SlidersHorizontal className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
          <Chip label="All" active={!activeCategory} onClick={() => setActiveCategory(null)} />
          {topCategories.map(cat => (
            <Chip key={cat} label={`${PRODUCT_EMOJI[cat] ?? ""} ${label(PRODUCT_CATEGORY_LABELS, cat)}`} active={activeCategory === cat} onClick={() => setActiveCategory(prev => prev === cat ? null : cat)} />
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
          <p className="text-xs text-muted-foreground">Showing <span className="font-semibold text-foreground">{products.length}</span> of {allProducts.length} products</p>
        )}
      </div>

      {isLoading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[1,2,3,4,5,6,7,8].map((i) => <div key={i} className="h-64 bg-muted rounded-2xl animate-pulse" />)}
        </div>
      ) : products.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <div key={product.id} className="group bg-card border border-border rounded-2xl overflow-hidden card-hover flex flex-col h-full">
              <div className="relative h-44 bg-gradient-to-br from-emerald-500/5 to-teal-400/5">
                {product.images?.length ? (
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-5xl">
                    {PRODUCT_EMOJI[product.category ?? ""] ?? "📦"}
                  </div>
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
                  <div className="absolute bottom-2.5 left-2.5 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow flex items-center gap-0.5">
                    <Percent className="w-2.5 h-2.5" />{Math.round(((product.price - product.discountPrice) / product.price) * 100)}% OFF
                  </div>
                )}
              </div>
              <div className="p-4 flex flex-col flex-1">
                <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1 flex items-center gap-1">
                  <span>{PRODUCT_EMOJI[product.category ?? ""] ?? "📦"}</span>
                  {label(PRODUCT_CATEGORY_LABELS, product.category ?? "")}
                </p>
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
        </div>
      ) : (
        <div className="py-20 text-center">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center mx-auto mb-4"><ShoppingBag className="h-8 w-8 text-emerald-500/50" /></div>
          <p className="text-lg font-display font-semibold">{hasActiveFilter ? "No products match these filters" : "No products listed yet"}</p>
          {hasActiveFilter
            ? <button onClick={() => { setActiveCategory(null); setActiveCondition(null); setNegotiableOnly(false); setMaxPrice(null); }} className="mt-4 text-primary text-sm font-semibold hover:underline">Clear all filters</button>
            : <><p className="text-sm text-muted-foreground mt-1 mb-5">Be the first to sell something locally</p><Link href="/products/sell"><Button>Sell a Product</Button></Link></>}
        </div>
      )}
    </div>
  );
}
