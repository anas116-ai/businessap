import { useListAnnouncements } from "@workspace/api-client-react";
import { Bell, Megaphone, AlertTriangle, Info, Pin, Landmark, Shield, MessageSquare } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";
import { useState, useMemo } from "react";

const CATEGORY_CONFIG: Record<string, { icon: React.ComponentType<{ className?: string }>; color: string; bg: string; label: string; emoji: string }> = {
  EMERGENCY: { icon: AlertTriangle, color: "text-red-600", bg: "bg-red-500/10 border-red-500/20", label: "Emergency", emoji: "🚨" },
  GOVERNMENT: { icon: Landmark, color: "text-blue-600", bg: "bg-blue-500/10 border-blue-500/20", label: "Government", emoji: "🏛️" },
  GENERAL: { icon: Info, color: "text-primary", bg: "bg-primary/8 border-primary/15", label: "General", emoji: "📢" },
  COMMUNITY: { icon: Megaphone, color: "text-violet-600", bg: "bg-violet-500/10 border-violet-500/20", label: "Community", emoji: "🤝" },
};

function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick}
      className={cn("h-8 px-3.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0",
        active ? "bg-primary text-white shadow-sm" : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
      )}>
      {label}
    </button>
  );
}

export function Announcements() {
  const { data, isLoading } = useListAnnouncements();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const allAnnouncements = useMemo(() => data?.announcements ?? [], [data?.announcements]);

  const filtered = useMemo(() => {
    if (!activeCategory) return allAnnouncements;
    return allAnnouncements.filter(a => (a.category?.toUpperCase() ?? "GENERAL") === activeCategory);
  }, [allAnnouncements, activeCategory]);

  const stats = useMemo(() => {
    const pinned = allAnnouncements.filter(a => a.isPinned).length;
    const emergency = allAnnouncements.filter(a => a.category?.toUpperCase() === "EMERGENCY").length;
    return { pinned, emergency };
  }, [allAnnouncements]);

  const categoryCounts = useMemo(() => {
    return allAnnouncements.reduce<Record<string, number>>((acc, a) => {
      const cat = a.category?.toUpperCase() ?? "GENERAL";
      acc[cat] = (acc[cat] || 0) + 1;
      return acc;
    }, {});
  }, [allAnnouncements]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-3xl">
      <PageHeader
        title="Notice Board"
        subtitle="Important community updates, government notices and local announcements."
        icon={<Bell className="h-5 w-5" />}
        gradient="teal"
      />

      {/* Stats strip */}
      {!isLoading && allAnnouncements.length > 0 && (
        <div className="grid grid-cols-3 divide-x divide-border/60 bg-card border border-border/80 rounded-2xl overflow-hidden shadow-sm">
          {[
            { icon: Bell, label: "Total Notices", value: allAnnouncements.length, color: "text-teal-500", bg: "bg-teal-500/8" },
            { icon: Pin, label: "Pinned", value: stats.pinned, color: "text-primary", bg: "bg-primary/8" },
            { icon: AlertTriangle, label: "Emergency", value: stats.emergency, color: "text-red-500", bg: "bg-red-500/8" },
          ].map(item => (
            <div key={item.label} className="flex flex-col items-center gap-1 py-4 px-3">
              <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center mb-1", item.bg)}>
                <item.icon className={cn("h-4 w-4", item.color)} />
              </div>
              <span className="text-2xl font-display font-bold">{item.value}</span>
              <span className="text-xs text-muted-foreground font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Category filter */}
      {!isLoading && allAnnouncements.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <Chip label="All" active={!activeCategory} onClick={() => setActiveCategory(null)} />
          {Object.entries(CATEGORY_CONFIG).map(([key, cfg]) => {
            const count = categoryCounts[key] ?? 0;
            if (count === 0) return null;
            return (
              <Chip key={key}
                label={`${cfg.emoji} ${cfg.label} (${count})`}
                active={activeCategory === key}
                onClick={() => setActiveCategory(prev => prev === key ? null : key)}
              />
            );
          })}
        </div>
      )}

      {isLoading ? (
        <div className="space-y-4">
          {[1,2,3].map((i) => <div key={i} className="h-32 bg-muted rounded-2xl animate-pulse" />)}
        </div>
      ) : filtered.length > 0 ? (
        <div className="space-y-4">
          {filtered.map((a) => {
            const cfg = CATEGORY_CONFIG[a.category?.toUpperCase() ?? "GENERAL"] ?? CATEGORY_CONFIG.GENERAL;
            const Icon = cfg.icon;
            return (
              <div key={a.id} className={cn(
                "relative bg-card border rounded-2xl p-5 md:p-6 transition-all",
                a.isPinned ? cn("shadow-md", cfg.bg) : "border-border hover:border-border/60 hover:shadow-sm"
              )}>
                {a.isPinned && (
                  <div className="absolute -top-2.5 right-5 flex items-center gap-1 bg-primary text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                    <Pin className="w-2.5 h-2.5 fill-current" />PINNED
                  </div>
                )}

                <div className="flex gap-4">
                  <div className={cn("hidden sm:flex w-11 h-11 rounded-xl border flex-shrink-0 items-center justify-center text-xl", cfg.bg)}>
                    {cfg.emoji}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-lg border flex items-center gap-1", cfg.bg, cfg.color)}>
                        <Icon className="w-3 h-3" />{cfg.label}
                      </span>
                      {(a as any).targetDistrict && (
                        <span className="text-[10px] text-muted-foreground bg-muted px-2 py-0.5 rounded-lg">
                          📍 {(a as any).targetDistrict}
                        </span>
                      )}
                      <span className="text-[10px] text-muted-foreground ml-auto">
                        {formatDistanceToNow(new Date((a as any).publishedAt ?? a.createdAt), { addSuffix: true })}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg leading-snug mb-2">{a.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{a.content}</p>
                    {(a as any).contactInfo && (
                      <div className="mt-3 pt-3 border-t border-border/60 flex items-center gap-2">
                        <MessageSquare className="w-3.5 h-3.5 text-primary/60 shrink-0" />
                        <p className="text-xs text-primary font-medium">{(a as any).contactInfo}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-20 text-center">
          <div className="w-16 h-16 rounded-2xl bg-teal-500/10 flex items-center justify-center mx-auto mb-4">
            <Bell className="h-8 w-8 text-teal-500/50" />
          </div>
          <p className="text-lg font-display font-semibold">No announcements</p>
          <p className="text-sm text-muted-foreground mt-1">Check back soon for community updates</p>
        </div>
      )}
    </div>
  );
}
