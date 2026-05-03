import { useGetMyBookings } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Calendar, MapPin, Clock, ChevronRight, Wrench, Plus, CheckCircle2, Hourglass, XCircle, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/PageHeader";
import { formatDistanceToNow, format } from "date-fns";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";
import { useMemo } from "react";

const STATUS_STYLE: Record<string, string> = {
  PENDING: "bg-amber-500/10 text-amber-700 border border-amber-500/20",
  CONFIRMED: "bg-emerald-500/10 text-emerald-700 border border-emerald-500/20",
  COMPLETED: "bg-blue-500/10 text-blue-700 border border-blue-500/20",
  CANCELLED: "bg-red-500/10 text-red-700 border border-red-500/20",
};

const STATUS_LABEL: Record<string, string> = {
  PENDING: "Awaiting Confirmation",
  CONFIRMED: "Confirmed ✓",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

const STATUS_STAT: Array<{ key: string; label: string; icon: React.ComponentType<{ className?: string }>; color: string; bg: string }> = [
  { key: "PENDING", label: "Awaiting", icon: Hourglass, color: "text-amber-500", bg: "bg-amber-500/8" },
  { key: "CONFIRMED", label: "Confirmed", icon: BadgeCheck, color: "text-emerald-500", bg: "bg-emerald-500/8" },
  { key: "COMPLETED", label: "Completed", icon: CheckCircle2, color: "text-blue-500", bg: "bg-blue-500/8" },
  { key: "CANCELLED", label: "Cancelled", icon: XCircle, color: "text-red-500", bg: "bg-red-500/8" },
];

export function MyBookings() {
  const { currentUser } = useAuth();
  const { data, isLoading } = useGetMyBookings({ query: { enabled: !!currentUser, queryKey: ["/api/my/bookings"] } });

  const statusCounts = useMemo(() => {
    const bkgs = data?.bookings ?? [];
    return bkgs.reduce<Record<string, number>>((acc, b) => {
      acc[b.status] = (acc[b.status] || 0) + 1;
      return acc;
    }, {});
  }, [data?.bookings]);

  if (!currentUser) {
    return (
      <div className="text-center py-20 animate-in fade-in duration-500">
        <div className="w-16 h-16 rounded-2xl bg-violet-500/10 flex items-center justify-center mx-auto mb-4">
          <Calendar className="w-8 h-8 text-violet-500/50" />
        </div>
        <h2 className="text-xl font-display font-bold mb-2">Login Required</h2>
        <p className="text-muted-foreground mb-6">Please log in to view your service bookings.</p>
        <Link href="/login"><Button className="rounded-xl">Sign In</Button></Link>
      </div>
    );
  }

  const bookings = data?.bookings ?? [];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <PageHeader
        title="My Bookings"
        subtitle="Manage your service appointments and track their status."
        icon={<Calendar className="h-5 w-5" />}
        gradient="purple"
        action={
          <Link href="/services">
            <Button variant="outline" className="rounded-xl gap-2">
              <Plus className="h-4 w-4" />Find Services
            </Button>
          </Link>
        }
      />

      {/* Status breakdown */}
      {!isLoading && bookings.length > 0 && (
        <div className="grid grid-cols-4 divide-x divide-border/60 bg-card border border-border/80 rounded-2xl overflow-hidden shadow-sm">
          {STATUS_STAT.map(item => (
            <div key={item.key} className="flex flex-col items-center gap-1 py-4 px-2">
              <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center mb-1", item.bg)}>
                <item.icon className={cn("h-4 w-4", item.color)} />
              </div>
              <span className="text-2xl font-display font-bold">{statusCounts[item.key] ?? 0}</span>
              <span className="text-[10px] text-muted-foreground font-medium text-center leading-tight">{item.label}</span>
            </div>
          ))}
        </div>
      )}

      <div className="max-w-3xl space-y-4">
        {isLoading ? (
          [1, 2, 3].map((i) => <div key={i} className="h-32 bg-muted rounded-2xl animate-pulse" />)
        ) : (
          <>
            {bookings.map((booking) => (
              <Link key={booking.id} href={`/services/${booking.serviceId}`}>
                <div className="bg-card border border-border rounded-2xl p-5 hover:border-primary/40 hover:shadow-md transition-all cursor-pointer group">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex gap-4 flex-1">
                      <div className="w-14 h-14 rounded-xl bg-violet-500/10 flex flex-col items-center justify-center shrink-0 text-violet-700">
                        <span className="text-[10px] font-bold uppercase tracking-wider">{format(new Date(booking.bookingDate), "MMM")}</span>
                        <span className="text-2xl font-display font-bold leading-none">{format(new Date(booking.bookingDate), "dd")}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-1">
                          <Wrench className="h-3.5 w-3.5 text-violet-500 shrink-0" />
                          <h3 className="font-display font-bold text-base leading-tight group-hover:text-primary transition-colors truncate">{booking.serviceTitle}</h3>
                        </div>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                          {booking.timeSlot && (
                            <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{booking.timeSlot}</span>
                          )}
                          {booking.address && (
                            <span className="flex items-center gap-1 truncate max-w-xs"><MapPin className="h-3 w-3 shrink-0" />{booking.address}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-4 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 mt-3 md:mt-0">
                      <div className="flex flex-col md:items-end gap-1.5">
                        <span className={cn("text-xs font-bold px-3 py-1.5 rounded-full", STATUS_STYLE[booking.status] ?? "bg-muted text-muted-foreground border border-border")}>
                          {STATUS_LABEL[booking.status] ?? booking.status}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          Booked {formatDistanceToNow(new Date(booking.createdAt), { addSuffix: true })}
                        </span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground hidden md:block group-hover:text-primary transition-colors" />
                    </div>
                  </div>

                  {booking.notes && (
                    <div className="mt-3 pt-3 border-t border-border/60">
                      <p className="text-xs text-muted-foreground line-clamp-2 italic">"{booking.notes}"</p>
                    </div>
                  )}
                </div>
              </Link>
            ))}

            {bookings.length === 0 && (
              <div className="py-20 text-center border border-dashed border-border rounded-2xl bg-muted/10">
                <div className="w-14 h-14 rounded-2xl bg-violet-500/10 flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-7 h-7 text-violet-500/50" />
                </div>
                <h3 className="text-lg font-display font-semibold mb-1">No bookings yet</h3>
                <p className="text-muted-foreground text-sm mb-5">Book a local service and track your appointments here.</p>
                <Link href="/services"><Button className="rounded-xl">Find Services</Button></Link>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
