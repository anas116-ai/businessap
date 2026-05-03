import { useState, useRef, useEffect } from "react";
import { Search, X, Briefcase, Store, ShoppingBag, Wrench, Building2, CalendarDays } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { apiGet } from "@/lib/api";
import { useLocation } from "wouter";
import { cn } from "@/lib/utils";

interface SearchResult {
  id: string;
  type: "job" | "business" | "product" | "service" | "property" | "event";
  title: string;
  subtitle: string;
  link: string;
}

const TYPE_ICON: Record<string, React.ComponentType<{ className?: string }>> = {
  job: Briefcase,
  business: Store,
  product: ShoppingBag,
  service: Wrench,
  property: Building2,
  event: CalendarDays,
};

const TYPE_COLOR: Record<string, string> = {
  job: "text-blue-500 bg-blue-500/10",
  business: "text-orange-500 bg-orange-500/10",
  product: "text-green-500 bg-green-500/10",
  service: "text-purple-500 bg-purple-500/10",
  property: "text-indigo-500 bg-indigo-500/10",
  event: "text-pink-500 bg-pink-500/10",
};

export function GlobalSearch({ onClose }: { onClose?: () => void }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [, navigate] = useLocation();

  const { data } = useQuery<{ results: SearchResult[] }>({
    queryKey: ["search", query],
    queryFn: () => apiGet(`/search?q=${encodeURIComponent(query)}&limit=5`),
    enabled: query.trim().length >= 2,
    staleTime: 10000,
  });

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const results = data?.results ?? [];

  const goTo = (link: string) => {
    navigate(link);
    setQuery("");
    setOpen(false);
    onClose?.();
  };

  return (
    <div className="relative flex-1 max-w-md">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          placeholder="Search jobs, businesses, products… (Ctrl+K)"
          className="w-full pl-9 pr-10 py-2 text-sm rounded-xl border bg-background/80 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all placeholder:text-muted-foreground/60"
        />
        {query && (
          <button
            onClick={() => { setQuery(""); setOpen(false); }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {open && query.trim().length >= 2 && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute top-12 left-0 right-0 z-50 bg-card border rounded-2xl shadow-xl overflow-hidden">
            {results.length === 0 ? (
              <div className="py-8 text-center text-sm text-muted-foreground">
                No results for "<span className="font-medium">{query}</span>"
              </div>
            ) : (
              <div className="divide-y divide-border">
                {results.map((r) => {
                  const Icon = TYPE_ICON[r.type] ?? Search;
                  const color = TYPE_COLOR[r.type] ?? "text-primary bg-primary/10";
                  return (
                    <button
                      key={r.id}
                      onClick={() => goTo(r.link)}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/60 transition-colors text-left"
                    >
                      <span className={cn("p-1.5 rounded-lg", color)}>
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium line-clamp-1">{r.title}</p>
                        <p className="text-xs text-muted-foreground capitalize line-clamp-1">
                          {r.type} · {r.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
