import { useGetEvent } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import { CalendarDays, MapPin, Users, IndianRupee, ChevronLeft, Clock, Share2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EVENT_TYPE_LABELS, label } from "@/lib/categoryLabels";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useState } from "react";

const EVENT_GRADIENT: Record<string, string> = {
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

export function EventDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: event, isLoading } = useGetEvent(id!, { query: { enabled: !!id, queryKey: ["/api/events", id] } });
  const [registered, setRegistered] = useState(false);

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto space-y-4 animate-pulse">
        <div className="h-10 bg-muted rounded-xl w-40" />
        <div className="h-64 bg-muted rounded-2xl" />
      </div>
    );
  }
  if (!event) return <div className="text-center py-20"><p className="font-display font-bold text-muted-foreground">Event not found</p></div>;

  const eventDate = new Date(event.startDate);
  const grad = EVENT_GRADIENT[event.type ?? "OTHER"] ?? EVENT_GRADIENT.OTHER;
  const shareMsg = `Check out this event: ${event.title} on ${format(eventDate, "dd MMM yyyy")} at ${event.venue} — found on LocalConnect!`;

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <Link href="/events">
        <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors font-medium group">
          <ChevronLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />Back to Events
        </button>
      </Link>

      {/* Hero */}
      <div className={cn("relative rounded-3xl overflow-hidden bg-gradient-to-br text-white", grad)}>
        <div className="absolute inset-0 opacity-15" style={{ backgroundImage: "radial-gradient(circle at 70% 30%, white 0%, transparent 60%)" }} />
        {event.images?.[0] && <img src={event.images[0]} alt={event.title} className="absolute inset-0 w-full h-full object-cover opacity-20" />}
        <div className="relative p-8 md:p-12">
          <span className="inline-block text-xs font-bold bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full mb-4">
            {label(EVENT_TYPE_LABELS, event.type ?? "")}
          </span>
          <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-4 leading-tight">{event.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/80">
            <div className="flex items-center gap-2 bg-white/15 backdrop-blur-sm px-3 py-1.5 rounded-lg">
              <CalendarDays className="h-4 w-4" />
              {format(eventDate, "EEEE, dd MMMM yyyy")}
            </div>
            <div className="flex items-center gap-2 bg-white/15 backdrop-blur-sm px-3 py-1.5 rounded-lg">
              <Clock className="h-4 w-4" />
              {format(eventDate, "h:mm a")}
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="md:col-span-2 space-y-6">
          {(event as any).description && (
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="font-display font-bold text-lg mb-4">About This Event</h2>
              <p className="text-muted-foreground leading-relaxed text-sm whitespace-pre-wrap">{(event as any).description}</p>
            </div>
          )}

          <div className="bg-card border border-border rounded-2xl p-6">
            <h2 className="font-display font-bold text-lg mb-4">Event Details</h2>
            <div className="space-y-4">
              {event.venue && (
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide mb-0.5">Venue</p>
                    <p className="text-sm font-medium">{event.venue}</p>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <CalendarDays className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide mb-0.5">Date & Time</p>
                  <p className="text-sm font-medium">{format(eventDate, "EEEE, dd MMMM yyyy")}</p>
                  <p className="text-xs text-muted-foreground">{format(eventDate, "h:mm a")}</p>
                </div>
              </div>
              {(event as any).expectedAttendance && (
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <Users className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide mb-0.5">Expected Attendance</p>
                    <p className="text-sm font-medium">{(event as any).expectedAttendance.toLocaleString("en-IN")} people</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
            <div className="text-center mb-4 pb-4 border-b border-border">
              {event.entryFee ? (
                <div>
                  <div className="text-3xl font-display font-bold text-primary flex items-center justify-center">
                    <IndianRupee className="h-6 w-6" />{event.entryFee}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">Entry Fee</p>
                </div>
              ) : (
                <div>
                  <div className="text-2xl font-display font-bold text-emerald-600">FREE</div>
                  <p className="text-xs text-muted-foreground mt-0.5">No Entry Fee</p>
                </div>
              )}
            </div>
            {registered ? (
              <div className="flex items-center justify-center gap-2 bg-emerald-500/10 text-emerald-700 py-3 rounded-xl font-semibold text-sm">
                ✓ Interest Registered
              </div>
            ) : (
              <Button className="w-full rounded-xl h-11 btn-glow" onClick={() => setRegistered(true)}>
                Register Interest
              </Button>
            )}
            <button
              className="w-full flex items-center justify-center gap-2 mt-3 py-2.5 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => navigator.share?.({ title: event.title, text: shareMsg, url: window.location.href })}
            >
              <Share2 className="h-4 w-4" />Share Event
            </button>
          </div>

          <div className="bg-blue-50 dark:bg-blue-500/5 border border-blue-200/60 dark:border-blue-500/20 rounded-2xl p-4">
            <h3 className="font-display font-bold text-sm text-blue-800 dark:text-blue-400 mb-2">📅 Event Tips</h3>
            <ul className="text-xs text-blue-700/80 dark:text-blue-400/70 space-y-1.5">
              <li>• Arrive 15 minutes early</li>
              <li>• Carry a valid ID proof</li>
              <li>• Save the venue location</li>
              <li>• Check for parking availability</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
