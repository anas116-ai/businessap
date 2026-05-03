import { useCreateProperty } from "@workspace/api-client-react";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Building2, ChevronLeft, Plus, X } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { useState } from "react";

const inp = "w-full h-11 px-4 rounded-xl border border-border bg-background text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors";
const sel = "w-full h-11 px-4 rounded-xl border border-border bg-background text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors cursor-pointer";
const ta = "w-full px-4 py-3 rounded-xl border border-border bg-background text-sm font-medium placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none";

const COMMON_AMENITIES = ["WiFi", "Parking", "Power Backup", "Security", "CCTV", "Lift", "Gym", "Swimming Pool", "Garden", "AC Rooms", "Meals Included", "Laundry", "Water Supply 24/7", "Electricity 24/7", "Borewell", "Solar Power"];
const AP_DISTRICTS = ["Guntur", "Narasaraopet", "Palnadu", "Bapatla", "Krishna", "NTR", "Eluru", "West Godavari", "East Godavari", "Kakinada", "Visakhapatnam", "Kurnool", "Nandyal", "Prakasam", "SPSR Nellore", "YSR Kadapa", "Tirupati", "Chittoor"];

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
      <label className="text-sm font-semibold">{label}{required && <span className="text-red-500 ml-0.5">*</span>}{hint && <span className="text-muted-foreground font-normal text-xs ml-1">{hint}</span>}</label>
      {children}
    </div>
  );
}

