import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { candidateAPI } from "@/services/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Loader2 } from "lucide-react";

const CandidatePerformance = () => {
  const [perf, setPerf] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { candidateAPI.getPerformance().then((r) => setPerf(r.data)).catch(() => {}).finally(() => setLoading(false)); }, []);

  return (
    <DashboardLayout>
      <PageHeader title="Performance" description="Track your progress over time" />
      {loading ? <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div> :
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card><CardHeader><CardTitle className="text-base">Overall Score</CardTitle></CardHeader><CardContent>
          <div className="space-y-2"><Progress value={perf?.avgScore || 0} className="h-3" /><p className="text-2xl font-bold font-display">{perf?.avgScore || 0}%</p></div>
        </CardContent></Card>
        <Card><CardHeader><CardTitle className="text-base">Problems by Difficulty</CardTitle></CardHeader><CardContent className="space-y-3">
          {["easy", "medium", "hard"].map((d) => (
            <div key={d} className="flex items-center justify-between">
              <span className="text-sm capitalize">{d}</span>
              <span className="text-sm font-semibold">{perf?.[d] || 0}</span>
            </div>
          ))}
        </CardContent></Card>
        <Card className="md:col-span-2"><CardHeader><CardTitle className="text-base">Statistics</CardTitle></CardHeader><CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {[{ label: "Total Solved", val: perf?.solved || 0 }, { label: "Mock Tests", val: perf?.mockTests || 0 }, { label: "Streak", val: `${perf?.streak || 0} days` }, { label: "Rank", val: perf?.rank || "—" }].map((s) => (
              <div key={s.label}><p className="text-2xl font-bold font-display">{s.val}</p><p className="text-xs text-muted-foreground">{s.label}</p></div>
            ))}
          </div>
        </CardContent></Card>
      </div>}
    </DashboardLayout>
  );
};

export default CandidatePerformance;
