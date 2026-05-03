import { useListEvents } from "@workspace/api-client-react";
import { Link } from "wouter";
import { CalendarDays, MapPin, Users, IndianRupee } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";

export function Events() {
  const { data, isLoading } = useListEvents();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display">Local Events</h1>
          <p className="text-muted-foreground">Discover happenings in your community.</p>
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-48 bg-muted rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {data?.events.map((event) => {
            const eventDate = new Date(event.startDate);
            return (
              <div key={event.id} className="group bg-card border rounded-xl overflow-hidden hover:border-primary/50 hover:shadow-md transition-all flex flex-col sm:flex-row h-full">
                <div className="sm:w-40 h-40 sm:h-auto bg-muted relative shrink-0">
                  {event.images && event.images.length > 0 ? (
                    <img src={event.images[0]} alt={event.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-primary/10 flex flex-col items-center justify-center text-primary">
                      <span className="text-xs font-bold uppercase tracking-wider">{format(eventDate, 'MMM')}</span>
                      <span className="text-3xl font-display font-bold leading-none my-1">{format(eventDate, 'dd')}</span>
                    </div>
                  )}
                  <Badge variant="secondary" className="absolute top-2 left-2 sm:hidden bg-background/80 backdrop-blur-sm">
                    {format(eventDate, 'MMM dd')}
                  </Badge>
                </div>
                
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className="text-xs">{event.type}</Badge>
                    {event.entryFee ? (
                      <div className="text-sm font-bold text-primary flex items-center">
                        <IndianRupee className="w-3 h-3 mr-0.5" />{event.entryFee}
                      </div>
                    ) : (
                      <Badge className="bg-green-500 hover:bg-green-600 text-xs">Free</Badge>
                    )}
                  </div>
                  
                  <h3 className="font-bold text-lg mb-2 leading-tight group-hover:text-primary transition-colors">{event.title}</h3>
                  
                  <div className="space-y-1.5 mt-auto">
                    <div className="text-sm text-muted-foreground flex items-center">
                      <MapPin className="w-4 h-4 mr-2 text-primary/70 shrink-0" />
                      <span className="truncate">{event.venue}</span>
                    </div>
                    <div className="text-sm text-muted-foreground flex items-center">
                      <CalendarDays className="w-4 h-4 mr-2 text-primary/70 shrink-0" />
                      <span>{format(eventDate, 'h:mm a')}</span>
                    </div>
                    {event.attendeesCount > 0 && (
                      <div className="text-sm text-muted-foreground flex items-center">
                        <Users className="w-4 h-4 mr-2 text-primary/70 shrink-0" />
                        <span>{event.attendeesCount} attending</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          {(!data?.events || data.events.length === 0) && (
            <div className="col-span-full py-12 text-center border rounded-xl bg-muted/20">
              <CalendarDays className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-1">No upcoming events</h3>
              <p className="text-muted-foreground mb-4">Check back later for new happenings in your area.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
