import { useGetService, useBookService, useCreateReview } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import { Wrench, Star, MapPin, IndianRupee, MessageCircle, Phone, ChevronLeft, Clock, Share2, CalendarDays, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { BookmarkButton } from "@/components/BookmarkButton";
import { SERVICE_CATEGORY_LABELS, label } from "@/lib/categoryLabels";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiGet } from "@/lib/api";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const inputCls = "w-full h-11 px-4 rounded-xl border border-border bg-background text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors";
const textareaCls = "w-full px-4 py-3 rounded-xl border border-border bg-background text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none min-h-[90px]";
const selectCls = "w-full h-11 px-4 rounded-xl border border-border bg-background text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors";

const LOCATION_LABEL: Record<string, string> = {
  AT_HOME: "Home Visit", AT_SHOP: "At Shop", BOTH: "Home Visit & At Shop", ONLINE: "Online",
};

const TIME_SLOTS = ["8:00 AM - 10:00 AM", "10:00 AM - 12:00 PM", "12:00 PM - 2:00 PM", "2:00 PM - 4:00 PM", "4:00 PM - 6:00 PM", "6:00 PM - 8:00 PM"];

function StarPicker({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <button key={s} type="button" onClick={() => onChange(s)} onMouseEnter={() => setHover(s)} onMouseLeave={() => setHover(0)}
          className={cn("text-2xl transition-colors", s <= (hover || value) ? "text-amber-400" : "text-muted-foreground/20")}>★</button>
      ))}
    </div>
  );
}

