import { useGetMyBookings } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Calendar, MapPin, Clock, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow, format } from "date-fns";
import { useAuth } from "@/lib/auth";

export function MyBookings() {
  const { currentUser } = useAuth();
  const { data, isLoading } = useGetMyBookings({ query: { enabled: !!currentUser, queryKey: ["/api/my/bookings"] } });

  if (!currentUser) {
    return (
      <div className="text-center py-20 animate-in fade-in duration-500">
        <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
        <h2 className="text-2xl font-bold mb-2">Login Required</h2>
        <p className="text-muted-foreground mb-6">Please log in to view your service bookings.</p>
        <Link href="/login" className="text-primary hover:underline">Go to Login</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold font-display">My Bookings</h1>
        <p className="text-muted-foreground">Manage your requested services and appointments.</p>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-muted rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {data?.bookings.map((booking) => (
            <Link key={booking.id} href={`/services/${booking.serviceId}`}>
              <div className="bg-card border rounded-xl p-5 hover:border-primary/50 hover:shadow-md transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex gap-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex flex-col items-center justify-center shrink-0 text-primary">
                    <span className="text-[10px] font-bold uppercase">{format(new Date(booking.bookingDate), 'MMM')}</span>
                    <span className="text-xl font-display font-bold leading-none">{format(new Date(booking.bookingDate), 'dd')}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg leading-tight mb-1">{booking.serviceTitle}</h3>
                    <div className="text-sm text-muted-foreground flex flex-col gap-1">
                      {booking.timeSlot && (
                        <span className="flex items-center">
                          <Clock className="w-3.5 h-3.5 mr-1" />
                          {booking.timeSlot}
                        </span>
                      )}
                      {booking.address && (
                        <span className="flex items-center">
                          <MapPin className="w-3.5 h-3.5 mr-1" />
                          {booking.address}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-4 pl-18 md:pl-0 border-t md:border-t-0 pt-3 md:pt-0 mt-3 md:mt-0">
                  <div className="flex flex-col md:items-end gap-1">
                    <Badge variant={booking.status === 'Pending' ? 'secondary' : booking.status === 'Confirmed' ? 'default' : 'destructive'} 
                      className={booking.status === 'Confirmed' ? 'bg-green-500 hover:bg-green-600' : ''}>
                      {booking.status}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      Booked {formatDistanceToNow(new Date(booking.createdAt), { addSuffix: true })}
                    </span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground hidden md:block" />
                </div>
              </div>
            </Link>
          ))}
          {(!data?.bookings || data.bookings.length === 0) && (
            <div className="py-16 text-center border rounded-xl bg-muted/20">
              <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-1">No bookings yet</h3>
              <p className="text-muted-foreground mb-4">You haven't booked any services.</p>
              <Link href="/services" className="text-primary hover:underline">Find Services</Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
