import { useListEvents } from "@workspace/api-client-react";
import { Link } from "wouter";
import { CalendarDays, MapPin, Users, IndianRupee, Clock, ChevronRight, Ticket, TrendingUp, X, SlidersHorizontal } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { EVENT_TYPE_LABELS, label } from "@/lib/categoryLabels";
import { format, isFuture } from "date-fns";
import { cn } from "@/lib/utils";
import { useState, useMemo } from "react";

const EVENT_COLOR: Record<string, string> = {
  JOB_FAIR: "from-blue-500 to-indigo-600",
  EXHIBITION: "from-violet-500 to-purple-600",
  CULTURAL: "from-pink-500 to-rose-600",
  SPORTS: "from-emerald-500 to-teal-600",
  RELIGIOUS: "from-amber-500 to-orange-600",
  BUSINESS_MEET: "from-slate-600 to-gray-700",
  TRAINING: "from-cyan-500 to-blue-600",
  AUCTION: "from-red-500 to-orange-600",
  OTHER: "from-gray-400 to-gray-600",
};

const EVENT_EMOJI: Record<string, string> = {
  JOB_FAIR: "💼",
  EXHIBITION: "🎪",
  CULTURAL: "🎭",
  SPORTS: "⚽",
  RELIGIOUS: "🕌",
  BUSINESS_MEET: "🤝",
  TRAINING: "📋",
  AUCTION: "🔨",
  OTHER: "📅",
};

const EVENT_BADGE_COLOR: Record<string, string> = {
  JOB_FAIR: "bg-blue-500/10 text-blue-700",
  EXHIBITION: "bg-violet-500/10 text-violet-700",
  CULTURAL: "bg-pink-500/10 text-pink-700",
  SPORTS: "bg-emerald-500/10 text-emerald-700",
  RELIGIOUS: "bg-amber-500/10 text-amber-700",
  BUSINESS_MEET: "bg-slate-500/10 text-slate-700",
  TRAINING: "bg-cyan-500/10 text-cyan-700",
  AUCTION: "bg-red-500/10 text-red-700",
  OTHER: "bg-gray-500/10 text-gray-700",
};

function Chip({ label: lbl, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick}
      className={cn("h-8 px-3.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0",
        active ? "bg-primary text-white shadow-sm" : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
      )}>
      {lbl}
    </button>
  );
}

