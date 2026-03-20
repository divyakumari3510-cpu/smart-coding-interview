import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { adminAPI } from "@/services/api";
import { Building2, FileQuestion, CreditCard, Users } from "lucide-react";

const AdminDashboard = () => {

  const [stats, setStats] = useState<any>({});

  useEffect(() => {

    adminAPI
      .getDashboard()
      .then((res) => {
        setStats(res.data);
      })
      .catch((err) => {
        console.error(err);
      });

  }, []);

  return (

    <DashboardLayout>

      <PageHeader
        title="Admin Dashboard"
        description="Overview of your platform"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <StatCard
          title="Total Companies"
          value={stats.companies || 0}
          icon={Building2}
        />

        <StatCard
          title="Total Problems"
          value={stats.problems || 0}
          icon={FileQuestion}
        />

        <StatCard
          title="Total Revenue"
          value={stats.revenue || 0}
          icon={CreditCard}
        />

        <StatCard
          title="Total Users"
          value={stats.users || 0}
          icon={Users}
        />

      </div>

    </DashboardLayout>

  );

};

export default AdminDashboard;