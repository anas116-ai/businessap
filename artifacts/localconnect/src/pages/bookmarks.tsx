import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiGet, apiDelete } from "@/lib/api";
import { Bookmark, Trash2, Briefcase, Store, ShoppingBag, Wrench, Building2, CalendarDays } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/PageHeader";

interface BookmarkItem {
  id: string;
  type: "JOB" | "PRODUCT" | "SERVICE" | "PROPERTY" | "BUSINESS" | "EVENT";
  referenceId: string;
  title: string;
  description: string | null;
  createdAt: string;
}

const TYPE_CONFIG: Record<string, { icon: React.ComponentType<{ className?: string }>; color: string; href: (id: string) => string; label: string }> = {
  JOB: { icon: Briefcase, color: "bg-blue-500/10 text-blue-600", href: (id) => `/jobs/${id}`, label: "Job" },
  BUSINESS: { icon: Store, color: "bg-orange-500/10 text-orange-600", href: (id) => `/businesses/${id}`, label: "Business" },
  PRODUCT: { icon: ShoppingBag, color: "bg-green-500/10 text-green-600", href: (id) => `/products/${id}`, label: "Product" },
  SERVICE: { icon: Wrench, color: "bg-purple-500/10 text-purple-600", href: (id) => `/services/${id}`, label: "Service" },
  PROPERTY: { icon: Building2, color: "bg-indigo-500/10 text-indigo-600", href: (id) => `/properties/${id}`, label: "Property" },
  EVENT: { icon: CalendarDays, color: "bg-pink-500/10 text-pink-600", href: (id) => `/events/${id}`, label: "Event" },
};

export function Bookmarks() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery<{ bookmarks: BookmarkItem[] }>({
    queryKey: ["bookmarks"],
    queryFn: () => apiGet("/bookmarks"),
  });

  const remove = useMutation({
    mutationFn: (referenceId: string) => apiDelete(`/bookmarks/${referenceId}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["bookmarks"] }),
  });

  const bookmarks = data?.bookmarks ?? [];
  const grouped = Object.entries(
    bookmarks.reduce<Record<string, BookmarkItem[]>>((acc, b) => {
      acc[b.type] = [...(acc[b.type] ?? []), b];
      return acc;
    }, {})
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader
        title="Saved Items"
        subtitle="Your bookmarked jobs, businesses, products, and more — all in one place."
        icon={<Bookmark className="h-5 w-5" />}
        gradient="orange"
      />

      {isLoading && (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => <div key={i} className="h-20 bg-muted rounded-2xl animate-pulse" />)}
        </div>
      )}

      {!isLoading && bookmarks.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 text-center border border-dashed border-border rounded-2xl bg-muted/10">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
            <Bookmark className="h-8 w-8 text-primary/50" />
          </div>
          <h2 className="text-xl font-display font-bold mb-2">No saved items yet</h2>
          <p className="text-muted-foreground mb-6 max-w-xs text-sm">
            Tap the bookmark icon on any job, product, service, or property to save it here.
          </p>
          <Link href="/jobs"><Button className="rounded-xl">Browse Jobs</Button></Link>
        </div>
      )}

      {!isLoading && grouped.length > 0 && (
        <div className="space-y-8 max-w-4xl">
          {/* Summary bar */}
          <div className="flex flex-wrap gap-2">
            {grouped.map(([type, items]) => {
              const config = TYPE_CONFIG[type];
              if (!config) return null;
              const Icon = config.icon;
              return (
                <div key={type} className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${config.color}`}>
                  <Icon className="h-3 w-3" />{config.label}s: {items.length}
                </div>
              );
            })}
            <div className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-muted text-muted-foreground ml-auto">
              Total: {bookmarks.length}
            </div>
          </div>

          {grouped.map(([type, items]) => {
            const config = TYPE_CONFIG[type];
            if (!config) return null;
            const Icon = config.icon;
            return (
              <div key={type}>
                <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-3 flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5" />{config.label}s <span className="text-muted-foreground/50">({items.length})</span>
                </h2>
                <div className="grid gap-3 md:grid-cols-2">
                  {items.map((bm) => (
                    <div key={bm.id} className="bg-card border border-border rounded-2xl p-4 flex items-center gap-3 hover:border-primary/30 hover:shadow-sm transition-all group">
                      <span className={`p-2.5 rounded-xl shrink-0 ${config.color}`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="flex-1 min-w-0">
                        <Link href={config.href(bm.referenceId)}>
                          <p className="font-display font-semibold text-sm group-hover:text-primary transition-colors line-clamp-1 cursor-pointer">
                            {bm.title}
                          </p>
                        </Link>
                        {bm.description && (
                          <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">{bm.description}</p>
                        )}
                        <p className="text-[10px] text-muted-foreground/50 mt-1">
                          Saved {new Date(bm.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                        </p>
                      </div>
                      <button
                        onClick={(e) => { e.stopPropagation(); remove.mutate(bm.referenceId); }}
                        className="p-2 rounded-xl text-muted-foreground/50 hover:text-destructive hover:bg-destructive/10 transition-colors shrink-0"
                        title="Remove bookmark"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