export function ServiceDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: service, isLoading } = useGetService(id!, { query: { enabled: !!id, queryKey: ["/api/services", id] } });
  const { currentUser } = useAuth();
  const { toast } = useToast();
  const qc = useQueryClient();
  const bookService = useBookService();
  const createReview = useCreateReview();

  const [bookOpen, setBookOpen] = useState(false);
  const [bookDate, setBookDate] = useState("");
  const [bookSlot, setBookSlot] = useState(TIME_SLOTS[0]);
  const [bookAddress, setBookAddress] = useState(currentUser?.district ?? "");
  const [bookNotes, setBookNotes] = useState("");
  const [booked, setBooked] = useState(false);
  const [activeTab, setActiveTab] = useState<"about" | "reviews">("about");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState("");

  const { data: reviewsData } = useQuery({
    queryKey: ["reviews", id],
    queryFn: () => apiGet(`/reviews/${id}`),
    enabled: !!id,
  });
  const reviews: any[] = (reviewsData as any)?.reviews ?? [];

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto space-y-4 animate-pulse">
        <div className="h-10 bg-muted rounded-xl w-40" />
        <div className="h-64 bg-muted rounded-2xl" />
      </div>
    );
  }
  if (!service) return <div className="text-center py-20"><p className="font-display font-bold text-muted-foreground">Service not found</p></div>;

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) { toast({ title: "Please log in to book", variant: "destructive" }); return; }
    bookService.mutate(
      { data: { bookingDate: bookDate, timeSlot: bookSlot, address: bookAddress, notes: bookNotes } } as any,
      {
        onSuccess: () => { setBooked(true); setBookOpen(false); toast({ title: "Booking Confirmed! 📅", description: "The service provider will confirm shortly." }); },
        onError: () => toast({ title: "Could not book service", variant: "destructive" }),
      }
    );
  };

  const handleReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) { toast({ title: "Please log in to review", variant: "destructive" }); return; }
    createReview.mutate(
      { data: { referenceType: "SERVICE", referenceId: service.id, rating: reviewRating, text: reviewText } } as any,
      {
        onSuccess: () => { setReviewText(""); setReviewRating(5); qc.invalidateQueries({ queryKey: ["reviews", id] }); toast({ title: "Review submitted!" }); },
        onError: () => toast({ title: "Could not submit review", variant: "destructive" }),
      }
    );
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Link href="/services">
        <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors font-medium group">
          <ChevronLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />Back to Services
        </button>
      </Link>

      {/* Hero card */}
      <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <span className="inline-block text-xs font-bold bg-violet-500/10 text-violet-700 px-2.5 py-1 rounded-lg mb-3">
              {label(SERVICE_CATEGORY_LABELS, service.category ?? "")}
            </span>
            <h1 className="text-2xl md:text-3xl font-display font-bold tracking-tight mb-2">{service.title}</h1>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl overflow-hidden bg-violet-500/10 flex items-center justify-center shrink-0">
                {service.providerImage ? <img src={service.providerImage} alt={service.providerName} className="w-full h-full object-cover" /> : <Wrench className="h-4 w-4 text-violet-500" />}
              </div>
              <div>
                <p className="font-semibold text-sm">{service.providerName}</p>
                <p className="text-xs text-muted-foreground">{LOCATION_LABEL[service.locationType ?? ""] ?? service.locationType}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {service.rating > 0 && (
                <div className="flex items-center gap-1.5 bg-amber-500/10 text-amber-700 text-sm font-bold px-2.5 py-1 rounded-xl">
                  <Star className="w-3.5 h-3.5 fill-current" />{service.rating.toFixed(1)}
                </div>
              )}
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                {LOCATION_LABEL[service.locationType ?? ""] ?? service.locationType}
              </div>
              {service.price && (
                <div className="flex items-center font-bold text-primary text-sm">
                  <IndianRupee className="h-3.5 w-3.5" />{service.price.toLocaleString("en-IN")} onwards
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-3 md:w-52 shrink-0">
            {booked ? (
              <div className="flex items-center justify-center gap-2 bg-emerald-500/10 text-emerald-700 py-3 rounded-xl font-semibold text-sm">
                <CheckCircle2 className="h-5 w-5" />Booking Submitted!
              </div>
            ) : (
              <Button className="rounded-xl h-11 btn-glow" onClick={() => { if (!currentUser) { toast({ title: "Please log in", variant: "destructive" }); return; } setBookOpen(true); }}>
                <CalendarDays className="h-4 w-4 mr-2" />Book Service
              </Button>
            )}
            <a href="tel:" className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-border text-sm font-semibold hover:bg-muted transition-colors">
              <Phone className="h-4 w-4" />Call Provider
            </a>
            <a href={`https://wa.me/?text=${encodeURIComponent(`Hi, I need "${service.title}" — found on LocalConnect`)}`} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 transition-colors text-sm font-semibold">
              <MessageCircle className="h-4 w-4" />WhatsApp
            </a>
            <div className="flex gap-2">
              <BookmarkButton type="SERVICE" referenceId={service.id} title={service.title} description={label(SERVICE_CATEGORY_LABELS, service.category ?? "")} className="flex-1 justify-center" />
              <button className="p-2.5 rounded-xl border border-border text-muted-foreground hover:bg-muted transition-colors" onClick={() => navigator.share?.({ title: service.title, url: window.location.href })}>
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-muted rounded-xl w-fit">
        {(["about", "reviews"] as const).map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={cn("px-5 py-2 rounded-lg text-sm font-semibold transition-all capitalize", activeTab === tab ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground")}>
            {tab} {tab === "reviews" && reviews.length > 0 ? `(${reviews.length})` : ""}
          </button>
        ))}
      </div>

      {activeTab === "about" ? (
        <div className="bg-card border border-border rounded-2xl p-6">
          <h2 className="font-display font-bold text-lg mb-4">About this Service</h2>
          <p className="text-muted-foreground leading-relaxed text-sm whitespace-pre-wrap">{service.description || "No description provided."}</p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="bg-muted/30 border border-border rounded-2xl p-6">
            <h3 className="font-display font-bold mb-4">Leave a Review</h3>
            <form onSubmit={handleReview} className="space-y-4">
              <div><label className="text-sm font-semibold block mb-2">Rating</label><StarPicker value={reviewRating} onChange={setReviewRating} /></div>
              <div><label className="text-sm font-semibold block mb-1.5">Review</label>
                <textarea className={textareaCls} value={reviewText} onChange={e => setReviewText(e.target.value)} placeholder="Describe the service quality..." required /></div>
              <Button type="submit" disabled={createReview.isPending} className="rounded-xl">{createReview.isPending ? "Submitting..." : "Submit Review"}</Button>
            </form>
          </div>
          {reviews.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground"><Star className="h-10 w-10 mx-auto mb-3 opacity-20" /><p className="font-medium">No reviews yet</p></div>
          ) : reviews.map((r: any) => (
            <div key={r.id} className="bg-card border border-border rounded-2xl p-5">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-violet-500/10 flex items-center justify-center font-bold text-violet-500 text-sm shrink-0">{r.reviewerName?.charAt(0) ?? "U"}</div>
                  <div><p className="font-semibold text-sm">{r.reviewerName ?? "Anonymous"}</p><p className="text-xs text-muted-foreground">{r.createdAt ? new Date(r.createdAt).toLocaleDateString("en-IN") : ""}</p></div>
                </div>
                <div className="flex gap-0.5">{[1,2,3,4,5].map(s => <span key={s} className={cn("text-base", s <= (r.rating ?? 0) ? "text-amber-400" : "text-muted-foreground/20")}>★</span>)}</div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{r.text}</p>
            </div>
          ))}
        </div>
      )}

      {/* Booking modal */}
      <Dialog open={bookOpen} onOpenChange={setBookOpen}>
        <DialogContent className="max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">Book — {service.title}</DialogTitle>
            <p className="text-sm text-muted-foreground">by {service.providerName}</p>
          </DialogHeader>
          <form onSubmit={handleBook} className="space-y-4 pt-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold">Date</label>
                <input type="date" className={inputCls} value={bookDate} onChange={e => setBookDate(e.target.value)} min={new Date().toISOString().split("T")[0]} required />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold">Time Slot</label>
                <select className={selectCls} value={bookSlot} onChange={e => setBookSlot(e.target.value)} required>
                  {TIME_SLOTS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-semibold">Your Address</label>
              <input className={inputCls} value={bookAddress} onChange={e => setBookAddress(e.target.value)} placeholder="Enter your full address" required />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-semibold">Additional Notes <span className="text-muted-foreground font-normal">(optional)</span></label>
              <textarea className={textareaCls} value={bookNotes} onChange={e => setBookNotes(e.target.value)} placeholder="Describe the issue or your requirements..." />
            </div>
            <DialogFooter className="gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setBookOpen(false)} className="rounded-xl">Cancel</Button>
              <Button type="submit" disabled={bookService.isPending} className="rounded-xl btn-glow">
                {bookService.isPending ? "Booking..." : "Confirm Booking"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
