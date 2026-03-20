import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { companyAPI } from "@/services/api";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Plus, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";

const CompanyInterviewers = () => {

  const [data, setData] = useState<any[]>([]);
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    designation: ""
  });

  const [saving, setSaving] = useState(false);

  /* ===== Fetch Interviewers ===== */

  const fetchInterviewers = () => {

    companyAPI.getInterviewers()
      .then((res) => {
        setData(res.data.data || []);
      })
      .catch(() => {
        toast.error("Failed to load interviewers");
      });

  };

  useEffect(() => {
    fetchInterviewers();
  }, []);

  /* ===== Add Interviewer ===== */

  const handleSave = async () => {

    if (!form.name || !form.email) {
      toast.error("Name and Email required");
      return;
    }

    setSaving(true);

    try {

      await companyAPI.createInterviewer(form);

      toast.success("Interviewer added");

      setOpen(false);

      setForm({
        name: "",
        email: "",
        designation: ""
      });

      fetchInterviewers();

    } catch (err: any) {

      toast.error(err.response?.data?.message || "Failed");

    } finally {

      setSaving(false);

    }
  };

  /* ===== Delete Interviewer ===== */

  const handleDelete = async (id: string) => {

    try {

      await companyAPI.deleteInterviewer(id);

      toast.success("Interviewer deleted");

      fetchInterviewers();

    } catch {

      toast.error("Delete failed");

    }
  };

  return (

    <DashboardLayout>

      <PageHeader
        title="Interviewers"
        description="Manage your interview panel"
      >

        <Dialog open={open} onOpenChange={setOpen}>

          <DialogTrigger asChild>

            <Button className="gradient-primary text-primary-foreground">
              <Plus className="h-4 w-4 mr-2" />
              Add Interviewer
            </Button>

          </DialogTrigger>

          <DialogContent>

            <DialogHeader>
              <DialogTitle>Add Interviewer</DialogTitle>
            </DialogHeader>

            <div className="space-y-4">

              <div className="space-y-2">
                <Label>Name</Label>
                <Input
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, email: e.target.value }))
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Designation</Label>
                <Input
                  value={form.designation}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, designation: e.target.value }))
                  }
                />
              </div>

              <Button
                onClick={handleSave}
                className="w-full"
                disabled={saving}
              >

                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : null}

                Add Interviewer

              </Button>

            </div>

          </DialogContent>

        </Dialog>

      </PageHeader>

      <Card>

        <CardContent className="p-0">

          <Table>

            <TableHeader>

              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Designation</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>

            </TableHeader>

            <TableBody>

              {data.length === 0 ? (

                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="text-center text-muted-foreground py-8"
                  >
                    No interviewers
                  </TableCell>
                </TableRow>

              ) : (

                data.map((i: any) => (

                  <TableRow key={i._id}>

                    <TableCell className="font-medium">
                      {i.name}
                    </TableCell>

                    <TableCell>
                      {i.email}
                    </TableCell>

                    <TableCell>
                      {i.designation || "—"}
                    </TableCell>

                    <TableCell>

                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDelete(i._id)}
                      >

                        <Trash2 className="h-4 w-4 text-destructive" />

                      </Button>

                    </TableCell>

                  </TableRow>

                ))

              )}

            </TableBody>

          </Table>

        </CardContent>

      </Card>

    </DashboardLayout>
  );
};

export default CompanyInterviewers;