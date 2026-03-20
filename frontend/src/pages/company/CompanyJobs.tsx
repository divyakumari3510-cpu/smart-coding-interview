import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { companyAPI } from "@/services/api";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import { Plus, Loader2 } from "lucide-react";
import { toast } from "sonner";

const CompanyJobs = () => {

  const [jobs, setJobs] = useState<any[]>([]);
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    salary: ""
  });

  const [saving, setSaving] = useState(false);

  /* ===== Fetch Jobs ===== */

  const fetchJobs = () => {
    companyAPI.getJobs()
      .then((res) => {
        setJobs(res.data.data || []);
      })
      .catch(() => { });
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  /* ===== Create Job ===== */

  const handleSave = async () => {

    if (!form.title) {
      toast.error("Job title required");
      return;
    }

    setSaving(true);

    try {

      await companyAPI.createJob(form);

      toast.success("Job created");

      setOpen(false);

      setForm({
        title: "",
        description: "",
        location: "",
        salary: ""
      });

      fetchJobs();

    } catch (err: any) {

      toast.error(err.response?.data?.message || "Failed");

    } finally {

      setSaving(false);

    }
  };

  return (
    <DashboardLayout>

      <PageHeader title="Jobs" description="Manage job postings">

        <Dialog open={open} onOpenChange={setOpen}>

          <DialogTrigger asChild>

            <Button className="gradient-primary text-primary-foreground">
              <Plus className="h-4 w-4 mr-2" />
              Post Job
            </Button>

          </DialogTrigger>

          <DialogContent>

            <DialogHeader>
              <DialogTitle>New Job</DialogTitle>
            </DialogHeader>

            <div className="space-y-4">

              <div className="space-y-2">
                <Label>Title</Label>
                <Input
                  value={form.title}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, title: e.target.value }))
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={form.description}
                  rows={3}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, description: e.target.value }))
                  }
                />
              </div>

              <div className="grid grid-cols-2 gap-4">

                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input
                    value={form.location}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, location: e.target.value }))
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label>Salary</Label>
                  <Input
                    value={form.salary}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, salary: e.target.value }))
                    }
                  />
                </div>

              </div>

              <Button
                onClick={handleSave}
                className="w-full"
                disabled={saving}
              >

                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : null}

                Create Job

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
                <TableHead>Title</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Salary</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>

              {jobs.length === 0 ? (

                <TableRow>
                  <TableCell
                    colSpan={3}
                    className="text-center text-muted-foreground py-8"
                  >
                    No jobs
                  </TableCell>
                </TableRow>

              ) : (

                jobs.map((j: any) => (

                  <TableRow key={j._id}>

                    <TableCell className="font-medium">
                      {j.title}
                    </TableCell>

                    <TableCell>
                      {j.location || "—"}
                    </TableCell>

                    <TableCell>
                      {j.salary || "—"}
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

export default CompanyJobs;