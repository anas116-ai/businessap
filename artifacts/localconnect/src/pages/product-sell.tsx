import { useCreateProduct } from "@workspace/api-client-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { ShoppingBag } from "lucide-react";

export function ProductSell() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const createProduct = useCreateProduct();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      category: formData.get("category") as string,
      description: formData.get("description") as string,
      price: Number(formData.get("price")),
      quantityAvailable: Number(formData.get("quantityAvailable")),
      unit: formData.get("unit") as string,
      condition: formData.get("condition") as string,
      brand: formData.get("brand") as string,
      isNegotiable: formData.get("isNegotiable") === "on",
    };

    createProduct.mutate({ data }, {
      onSuccess: (product) => {
        toast({ title: "Product Listed Successfully", description: "Your item is now available in the marketplace." });
        setLocation(`/products/${product.id}`);
      },
      onError: () => {
        toast({ title: "Failed to list product", description: "Please try again later.", variant: "destructive" });
      }
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold font-display flex items-center gap-2">
          <ShoppingBag className="w-8 h-8 text-primary" />
          Sell a Product
        </h1>
        <p className="text-muted-foreground">List your items in the local marketplace.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-card border rounded-xl p-6 md:p-8 shadow-sm space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Product Name</label>
            <input required name="name" className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" placeholder="e.g. Used Bicycle" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Category</label>
            <select required name="category" className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <option value="Electronics">Electronics</option>
              <option value="Furniture">Furniture</option>
              <option value="Clothing">Clothing</option>
              <option value="Vehicles">Vehicles</option>
              <option value="Books">Books</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Description</label>
          <textarea required name="description" className="w-full flex min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" placeholder="Describe the product details..."></textarea>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Price (₹)</label>
            <input required type="number" name="price" className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" placeholder="e.g. 5000" />
          </div>
          <div className="space-y-2 flex flex-col justify-end pb-2">
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="isNegotiable" name="isNegotiable" className="h-4 w-4 rounded border-primary text-primary focus:ring-primary" />
              <label htmlFor="isNegotiable" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                Price is negotiable
              </label>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Condition</label>
            <select required name="condition" className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
              <option value="New">New</option>
              <option value="Like New">Like New</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Brand (Optional)</label>
            <input name="brand" className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" placeholder="e.g. Sony" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Quantity Available</label>
            <input required type="number" name="quantityAvailable" defaultValue={1} min={1} className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Unit</label>
            <input name="unit" defaultValue="piece" className="w-full flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" />
          </div>
        </div>

        <div className="pt-4 border-t flex justify-end">
          <Button type="submit" size="lg" disabled={createProduct.isPending}>
            {createProduct.isPending ? "Listing..." : "List Product"}
          </Button>
        </div>
      </form>
    </div>
  );
}
