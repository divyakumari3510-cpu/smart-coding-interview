import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { candidateAPI } from "@/services/api";
import { BookOpen, Trophy, BarChart3, TrendingUp } from "lucide-react";

const CandidateDashboard = () => {
  const [perf, setPerf] = useState<any>({});
  useEffect(() => { candidateAPI.getPerformance().then((r) => setPerf(r.data)).catch(() => {}); }, []);

  return (
    <DashboardLayout>
      <PageHeader title="Dashboard" description="Track your coding journey" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Problems Solved" value={perf.solved || 0} icon={BookOpen} />
        <StatCard title="Mock Tests" value={perf.mockTests || 0} icon={Trophy} />
        <StatCard title="Avg Score" value={perf.avgScore ? `${perf.avgScore}%` : "—"} icon={BarChart3} />
        <StatCard title="Streak" value={perf.streak || 0} icon={TrendingUp} description="days" />
      </div>
    </DashboardLayout>
  );
};

export default CandidateDashboard;
