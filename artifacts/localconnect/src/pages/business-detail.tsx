import { useGetBusiness, useCreateReview } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import { Store, MapPin, Star, Clock, CheckCircle2, Phone, MessageCircle, Globe, ChevronLeft, Share2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookmarkButton } from "@/components/BookmarkButton";
import { BUSINESS_CATEGORY_LABELS, label } from "@/lib/categoryLabels";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiGet } from "@/lib/api";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const textareaCls = "w-full px-4 py-3 rounded-xl border border-border bg-background text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none min-h-[100px]";

function StarPicker({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <button key={s} type="button" onClick={() => onChange(s)} onMouseEnter={() => setHover(s)} onMouseLeave={() => setHover(0)}
          className={cn("text-2xl transition-colors", s <= (hover || value) ? "text-amber-400" : "text-muted-foreground/20")}>
          ★
        </button>
      ))}
    </div>
  );
}

export function BusinessDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: business, isLoading } = useGetBusiness(id!, { query: { enabled: !!id, queryKey: ["/api/businesses", id] } });
  const { currentUser } = useAuth();
  const { toast } = useToast();
  const qc = useQueryClient();
  const createReview = useCreateReview();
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
        <div className="grid md:grid-cols-3 gap-4"><div className="h-64 bg-muted rounded-2xl md:col-span-2" /><div className="h-64 bg-muted rounded-2xl" /></div>
      </div>
    );
  }
  if (!business) return <div className="text-center py-20"><p className="font-display font-bold text-muted-foreground">Business not found</p></div>;

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) { toast({ title: "Please log in to leave a review", variant: "destructive" }); return; }
    createReview.mutate(
      { data: { referenceType: "BUSINESS", referenceId: business.id, rating: reviewRating, text: reviewText } } as any,
      {
        onSuccess: () => {
          setReviewText("");
          setReviewRating(5);
          qc.invalidateQueries({ queryKey: ["reviews", id] });
          toast({ title: "Review submitted! Thank you." });
        },
        onError: () => toast({ title: "Could not submit review", variant: "destructive" }),
      }
    );
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Link href="/businesses">
        <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors font-medium group">
          <ChevronLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />Back to Businesses
        </button>
      </Link>

      {/* Cover + Header */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="h-52 md:h-64 relative">
          {business.coverImageUrl ? (
            <img src={business.coverImageUrl} alt={business.businessName} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-orange-500/10 to-amber-400/5 flex items-center justify-center">
              <Store className="w-20 h-20 text-primary/10" />
            </div>
          )}
          <div className="absolute top-4 right-4 flex gap-2">
            {business.isOpen
              ? <span className="flex items-center gap-1 bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow"><span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />Open Now</span>
              : <span className="bg-black/50 text-white/80 text-xs font-medium px-3 py-1.5 rounded-full backdrop-blur-sm">Closed</span>
            }
          </div>
        </div>

        <div className="px-6 md:px-8 pb-8 relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 -mt-10 md:-mt-12 mb-6">
            <div className="flex items-end gap-4">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-card border-4 border-card shadow-md flex items-center justify-center overflow-hidden shrink-0">
                {business.logoUrl ? <img src={business.logoUrl} alt="Logo" className="w-full h-full object-cover" /> : <Store className="w-10 h-10 text-primary" />}
              </div>
              <div className="mb-2">
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-2xl md:text-3xl font-display font-bold tracking-tight">{business.businessName}</h1>
                  {business.isVerified && <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />}
                </div>
                <p className="text-sm text-muted-foreground font-medium">{label(BUSINESS_CATEGORY_LABELS, business.category ?? "")}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 md:mb-2">
              <div className="flex items-center gap-1.5 bg-amber-500/10 text-amber-700 px-3 py-1.5 rounded-xl font-bold text-sm">
                <Star className="w-4 h-4 fill-current" />{typeof business.rating === "number" ? business.rating.toFixed(1) : "—"}
                <span className="text-amber-700/60 font-normal text-xs">({business.totalReviews})</span>
              </div>
              <BookmarkButton type="BUSINESS" referenceId={business.id} title={business.businessName} description={label(BUSINESS_CATEGORY_LABELS, business.category ?? "")} />
              <button className="p-2 rounded-xl border border-border text-muted-foreground hover:text-foreground hover:bg-muted transition-colors" onClick={() => navigator.share?.({ title: business.businessName, url: window.location.href })}>
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 p-1 bg-muted rounded-xl w-fit mb-6">
            {(["about", "reviews"] as const).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={cn("px-5 py-2 rounded-lg text-sm font-semibold transition-all capitalize",
                  activeTab === tab ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                )}>{tab}</button>
            ))}
          </div>

          {activeTab === "about" ? (
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-6">
                <section>
                  <h2 className="font-display font-bold text-lg mb-3">About</h2>
                  <p className="text-muted-foreground leading-relaxed text-sm">{business.description || "No description available."}</p>
                </section>
                {business.openTime && (
                  <section>
                    <h2 className="font-display font-bold text-lg mb-3">Business Hours</h2>
                    <div className="flex items-center gap-3 text-sm">
                      <Clock className="h-4 w-4 text-primary shrink-0" />
                      <span className="font-medium">{business.openTime} – {business.closeTime}</span>
                      <span className={cn("ml-2 text-xs font-bold px-2 py-0.5 rounded-full", business.isOpen ? "bg-emerald-500/10 text-emerald-700" : "bg-muted text-muted-foreground")}>
                        {business.isOpen ? "Open" : "Closed"}
                      </span>
                    </div>
                  </section>
                )}
              </div>
              <div>
                <div className="bg-muted/30 border border-border rounded-2xl p-5 space-y-4">
                  <h3 className="font-display font-bold">Contact</h3>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary shrink-0" />
                    <span>{business.district}, {business.state}</span>
                  </div>
                  {(business as any).website && (
                    <a href={(business as any).website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-primary hover:underline">
                      <Globe className="h-4 w-4 shrink-0" />{(business as any).website}
                    </a>
                  )}
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    <a href="tel:" className="flex items-center justify-center gap-1.5 text-xs font-semibold py-2.5 rounded-xl border border-border hover:bg-muted transition-colors">
                      <Phone className="h-3.5 w-3.5" />Call
                    </a>
                    <a href={`https://wa.me/?text=${encodeURIComponent(`Hi, I found ${business.businessName} on LocalConnect`)}`} target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1.5 text-xs font-semibold py-2.5 rounded-xl bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 transition-colors">
                      <MessageCircle className="h-3.5 w-3.5" />WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Write review */}
              <div className="bg-muted/30 border border-border rounded-2xl p-6">
                <h3 className="font-display font-bold mb-4">Leave a Review</h3>
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold block mb-2">Your Rating</label>
                    <StarPicker value={reviewRating} onChange={setReviewRating} />
                  </div>
                  <div>
                    <label className="text-sm font-semibold block mb-1.5">Your Review</label>
                    <textarea className={textareaCls} value={reviewText} onChange={e => setReviewText(e.target.value)} placeholder="Share your experience with this business..." required />
                  </div>
                  <Button type="submit" disabled={createReview.isPending} className="rounded-xl">
                    {createReview.isPending ? "Submitting..." : "Submit Review"}
                  </Button>
                </form>
              </div>

              {/* Reviews list */}
              <div className="space-y-4">
                {reviews.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Star className="h-10 w-10 mx-auto mb-3 opacity-20" />
                    <p className="font-medium">No reviews yet — be the first!</p>
                  </div>
                ) : reviews.map((r: any) => (
                  <div key={r.id} className="bg-card border border-border rounded-2xl p-5">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center font-bold text-primary text-sm shrink-0">
                          {r.reviewerName?.charAt(0) ?? "U"}
                        </div>
                        <div>
                          <p className="font-semibold text-sm">{r.reviewerName ?? "Anonymous"}</p>
                          <p className="text-xs text-muted-foreground">{r.createdAt ? new Date(r.createdAt).toLocaleDateString("en-IN") : ""}</p>
                        </div>
                      </div>
                      <div className="flex gap-0.5">
                        {[1,2,3,4,5].map(s => <span key={s} className={cn("text-base", s <= (r.rating ?? 0) ? "text-amber-400" : "text-muted-foreground/20")}>★</span>)}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
