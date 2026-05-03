import { useState } from "react";
import { Bell, CheckCheck, X } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiGet, apiPost } from "@/lib/api";
import { cn } from "@/lib/utils";

interface Notification {
  id: string;
  type: string;
  title: string;
  body: string;
  link: string | null;
  isRead: boolean;
  createdAt: string;
}
interface NotifResponse {
  notifications: Notification[];
  unreadCount: number;
}

const TYPE_EMOJI: Record<string, string> = {
  JOB_APPLICATION: "💼",
  APPLICATION_STATUS: "📋",
  NEW_URGENT_JOB: "🚨",
  NEW_ANNOUNCEMENT: "📢",
  BOOKING_CONFIRMED: "✅",
  BOOKING_STATUS: "📅",
  REVIEW_RECEIVED: "⭐",
  GENERAL: "🔔",
};

interface Props { dark?: boolean; }

export function NotificationBell({ dark }: Props) {
  const [open, setOpen] = useState(false);
  const qc = useQueryClient();

  const { data } = useQuery<NotifResponse>({
    queryKey: ["notifications"],
    queryFn: () => apiGet("/notifications?limit=15"),
    refetchInterval: 20000,
  });

  const markRead = useMutation({
    mutationFn: (id: string) => apiPost(`/notifications/${id}/read`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications"] }),
  });
  const markAll = useMutation({
    mutationFn: () => apiPost("/notifications/read-all"),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications"] }),
  });

  const unread = data?.unreadCount ?? 0;
  const notifs = data?.notifications ?? [];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "relative p-2 rounded-xl transition-colors",
          dark
            ? "text-white/60 hover:text-white hover:bg-white/10"
            : "text-muted-foreground hover:text-foreground hover:bg-muted"
        )}
        aria-label="Notifications"
      >
        <Bell className="h-5 w-5" />
        {unread > 0 && (
          <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[9px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 shadow">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-12 z-50 w-[340px] md:w-96 bg-card border border-border rounded-2xl shadow-lg overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b bg-muted/30">
              <h3 className="font-display font-semibold text-sm">Notifications</h3>
              <div className="flex gap-1 items-center">
                {unread > 0 && (
                  <button
                    onClick={() => markAll.mutate()}
                    className="text-xs text-primary hover:text-primary/80 flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-primary/8 transition-colors font-medium"
                  >
                    <CheckCheck className="h-3 w-3" />
                    Mark all read
                  </button>
                )}
                <button onClick={() => setOpen(false)} className="p-1 rounded-lg hover:bg-muted text-muted-foreground">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="max-h-[400px] overflow-y-auto divide-y divide-border">
              {notifs.length === 0 && (
                <div className="py-12 text-center text-muted-foreground text-sm">
                  <Bell className="h-8 w-8 mx-auto mb-3 opacity-20" />
                  No notifications yet
                </div>
              )}
              {notifs.map((n) => (
                <div
                  key={n.id}
                  className={cn(
                    "flex gap-3 px-4 py-3.5 cursor-pointer hover:bg-muted/50 transition-colors",
                    !n.isRead && "bg-primary/4"
                  )}
                  onClick={() => {
                    if (!n.isRead) markRead.mutate(n.id);
                    setOpen(false);
                  }}
                >
                  <span className="text-lg mt-0.5 shrink-0">{TYPE_EMOJI[n.type] ?? "🔔"}</span>
                  <div className="flex-1 min-w-0">
                    <p className={cn("text-sm leading-snug line-clamp-1", !n.isRead ? "font-semibold" : "font-medium text-foreground/80")}>
                      {n.title}
                    </p>
                    <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">{n.body}</p>
                    <p className="text-[10px] text-muted-foreground/50 mt-1.5">
                      {new Date(n.createdAt).toLocaleString("en-IN", { dateStyle: "short", timeStyle: "short" })}
                    </p>
                  </div>
                  {!n.isRead && <span className="w-2 h-2 rounded-full bg-primary shrink-0 mt-2" />}
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
