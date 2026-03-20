import { useNavigate } from "react-router-dom";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { NotificationBell } from "./NotificationBell";
import { Button } from "@/components/ui/button";
import { LogOut, Code2 } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export const DashboardNavbar = () => {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="h-14 border-b flex items-center justify-between px-4">

      <div className="flex items-center gap-3">
        <SidebarTrigger />
        <div className="flex items-center gap-2">
          <Code2 className="h-5 w-5 text-primary" />
          <span className="font-semibold text-sm">SmartCode</span>
        </div>
      </div>

      <div className="flex items-center gap-3">

        <NotificationBell />

        <div className="flex items-center gap-2">
          <Avatar className="h-8 w-8">
            <AvatarFallback>
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>
          <span className="text-sm">{user?.name}</span>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4" />
        </Button>

      </div>
    </header>
  );
};