export function Events() {
  const { data, isLoading } = useListEvents();
  const [activeType, setActiveType] = useState<string | null>(null);
  const [freeOnly, setFreeOnly] = useState(false);

  const allEvents = useMemo(() => data?.events ?? [], [data?.events]);

  const events = useMemo(() => {
    let filtered = allEvents;
    if (activeType) filtered = filtered.filter(e => e.type === activeType);
    if (freeOnly) filtered = filtered.filter(e => !e.entryFee || e.entryFee === 0);
    return filtered;
  }, [allEvents, activeType, freeOnly]);

  const hasActiveFilter = !!(activeType || freeOnly);

  const stats = useMemo(() => {
    const freeCount = allEvents.filter(e => !e.entryFee || e.entryFee === 0).length;
    const jobFairs = allEvents.filter(e => e.type === "JOB_FAIR").length;
    const totalAttendance = allEvents.reduce((s, e) => s + ((e as any).expectedAttendance ?? 0), 0);
    return { freeCount, jobFairs, totalAttendance };
  }, [allEvents]);

  const eventTypes = useMemo(() => {
    const counts = allEvents.reduce<Record<string, number>>((acc, e) => {
      if (e.type) acc[e.type] = (acc[e.type] || 0) + 1;
      return acc;
    }, {});
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([k]) => k);
  }, [allEvents]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader
        title="Local Events"
        subtitle="Discover job fairs, exhibitions, cultural events and happenings near you."
        icon={<CalendarDays className="h-5 w-5" />}
        gradient="pink"
      />

      {/* Stats strip */}
      {!isLoading && allEvents.length > 0 && (
        <div className="grid grid-cols-3 divide-x divide-border/60 bg-card border border-border/80 rounded-2xl overflow-hidden shadow-sm">
          {[
            { icon: CalendarDays, label: "Total Events", value: allEvents.length, color: "text-pink-500", bg: "bg-pink-500/8" },
            { icon: Ticket, label: "Free Entry", value: stats.freeCount, color: "text-emerald-500", bg: "bg-emerald-500/8" },
            { icon: Users, label: "Expected People", value: stats.totalAttendance > 0 ? `${(stats.totalAttendance / 1000).toFixed(1)}K` : stats.totalAttendance, color: "text-blue-500", bg: "bg-blue-500/8" },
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

      {/* Event type visual tiles */}
      {!isLoading && allEvents.length > 0 && (
        <div className="bg-card border border-border/80 rounded-3xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-lg">Browse by Event Type</h2>
            {activeType && (
              <button onClick={() => setActiveType(null)}
                className="flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground bg-muted/60 rounded-full px-3 py-1.5 transition-colors">
                <X className="h-3 w-3" />Clear
              </button>
            )}
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
            {Object.entries(EVENT_TYPE_LABELS).map(([key, lbl], idx) => {
              const count = allEvents.filter(e => e.type === key).length;
              const isActive = activeType === key;
              const gradient = EVENT_COLOR[key] ?? "from-gray-400 to-gray-600";
              return (
                <button key={key}
                  onClick={() => count > 0 && setActiveType(prev => prev === key ? null : key)}
                  className={cn(
                    "flex flex-col items-center gap-2 min-w-[80px] p-3 rounded-2xl shrink-0 border transition-all duration-200",
                    isActive ? "border-primary/30 bg-primary/5 shadow-sm scale-[1.03]" :
                    count > 0 ? "border-border/60 bg-card hover:bg-muted/40 hover:scale-[1.02] cursor-pointer" :
                    "border-border/30 bg-muted/20 opacity-50 cursor-default"
                  )}>
                  <div className={cn("w-11 h-11 rounded-xl text-xl flex items-center justify-center", `bg-gradient-to-br ${gradient}`, count === 0 && "opacity-40", !isActive && "opacity-80")}>
                    <span>{EVENT_EMOJI[key] ?? "📅"}</span>
                  </div>
                  <span className={cn("text-[10px] font-semibold text-center leading-tight line-clamp-2 max-w-[72px]", isActive ? "text-primary" : count > 0 ? "text-foreground" : "text-muted-foreground")}>
                    {lbl}
                  </span>
                  <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded-md", isActive ? "bg-primary text-white" : count > 0 ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground")}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <SlidersHorizontal className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
        <Chip label="All Events" active={!activeType} onClick={() => setActiveType(null)} />
        {eventTypes.map(t => (
          <Chip key={t} label={`${EVENT_EMOJI[t] ?? ""} ${label(EVENT_TYPE_LABELS, t)}`} active={activeType === t} onClick={() => setActiveType(prev => prev === t ? null : t)} />
        ))}
        <div className="w-px h-5 bg-border shrink-0 mx-1" />
        <button onClick={() => setFreeOnly(p => !p)}
          className={cn("h-8 px-3.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-all",
            freeOnly ? "bg-emerald-500 text-white" : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
          )}>
          <Ticket className="h-3 w-3" />Free Entry
        </button>
        {hasActiveFilter && (
          <button onClick={() => { setActiveType(null); setFreeOnly(false); }}
            className="flex items-center gap-1 h-8 px-3 rounded-full text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors shrink-0">
            <X className="h-3 w-3" />Clear
          </button>
        )}
      </div>
      {hasActiveFilter && (
        <p className="text-xs text-muted-foreground -mt-3">Showing <span className="font-semibold text-foreground">{events.length}</span> of {allEvents.length} events</p>
      )}

      {/* Events list */}
      {isLoading ? (
        <div className="grid gap-5 md:grid-cols-2">
          {[1,2,3,4].map((i) => <div key={i} className="h-48 bg-muted rounded-2xl animate-pulse" />)}
        </div>
      ) : events.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2">
          {events.map((event) => {
            const eventDate = new Date(event.startDate);
            const grad = EVENT_COLOR[event.type ?? "OTHER"] ?? EVENT_COLOR.OTHER;
            const badgeCls = EVENT_BADGE_COLOR[event.type ?? "OTHER"] ?? "bg-gray-500/10 text-gray-700";
            const upcoming = isFuture(eventDate);
            return (
              <Link key={event.id} href={`/events/${event.id}`}>
                <div className="group bg-card border border-border rounded-2xl overflow-hidden card-hover flex h-full cursor-pointer">
                  {/* Date panel */}
                  <div className={`w-28 md:w-36 shrink-0 bg-gradient-to-br ${grad} flex flex-col items-center justify-center text-white p-4 relative overflow-hidden`}>
                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 30% 70%, white 0%, transparent 70%)" }} />
                    {event.images?.length ? (
                      <img src={event.images[0]} alt={event.title} className="absolute inset-0 w-full h-full object-cover opacity-25" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-5xl opacity-10 select-none">
                        {EVENT_EMOJI[event.type ?? "OTHER"] ?? "📅"}
                      </div>
                    )}
                    <div className="relative text-center">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/80">{format(eventDate, "MMM")}</p>
                      <p className="text-4xl font-display font-black leading-none my-0.5">{format(eventDate, "dd")}</p>
                      <p className="text-[10px] font-medium text-white/70">{format(eventDate, "EEEE")}</p>
                    </div>
                    {upcoming && (
                      <div className="relative mt-3 bg-white/20 border border-white/25 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide">
                        Upcoming
                      </div>
                    )}
                  </div>

                  <div className="p-5 flex flex-col flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-lg", badgeCls)}>
                        {EVENT_EMOJI[event.type ?? ""]} {label(EVENT_TYPE_LABELS, event.type ?? "")}
                      </span>
                      {event.entryFee && event.entryFee > 0 ? (
                        <span className="font-bold text-primary text-sm flex items-center shrink-0">
                          <IndianRupee className="w-3.5 h-3.5" />{event.entryFee}
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold bg-emerald-500 text-white px-2 py-0.5 rounded-lg shrink-0">FREE</span>
                      )}
                    </div>

                    <h3 className="font-display font-bold text-lg leading-snug group-hover:text-primary transition-colors line-clamp-2 mb-2">{event.title}</h3>

                    <div className="space-y-1.5 mt-auto">
                      {event.venue && (
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <MapPin className="w-3.5 h-3.5 shrink-0 text-primary/60" />
                          <span className="line-clamp-1">{event.venue}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="w-3.5 h-3.5 shrink-0 text-primary/60" />
                        <span>{format(eventDate, "dd MMM yyyy, h:mm a")}</span>
                      </div>
                      {(event as any).expectedAttendance && (
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Users className="w-3.5 h-3.5 shrink-0 text-primary/60" />
                          <span>{(event as any).expectedAttendance.toLocaleString("en-IN")} expected</span>
                        </div>
                      )}
                    </div>

                    <div className="mt-3 pt-3 border-t border-border/60 flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{event.organizerName}</span>
                      <span className="text-xs text-primary font-semibold flex items-center gap-0.5 group-hover:gap-1.5 transition-all">
                        Details <ChevronRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="py-20 text-center">
          <div className="w-16 h-16 rounded-2xl bg-pink-500/10 flex items-center justify-center mx-auto mb-4">
            <CalendarDays className="h-8 w-8 text-pink-500/50" />
          </div>
          <p className="text-lg font-display font-semibold">{hasActiveFilter ? "No events match these filters" : "No events scheduled"}</p>
          <p className="text-sm text-muted-foreground mt-1">Check back soon for upcoming events in Guntur</p>
          {hasActiveFilter && (
            <button onClick={() => { setActiveType(null); setFreeOnly(false); }} className="mt-4 text-primary text-sm font-semibold hover:underline">Clear filters</button>
          )}
        </div>
      )}
    </div>
  );
}
