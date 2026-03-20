import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { companyAPI } from "@/services/api";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Search } from "lucide-react";
import { toast } from "sonner";

const CompanyResults = () => {
  const [candidateId, setCandidateId] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!candidateId) { toast.error("Enter candidate ID"); return; }
    setLoading(true);
    try { const r = await companyAPI.getCandidateResult(candidateId); setResult(r.data); }
    catch (err: any) { toast.error(err.response?.data?.message || "Not found"); setResult(null); }
    finally { setLoading(false); }
  };

  return (
    <DashboardLayout>
      <PageHeader title="Results" description="View candidate test results" />
      <Card className="max-w-xl mb-4"><CardContent className="p-4">
        <div className="flex gap-2">
          <div className="flex-1"><Input placeholder="Enter Candidate ID" value={candidateId} onChange={(e) => setCandidateId(e.target.value)} /></div>
          <Button onClick={handleSearch} disabled={loading}>{loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}</Button>
        </div>
      </CardContent></Card>
      {result && (
        <Card><CardContent className="p-6">
          <h3 className="font-semibold mb-2">Result Details</h3>
          <pre className="text-sm bg-muted p-4 rounded-lg overflow-auto font-mono">{JSON.stringify(result, null, 2)}</pre>
        </CardContent></Card>
      )}
    </DashboardLayout>
  );
};

export default CompanyResults;
