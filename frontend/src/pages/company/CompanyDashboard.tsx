import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { companyAPI } from "@/services/api";
import { Briefcase, Users, Video, FileText } from "lucide-react";

const CompanyDashboard = () => {

  const [stats, setStats] = useState({
    jobs: 0,
    interviews: 0,
    tests: 0,
    interviewers: 0
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {

      const res = await companyAPI.getDashboard();

      setStats(res.data.data);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <DashboardLayout>

      <PageHeader
        title="Company Dashboard"
        description="Manage your hiring pipeline"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <StatCard
          title="Active Jobs"
          value={stats.jobs}
          icon={Briefcase}
        />

        <StatCard
          title="Interviewers"
          value={stats.interviewers}
          icon={Users}
        />

        <StatCard
          title="Interviews"
          value={stats.interviews}
          icon={Video}
        />

        <StatCard
          title="Tests Created"
          value={stats.tests}
          icon={FileText}
        />

      </div>

    </DashboardLayout>
  );
};

export default CompanyDashboard;