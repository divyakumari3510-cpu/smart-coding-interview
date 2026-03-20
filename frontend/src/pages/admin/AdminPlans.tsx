import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { adminAPI } from "@/services/api";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Loader2 } from "lucide-react";
import { toast } from "sonner";

const AdminPlans = () => {
  const [plans, setPlans] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", price: "", duration: "", features: "" });
  const [saving, setSaving] = useState(false);

  const fetch = () => { adminAPI.getPlans().then((r) => setPlans(r.data?.plans || r.data || [])).catch(() => {}); };
  useEffect(() => { fetch(); }, []);

  const handleSave = async () => {
    if (!form.name || !form.price) { toast.error("Fill required fields"); return; }
    setSaving(true);
    try { await adminAPI.createPlan(form); toast.success("Plan created"); setOpen(false); setForm({ name: "", price: "", duration: "", features: "" }); fetch(); }
    catch (err: any) { toast.error(err.response?.data?.message || "Failed"); }
    finally { setSaving(false); }
  };

  return (
    <DashboardLayout>
      <PageHeader title="Plans" description="Manage subscription plans">
        <Dialog open={open} onOpenChange={setOpen}><DialogTrigger asChild><Button className="gradient-primary text-primary-foreground"><Plus className="h-4 w-4 mr-2" />Add Plan</Button></DialogTrigger>
          <DialogContent><DialogHeader><DialogTitle>New Plan</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2"><Label>Name</Label><Input value={form.name} onChange={(e) => setForm(p => ({ ...p, name: e.target.value }))} /></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Price</Label><Input type="number" value={form.price} onChange={(e) => setForm(p => ({ ...p, price: e.target.value }))} /></div>
                <div className="space-y-2"><Label>Duration (days)</Label><Input type="number" value={form.duration} onChange={(e) => setForm(p => ({ ...p, duration: e.target.value }))} /></div>
              </div>
              <div className="space-y-2"><Label>Features (comma separated)</Label><Input value={form.features} onChange={(e) => setForm(p => ({ ...p, features: e.target.value }))} /></div>
              <Button onClick={handleSave} className="w-full" disabled={saving}>{saving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}Create Plan</Button>
            </div>
          </DialogContent>
        </Dialog>
      </PageHeader>
      <Card><CardContent className="p-0">
        <Table><TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Price</TableHead><TableHead>Duration</TableHead><TableHead>Features</TableHead></TableRow></TableHeader>
          <TableBody>{plans.length === 0 ? <TableRow><TableCell colSpan={4} className="text-center text-muted-foreground py-8">No plans</TableCell></TableRow> :
            plans.map((p: any) => (<TableRow key={p._id || p.id}><TableCell className="font-medium">{p.name}</TableCell><TableCell>${p.price}</TableCell><TableCell>{p.duration} days</TableCell><TableCell className="text-sm text-muted-foreground">{p.features}</TableCell></TableRow>))}
          </TableBody></Table>
      </CardContent></Card>
    </DashboardLayout>
  );
};

export default AdminPlans;
