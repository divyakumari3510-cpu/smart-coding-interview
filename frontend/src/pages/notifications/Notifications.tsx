import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { notificationAPI } from "@/services/api";
import { Card, CardContent } from "@/components/ui/card";
import { Bell, Loader2 } from "lucide-react";

interface Notification {
  message: string;
}

const Notifications = () => {

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    notificationAPI.getAll()
      .then((res) => {

        console.log(res.data); // debug

        setNotifications(res.data?.notifications || []);

      })
      .catch((err) => {

        console.log("Notification error:", err);

      })
      .finally(() => setLoading(false));

  }, []);

  return (

    <DashboardLayout>

      <PageHeader
        title="Notifications"
        description="All your notifications"
      />

      {loading ? (

        <div className="flex justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>

      ) : (

        <div className="space-y-3">

          {notifications.length === 0 ? (

            <Card>
              <CardContent className="p-8 text-center">
                <Bell className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">No notifications yet</p>
              </CardContent>
            </Card>

          ) : (

            notifications.map((n, i) => (

              <Card key={i}>
                <CardContent className="p-4 flex items-start gap-3">

                  <div className="w-2 h-2 rounded-full bg-primary mt-2" />

                  <div>

                    <p className="text-sm font-medium">
                      {n.message}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      Just now
                    </p>

                  </div>

                </CardContent>
              </Card>

            ))

          )}

        </div>

      )}

    </DashboardLayout>

  );

};

export default Notifications;