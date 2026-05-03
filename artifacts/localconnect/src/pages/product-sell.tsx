import { useCreateProduct } from "@workspace/api-client-react";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { ShoppingBag, ChevronLeft } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { PRODUCT_CATEGORY_LABELS } from "@/lib/categoryLabels";
import { useState } from "react";

const inp = "w-full h-11 px-4 rounded-xl border border-border bg-background text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors";
const sel = "w-full h-11 px-4 rounded-xl border border-border bg-background text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors cursor-pointer";
const ta = "w-full px-4 py-3 rounded-xl border border-border bg-background text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none";

function FormSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-6 space-y-5">
      <h2 className="font-display font-bold text-base border-b border-border pb-3">{title}</h2>
      {children}
    </div>
  );
}

function Field({ label, required, hint, children }: { label: string; required?: boolean; hint?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-semibold flex items-center gap-1">
        {label}{required && <span className="text-red-500">*</span>}
        {hint && <span className="text-muted-foreground font-normal text-xs ml-1">{hint}</span>}
      </label>
      {children}
    </div>
  );
}

export function ProductSell() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const createProduct = useCreateProduct();
  const [isNegotiable, setIsNegotiable] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: fd.get("name") as string,
      category: fd.get("category") as string,
      description: fd.get("description") as string,
      price: Number(fd.get("price")),
      discountPrice: fd.get("discountPrice") ? Number(fd.get("discountPrice")) : undefined,
      quantityAvailable: Number(fd.get("quantityAvailable")),
      unit: fd.get("unit") as string,
      condition: fd.get("condition") as string,
      brand: fd.get("brand") as string || undefined,
      isNegotiable,
    };
    createProduct.mutate({ data }, {
      onSuccess: (product) => { toast({ title: "Product Listed! 🛍️", description: "Your item is now live." }); setLocation(`/products/${product.id}`); },
      onError: () => toast({ title: "Failed to list", variant: "destructive" }),
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-0 animate-in fade-in duration-500">
      <PageHeader title="Sell a Product" subtitle="List your items in the local marketplace and reach buyers near you." icon={<ShoppingBag className="h-5 w-5" />} gradient="green"
        action={<Link href="/products"><button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground font-medium"><ChevronLeft className="h-4 w-4" />Back</button></Link>}
      />

      <form onSubmit={handleSubmit} className="space-y-5">
        <FormSection title="Product Information">
          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Product Name" required><input required name="name" className={inp} placeholder="e.g. Used Royal Enfield Bullet" /></Field>
            <Field label="Category" required>
              <select required name="category" className={sel}>
                {Object.entries(PRODUCT_CATEGORY_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </Field>
          </div>
          <Field label="Description" required hint="Describe condition, specs, reason for selling">
            <textarea required name="description" className={ta} rows={4} placeholder="Describe your product in detail..." />
          </Field>
          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Condition" required>
              <select required name="condition" className={sel}>
                <option value="NEW">New</option>
                <option value="LIKE_NEW">Like New</option>
                <option value="GOOD">Good</option>
                <option value="USED">Used</option>
                <option value="REFURBISHED">Refurbished</option>
              </select>
            </Field>
            <Field label="Brand" hint="(optional)"><input name="brand" className={inp} placeholder="e.g. Samsung, Bajaj" /></Field>
          </div>
        </FormSection>

        <FormSection title="Pricing">
          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Asking Price (₹)" required>
              <input required type="number" name="price" className={inp} placeholder="e.g. 5000" min={1} />
            </Field>
            <Field label="Discounted Price (₹)" hint="(optional — leave blank if no discount)">
              <input type="number" name="discountPrice" className={inp} placeholder="e.g. 4500" min={1} />
            </Field>
          </div>
          <label className="flex items-center gap-3 p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl cursor-pointer hover:bg-amber-500/10 transition-colors">
            <input type="checkbox" checked={isNegotiable} onChange={e => setIsNegotiable(e.target.checked)} className="w-4 h-4 rounded accent-amber-500" />
            <div>
              <p className="text-sm font-semibold text-amber-700">Price is Negotiable</p>
              <p className="text-xs text-muted-foreground">Buyers can contact you to negotiate the price</p>
            </div>
          </label>
        </FormSection>

        <FormSection title="Quantity & Unit">
          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Quantity Available" required>
              <input required type="number" name="quantityAvailable" className={inp} defaultValue={1} min={1} />
            </Field>
            <Field label="Unit">
              <select name="unit" className={sel}>
                <option value="piece">Piece(s)</option>
                <option value="kg">Kilogram(s)</option>
                <option value="litre">Litre(s)</option>
                <option value="dozen">Dozen</option>
                <option value="set">Set</option>
                <option value="pair">Pair</option>
                <option value="box">Box</option>
                <option value="bundle">Bundle</option>
              </select>
            </Field>
          </div>
        </FormSection>

        <div className="flex justify-end gap-3 pb-6">
          <Link href="/products"><Button type="button" variant="outline" className="rounded-xl">Cancel</Button></Link>
          <Button type="submit" size="lg" disabled={createProduct.isPending} className="rounded-xl btn-glow px-8">
            {createProduct.isPending ? "Listing..." : "List Product"}
          </Button>
        </div>
      </form>
    </div>
  );
}