export function PropertyList() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const createProperty = useCreateProperty();
  const [amenities, setAmenities] = useState<string[]>([]);
  const [isNegotiable, setIsNegotiable] = useState(false);
  const [isFurnished, setIsFurnished] = useState(false);
  const [customAmenity, setCustomAmenity] = useState("");

  const toggleAmenity = (a: string) => setAmenities(prev => prev.includes(a) ? prev.filter(x => x !== a) : [...prev, a]);
  const addCustom = () => { const a = customAmenity.trim(); if (a && !amenities.includes(a)) { setAmenities([...amenities, a]); setCustomAmenity(""); } };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      title: fd.get("title") as string,
      propertyType: fd.get("propertyType") as string,
      listingType: fd.get("listingType") as string,
      price: Number(fd.get("price")),
      address: fd.get("address") as string,
      district: fd.get("district") as string,
      state: "Andhra Pradesh",
      bedrooms: fd.get("bedrooms") ? Number(fd.get("bedrooms")) : undefined,
      bathrooms: fd.get("bathrooms") ? Number(fd.get("bathrooms")) : undefined,
      areaSqft: fd.get("areaSqft") ? Number(fd.get("areaSqft")) : undefined,
      description: fd.get("description") as string,
      amenities,
      isNegotiable,
      isFurnished,
      contactName: fd.get("contactName") as string,
      contactPhone: fd.get("contactPhone") as string,
    };
    createProperty.mutate({ data } as any, {
      onSuccess: (prop: any) => { toast({ title: "Property Listed! 🏠", description: "Your property is now live." }); setLocation(`/properties/${prop.id}`); },
      onError: () => toast({ title: "Failed to list property", variant: "destructive" }),
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-0 animate-in fade-in duration-500">
      <PageHeader title="List Your Property" subtitle="Reach local buyers and tenants — rent, sale, PG, and commercial spaces." icon={<Building2 className="h-5 w-5" />} gradient="indigo"
        action={<Link href="/properties"><button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground font-medium"><ChevronLeft className="h-4 w-4" />Back</button></Link>}
      />

      <form onSubmit={handleSubmit} className="space-y-5">
        <FormSection title="Property Details">
          <Field label="Listing Title" required><input required name="title" className={inp} placeholder="e.g. 2BHK Flat for Rent near Bus Stand" /></Field>
          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Property Type" required>
              <select required name="propertyType" className={sel}>
                <option value="HOUSE">House</option>
                <option value="APARTMENT">Apartment / Flat</option>
                <option value="PG_HOSTEL">PG / Hostel</option>
                <option value="ROOM">Single Room</option>
                <option value="SHOP">Shop / Showroom</option>
                <option value="OFFICE">Office Space</option>
                <option value="WAREHOUSE">Warehouse / Godown</option>
                <option value="LAND">Land / Plot</option>
                <option value="FARM">Farm / Agriculture Land</option>
              </select>
            </Field>
            <Field label="Listing Type" required>
              <select required name="listingType" className={sel}>
                <option value="RENT">For Rent</option>
                <option value="SALE">For Sale</option>
                <option value="LEASE">For Lease</option>
                <option value="PG">PG Accommodation</option>
              </select>
            </Field>
          </div>
          <Field label="Description" required>
            <textarea required name="description" className={ta} rows={3} placeholder="Describe the property — surroundings, nearby landmarks, why it's a great choice..." />
          </Field>
        </FormSection>

        <FormSection title="Location">
          <Field label="Full Address" required>
            <input required name="address" className={inp} placeholder="e.g. Plot 12, Srinagar Colony, Near Bus Stand, Narasaraopet" />
          </Field>
          <Field label="District" required>
            <select required name="district" className={sel}>
              {AP_DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </Field>
        </FormSection>

        <FormSection title="Specifications">
          <div className="grid grid-cols-3 gap-4">
            <Field label="Bedrooms" hint="(if applicable)"><input type="number" name="bedrooms" className={inp} placeholder="2" min={0} /></Field>
            <Field label="Bathrooms" hint="(if applicable)"><input type="number" name="bathrooms" className={inp} placeholder="1" min={0} /></Field>
            <Field label="Area (sqft)" hint="(if applicable)"><input type="number" name="areaSqft" className={inp} placeholder="850" min={1} /></Field>
          </div>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={isNegotiable} onChange={e => setIsNegotiable(e.target.checked)} className="w-4 h-4 rounded accent-primary" /><span className="text-sm font-medium">Price Negotiable</span></label>
            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={isFurnished} onChange={e => setIsFurnished(e.target.checked)} className="w-4 h-4 rounded accent-primary" /><span className="text-sm font-medium">Furnished</span></label>
          </div>
        </FormSection>

        <FormSection title="Price">
          <Field label="Price (₹)" required hint="For rent: monthly amount. For sale: total price.">
            <input required type="number" name="price" className={inp} placeholder="e.g. 8000" min={1} />
          </Field>
        </FormSection>

        <FormSection title="Amenities">
          <div className="flex flex-wrap gap-2">
            {COMMON_AMENITIES.map(a => (
              <button key={a} type="button" onClick={() => toggleAmenity(a)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all ${amenities.includes(a) ? "bg-primary text-white border-primary" : "bg-muted border-border text-muted-foreground hover:border-primary/40"}`}>
                {a}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input className={inp} value={customAmenity} onChange={e => setCustomAmenity(e.target.value)} placeholder="Add custom amenity..."
              onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); addCustom(); } }} />
            <Button type="button" variant="outline" onClick={addCustom} className="rounded-xl shrink-0"><Plus className="h-4 w-4" /></Button>
          </div>
        </FormSection>

        <FormSection title="Owner Contact">
          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Contact Name" required><input required name="contactName" className={inp} placeholder="Your name" /></Field>
            <Field label="Phone Number" required><input required type="tel" name="contactPhone" className={inp} placeholder="+91 98765 43210" /></Field>
          </div>
        </FormSection>

        <div className="flex justify-end gap-3 pb-6">
          <Link href="/properties"><Button type="button" variant="outline" className="rounded-xl">Cancel</Button></Link>
          <Button type="submit" size="lg" disabled={createProperty.isPending} className="rounded-xl btn-glow px-8">
            {createProperty.isPending ? "Listing..." : "List Property"}
          </Button>
        </div>
      </form>
    </div>
  );
}
