import { useCreateBusiness } from "@workspace/api-client-react";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Store, ChevronLeft } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { BUSINESS_CATEGORY_LABELS } from "@/lib/categoryLabels";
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

const AP_DISTRICTS = ["Guntur", "Narasaraopet", "Palnadu", "Bapatla", "Krishna", "NTR", "Eluru", "West Godavari", "East Godavari", "Kakinada", "Visakhapatnam", "Srikakulam", "Vizianagaram", "Kurnool", "Nandyal", "Prakasam", "SPSR Nellore", "YSR Kadapa", "Annamayya", "Tirupati", "Chittoor", "SPS Nellore"];

export function BusinessRegister() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const createBusiness = useCreateBusiness();
  const [acceptsOnline, setAcceptsOnline] = useState(false);
  const [homeDelivery, setHomeDelivery] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      businessName: fd.get("businessName") as string,
      category: fd.get("category") as string,
      subCategory: fd.get("subCategory") as string || undefined,
      description: fd.get("description") as string,
      district: fd.get("district") as string,
      state: "Andhra Pradesh",
      openTime: fd.get("openTime") as string,
      closeTime: fd.get("closeTime") as string,
      phone: fd.get("phone") as string,
      email: fd.get("email") as string || undefined,
      website: fd.get("website") as string || undefined,
      acceptsOnlinePayment: acceptsOnline,
      homeDelivery,
    };
    createBusiness.mutate({ data } as any, {
      onSuccess: (biz: any) => { toast({ title: "Business Registered! 🏪", description: "Your business is now live." }); setLocation(`/businesses/${biz.id}`); },
      onError: () => toast({ title: "Failed to register", variant: "destructive" }),
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-0 animate-in fade-in duration-500">
      <PageHeader title="Register Your Business" subtitle="List your business on LocalConnect and reach thousands of local customers." icon={<Store className="h-5 w-5" />} gradient="orange"
        action={<Link href="/businesses"><button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground font-medium"><ChevronLeft className="h-4 w-4" />Back</button></Link>}
      />

      <form onSubmit={handleSubmit} className="space-y-5">
        <FormSection title="Business Details">
          <Field label="Business Name" required><input required name="businessName" className={inp} placeholder="e.g. Suresh Rice Mill & Traders" /></Field>
          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Category" required>
              <select required name="category" className={sel}>
                {Object.entries(BUSINESS_CATEGORY_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </Field>
            <Field label="Sub-Category" hint="(optional)"><input name="subCategory" className={inp} placeholder="e.g. Wholesale Rice, Bakery" /></Field>
          </div>
          <Field label="Description" required hint="What do you sell? What makes you special?">
            <textarea required name="description" className={ta} rows={4} placeholder="Describe your business — products/services offered, years in business, specialities..." />
          </Field>
        </FormSection>

        <FormSection title="Location">
          <div className="grid md:grid-cols-2 gap-5">
            <Field label="District" required>
              <select required name="district" className={sel}>
                {AP_DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </Field>
            <Field label="Phone Number" required><input required type="tel" name="phone" className={inp} placeholder="+91 98765 43210" /></Field>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Email" hint="(optional)"><input type="email" name="email" className={inp} placeholder="business@example.com" /></Field>
            <Field label="Website" hint="(optional)"><input type="url" name="website" className={inp} placeholder="https://yourbusiness.com" /></Field>
          </div>
        </FormSection>

        <FormSection title="Business Hours">
          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Opening Time" required><input required type="time" name="openTime" className={inp} defaultValue="08:00" /></Field>
            <Field label="Closing Time" required><input required type="time" name="closeTime" className={inp} defaultValue="20:00" /></Field>
          </div>
          <div className="flex flex-col gap-3">
            <label className="flex items-center gap-3 p-4 bg-muted/40 border border-border rounded-xl cursor-pointer hover:bg-muted/60 transition-colors">
              <input type="checkbox" checked={acceptsOnline} onChange={e => setAcceptsOnline(e.target.checked)} className="w-4 h-4 rounded accent-primary" />
              <div><p className="text-sm font-semibold">Accepts Online Payment</p><p className="text-xs text-muted-foreground">UPI, PhonePe, Google Pay etc.</p></div>
            </label>
            <label className="flex items-center gap-3 p-4 bg-muted/40 border border-border rounded-xl cursor-pointer hover:bg-muted/60 transition-colors">
              <input type="checkbox" checked={homeDelivery} onChange={e => setHomeDelivery(e.target.checked)} className="w-4 h-4 rounded accent-primary" />
              <div><p className="text-sm font-semibold">Offers Home Delivery</p><p className="text-xs text-muted-foreground">Products can be delivered to customer's door</p></div>
            </label>
          </div>
        </FormSection>

        <div className="flex justify-end gap-3 pb-6">
          <Link href="/businesses"><Button type="button" variant="outline" className="rounded-xl">Cancel</Button></Link>
          <Button type="submit" size="lg" disabled={createBusiness.isPending} className="rounded-xl btn-glow px-8">
            {createBusiness.isPending ? "Registering..." : "Register Business"}
          </Button>
        </div>
      </form>
    </div>
  );
}
