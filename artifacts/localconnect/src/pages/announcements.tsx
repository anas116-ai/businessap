import { useListAnnouncements } from "@workspace/api-client-react";
import { Bell, Megaphone, AlertTriangle, Info, Pin, Landmark } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { formatDistanceToNow } from "date-fns";
import { cn } from "@/lib/utils";

const CATEGORY_CONFIG: Record<string, { icon: React.ComponentType<{ className?: string }>; color: string; bg: string; label: string }> = {
  EMERGENCY: { icon: AlertTriangle, color: "text-red-600", bg: "bg-red-500/10 border-red-500/20", label: "Emergency" },
  GOVERNMENT: { icon: Landmark, color: "text-blue-600", bg: "bg-blue-500/10 border-blue-500/20", label: "Government" },
  GENERAL: { icon: Info, color: "text-primary", bg: "bg-primary/8 border-primary/15", label: "General" },
  COMMUNITY: { icon: Megaphone, color: "text-violet-600", bg: "bg-violet-500/10 border-violet-500/20", label: "Community" },
};

export function Announcements() {
  const { data, isLoading } = useListAnnouncements();

  return (
    <div className="space-y-0 animate-in fade-in duration-500 max-w-3xl">
      <PageHeader
        title="Notice Board"
        subtitle="Important community updates, government notices and local announcements."
        icon={<Bell className="h-5 w-5" />}
        gradient="teal"
      />

      {isLoading ? (
        <div className="space-y-4">
          {[1,2,3].map((i) => <div key={i} className="h-32 bg-muted rounded-2xl animate-pulse" />)}
        </div>
      ) : (
        <div className="space-y-4">
          {data?.announcements.map((a) => {
            const cfg = CATEGORY_CONFIG[a.category?.toUpperCase() ?? "GENERAL"] ?? CATEGORY_CONFIG.GENERAL;
            const Icon = cfg.icon;
            return (
              <div key={a.id} className={cn(
                "relative bg-card border rounded-2xl p-5 md:p-6 transition-all",
                a.isPinned ? cn("shadow-sm", cfg.bg) : "border-border hover:border-border/60 hover:shadow-sm"
              )}>
                {a.isPinned && (
                  <div className="absolute -top-2.5 right-5 flex items-center gap-1 bg-primary text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                    <Pin className="w-2.5 h-2.5 fill-current" />PINNED
                  </div>
                )}

                <div className="flex gap-4">
                  <div className={cn("hidden sm:flex w-10 h-10 rounded-xl border flex-shrink-0 items-center justify-center", cfg.bg)}>
                    <Icon className={cn("w-5 h-5", cfg.color)} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-lg border", cfg.bg, cfg.color)}>
                        {cfg.label}
                      </span>
                      {a.targetDistrict && (
                        <span className="text-[10px] text-muted-foreground bg-muted px-2 py-0.5 rounded-lg">
                          📍 {a.targetDistrict}
                        </span>
                      )}
                      <span className="text-[10px] text-muted-foreground ml-auto">
                        {formatDistanceToNow(new Date(a.publishedAt ?? a.createdAt), { addSuffix: true })}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg leading-snug mb-2">{a.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{a.content}</p>
                    {a.contactInfo && (
                      <p className="text-xs text-primary font-medium mt-3">📞 {a.contactInfo}</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {!data?.announcements?.length && (
            <div className="py-20 text-center">
              <div className="w-16 h-16 rounded-2xl bg-teal-500/10 flex items-center justify-center mx-auto mb-4">
                <Bell className="h-8 w-8 text-teal-500/50" />
              </div>
              <p className="text-lg font-display font-semibold">No announcements</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
