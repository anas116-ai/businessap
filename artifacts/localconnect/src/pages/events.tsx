import { useListEvents } from "@workspace/api-client-react";
import { CalendarDays, MapPin, Users, IndianRupee, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/PageHeader";
import { EVENT_TYPE_LABELS, label } from "@/lib/categoryLabels";
import { format } from "date-fns";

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

export function Events() {
  const { data, isLoading } = useListEvents();

  return (
    <div className="space-y-0 animate-in fade-in duration-500">
      <PageHeader
        title="Local Events"
        subtitle="Discover job fairs, exhibitions, cultural events and happenings near you."
        icon={<CalendarDays className="h-5 w-5" />}
        gradient="pink"
      />

      {isLoading ? (
        <div className="grid gap-5 md:grid-cols-2">
          {[1,2,3,4].map((i) => <div key={i} className="h-48 bg-muted rounded-2xl animate-pulse" />)}
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {data?.events.map((event) => {
            const eventDate = new Date(event.startDate);
            const grad = EVENT_COLOR[event.type ?? "OTHER"] ?? EVENT_COLOR.OTHER;
            return (
              <div key={event.id} className="group bg-card border border-border rounded-2xl overflow-hidden card-hover flex h-full">
                {/* Date panel */}
                <div className={`w-28 md:w-36 shrink-0 bg-gradient-to-br ${grad} flex flex-col items-center justify-center text-white p-4 relative overflow-hidden`}>
                  <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 30% 70%, white 0%, transparent 70%)" }} />
                  {event.images?.length ? (
                    <img src={event.images[0]} alt={event.title} className="absolute inset-0 w-full h-full object-cover opacity-30" />
                  ) : null}
                  <div className="relative text-center">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/80">{format(eventDate, "MMM")}</p>
                    <p className="text-4xl font-display font-black leading-none my-0.5">{format(eventDate, "dd")}</p>
                    <p className="text-[10px] font-medium text-white/70">{format(eventDate, "EEEE")}</p>
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-[10px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-lg">
                      {label(EVENT_TYPE_LABELS, event.type ?? "")}
                    </span>
                    {event.entryFee ? (
                      <span className="font-bold text-primary text-sm flex items-center shrink-0">
                        <IndianRupee className="w-3.5 h-3.5" />{event.entryFee}
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold bg-emerald-500 text-white px-2 py-0.5 rounded-lg">FREE</span>
                    )}
                  </div>

                  <h3 className="font-display font-bold text-lg leading-snug group-hover:text-primary transition-colors line-clamp-2 mb-2">{event.title}</h3>

                  <div className="space-y-1.5 mt-auto">
                    {event.venue && (
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span className="line-clamp-1">{event.venue}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>{format(eventDate, "dd MMM yyyy, h:mm a")}</span>
                    </div>
                    {event.expectedAttendance && (
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Users className="w-3.5 h-3.5 shrink-0" />
                        <span>{event.expectedAttendance.toLocaleString("en-IN")} expected</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {!data?.events?.length && (
            <div className="col-span-full py-20 text-center">
              <div className="w-16 h-16 rounded-2xl bg-pink-500/10 flex items-center justify-center mx-auto mb-4">
                <CalendarDays className="h-8 w-8 text-pink-500/50" />
              </div>
              <p className="text-lg font-display font-semibold">No events scheduled</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
