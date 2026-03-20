import { useState, useEffect } from "react";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { notificationAPI } from "@/services/api";
import { useNavigate } from "react-router-dom";

export const NotificationBell = () => {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [unread, setUnread] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    notificationAPI.getAll().then((res) => {
      setNotifications(res.data?.notifications || []);
      setUnread(res.data?.unread || 0);
    }).catch(() => {});
  }, []);

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative text-muted-foreground">
          <Bell className="h-4 w-4" />
          {unread > 0 && (
            <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-destructive text-destructive-foreground text-[10px] flex items-center justify-center font-bold animate-pulse-glow">
              {unread}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="end">
        <div className="p-3 border-b border-border">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-sm">Notifications</h4>
            <Button variant="ghost" size="sm" className="text-xs text-primary" onClick={() => navigate("/notifications")}>
              View All
            </Button>
          </div>
        </div>
        <div className="max-h-64 overflow-y-auto">
          {notifications.length === 0 ? (
            <p className="text-sm text-muted-foreground p-4 text-center">No notifications</p>
          ) : (
            notifications.slice(0, 5).map((n: any, i: number) => (
              <div key={i} className="p-3 border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                <p className="text-sm">{n.message || n.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{n.createdAt || "Just now"}</p>
              </div>
            ))
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
};
