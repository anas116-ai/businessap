import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiGet, apiDelete } from "@/lib/api";
import { Bookmark, Trash2, Briefcase, Store, ShoppingBag, Wrench, Building2, CalendarDays } from "lucide-react";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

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
      <div>
        <h1 className="text-3xl font-bold font-display flex items-center gap-2">
          <Bookmark className="h-7 w-7 text-primary" />
          Saved Items
        </h1>
        <p className="text-muted-foreground mt-1">Your bookmarked jobs, businesses, products, and more.</p>
      </div>

      {isLoading && (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 bg-muted rounded-xl animate-pulse" />
          ))}
        </div>
      )}

      {!isLoading && bookmarks.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Bookmark className="h-16 w-16 text-muted-foreground/30 mb-4" />
          <h2 className="text-xl font-bold mb-2">No saved items yet</h2>
          <p className="text-muted-foreground mb-6 max-w-sm">
            Tap the bookmark icon on any job, product, service, or property to save it here.
          </p>
          <Link href="/jobs">
            <Button>Browse Jobs</Button>
          </Link>
        </div>
      )}

      {!isLoading && grouped.map(([type, items]) => {
        const config = TYPE_CONFIG[type];
        if (!config) return null;
        const Icon = config.icon;
        return (
          <div key={type}>
            <h2 className="text-base font-bold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
              <Icon className="h-4 w-4" />
              {config.label}s ({items.length})
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              {items.map((bm) => (
                <div key={bm.id} className="bg-card border rounded-xl p-4 flex items-center gap-3 hover:border-primary/40 transition-colors group">
                  <span className={`p-2.5 rounded-xl ${config.color} shrink-0`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <Link href={config.href(bm.referenceId)}>
                      <p className="font-semibold text-sm group-hover:text-primary transition-colors line-clamp-1 cursor-pointer">
                        {bm.title}
                      </p>
                    </Link>
                    {bm.description && (
                      <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">{bm.description}</p>
                    )}
                    <p className="text-xs text-muted-foreground/60 mt-1">
                      Saved {new Date(bm.createdAt).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                  <button
                    onClick={() => remove.mutate(bm.referenceId)}
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors shrink-0"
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
  );
}
