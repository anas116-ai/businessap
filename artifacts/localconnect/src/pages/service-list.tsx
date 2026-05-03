import { useCreateService } from "@workspace/api-client-react";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Wrench, ChevronLeft } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SERVICE_CATEGORY_LABELS } from "@/lib/categoryLabels";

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

export function ServiceList() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const createService = useCreateService();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      title: fd.get("title") as string,
      category: fd.get("category") as string,
      description: fd.get("description") as string,
      price: fd.get("price") ? Number(fd.get("price")) : undefined,
      locationType: fd.get("locationType") as string,
      availableDays: (fd.get("availableDays") as string).split(",").map(s => s.trim()).filter(Boolean),
      availableHours: fd.get("availableHours") as string,
    };
    createService.mutate({ data } as any, {
      onSuccess: (svc: any) => { toast({ title: "Service Listed! 🔧", description: "Your service is now discoverable." }); setLocation(`/services/${svc.id}`); },
      onError: () => toast({ title: "Failed to list service", variant: "destructive" }),
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-0 animate-in fade-in duration-500">
      <PageHeader title="List Your Service" subtitle="Offer your skills to the local community — plumbing, tutoring, catering and more." icon={<Wrench className="h-5 w-5" />} gradient="purple"
        action={<Link href="/services"><button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground font-medium"><ChevronLeft className="h-4 w-4" />Back</button></Link>}
      />

      <form onSubmit={handleSubmit} className="space-y-5">
        <FormSection title="Service Information">
          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Service Title" required><input required name="title" className={inp} placeholder="e.g. Home Plumbing Repair" /></Field>
            <Field label="Category" required>
              <select required name="category" className={sel}>
                {Object.entries(SERVICE_CATEGORY_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </Field>
          </div>
          <Field label="Description" required hint="Describe what you offer, experience, and tools you use">
            <textarea required name="description" className={ta} rows={4} placeholder="Describe your service in detail — what you do, your experience, tools/equipment you bring..." />
          </Field>
        </FormSection>

        <FormSection title="Pricing & Location">
          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Starting Price (₹)" hint="(optional — for price-on-request, leave blank)">
              <input type="number" name="price" className={inp} placeholder="e.g. 300" min={1} />
            </Field>
            <Field label="Service Location" required>
              <select required name="locationType" className={sel}>
                <option value="AT_HOME">At Customer's Home</option>
                <option value="AT_SHOP">At My Shop / Workshop</option>
                <option value="BOTH">Both Home & Shop</option>
                <option value="ONLINE">Online Only</option>
              </select>
            </Field>
          </div>
        </FormSection>

        <FormSection title="Availability">
          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Available Days" hint="comma-separated"><input name="availableDays" className={inp} placeholder="Mon, Tue, Wed, Thu, Fri, Sat" defaultValue="Mon, Tue, Wed, Thu, Fri, Sat" /></Field>
            <Field label="Working Hours"><input name="availableHours" className={inp} placeholder="e.g. 8 AM - 8 PM" defaultValue="8 AM - 8 PM" /></Field>
          </div>
        </FormSection>

        <div className="flex justify-end gap-3 pb-6">
          <Link href="/services"><Button type="button" variant="outline" className="rounded-xl">Cancel</Button></Link>
          <Button type="submit" size="lg" disabled={createService.isPending} className="rounded-xl btn-glow px-8">
            {createService.isPending ? "Listing..." : "List Service"}
          </Button>
        </div>
      </form>
    </div>
  );
}
