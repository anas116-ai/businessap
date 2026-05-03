import { useListAnnouncements } from "@workspace/api-client-react";
import { Bell, Megaphone, AlertTriangle, Info, Pin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";

export function Announcements() {
  const { data, isLoading } = useListAnnouncements();

  const getIconForCategory = (category: string) => {
    switch(category.toUpperCase()) {
      case 'EMERGENCY': return <AlertTriangle className="w-5 h-5 text-destructive" />;
      case 'GOVERNMENT': return <Landmark className="w-5 h-5 text-blue-500" />;
      case 'GENERAL': return <Info className="w-5 h-5 text-primary" />;
      default: return <Megaphone className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getBadgeForCategory = (category: string) => {
    switch(category.toUpperCase()) {
      case 'EMERGENCY': return "destructive";
      case 'GOVERNMENT': return "default";
      default: return "secondary";
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-3xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display flex items-center gap-2">
            <Bell className="w-8 h-8 text-primary" />
            Notice Board
          </h1>
          <p className="text-muted-foreground">Important updates and community notices.</p>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-muted rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {data?.announcements.map((announcement) => (
            <div key={announcement.id} className={`bg-card border rounded-xl p-5 md:p-6 transition-all relative ${announcement.isPinned ? 'border-primary/50 shadow-sm bg-primary/5' : 'hover:border-primary/30 hover:shadow-sm'}`}>
              {announcement.isPinned && (
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-sm">
                  <Pin className="w-4 h-4 fill-current" />
                </div>
              )}
              
              <div className="flex gap-4">
                <div className="hidden sm:flex mt-1 w-10 h-10 rounded-full bg-background border flex-shrink-0 items-center justify-center">
                  {getIconForCategory(announcement.category)}
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <Badge variant={getBadgeForCategory(announcement.category) as any}>
                      {announcement.category}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(announcement.createdAt), { addSuffix: true })}
                    </span>
                  </div>
                  
                  <h3 className="font-bold text-lg md:text-xl mb-2 leading-tight">{announcement.title}</h3>
                  <div className="text-muted-foreground text-sm md:text-base leading-relaxed whitespace-pre-wrap mb-4">
                    {announcement.content}
                  </div>
                  
                  <div className="flex items-center text-sm font-medium text-foreground">
                    <span className="text-muted-foreground font-normal mr-2">Issued by:</span>
                    {announcement.authorName}
                  </div>
                </div>
              </div>
            </div>
          ))}
          {(!data?.announcements || data.announcements.length === 0) && (
            <div className="py-16 text-center border rounded-xl bg-muted/20">
              <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-1">No announcements</h3>
              <p className="text-muted-foreground">There are no active notices for your area.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Landmark(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>;
}
