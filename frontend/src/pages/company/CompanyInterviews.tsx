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

import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";
import { toast } from "sonner";

const CompanyInterviews = () => {

  const [data, setData] = useState([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState("");

  const [form, setForm] = useState({
    candidateEmail: "",
    date: "",
    type: ""
  });

  const [feedbackOpen, setFeedbackOpen] = useState(false);

  const [feedbackForm, setFeedbackForm] = useState({
    interviewId: "",
    feedback: "",
    rating: ""
  });

  /* ================= FETCH ================= */

  const fetchInterviews = async () => {
    try {
      const res = await companyAPI.getInterviews();
      setData(res.data.data || []);
    } catch {
      toast.error("Failed to load interviews");
    }
  };

  useEffect(() => {
    fetchInterviews();
  }, []);

  /* ================= SAVE ================= */

  const handleSave = async () => {
    try {

      if (editId) {
        await companyAPI.updateInterview(editId, form);
        toast.success("Interview updated");
      } else {
        await companyAPI.createInterview(form);
        toast.success("Interview scheduled");
      }

      setOpen(false);
      setEditId("");

      setForm({
        candidateEmail: "",
        date: "",
        type: ""
      });

      fetchInterviews();

    } catch {
      toast.error("Failed");
    }
  };

  /* ================= DELETE ================= */

  const handleDelete = async (id) => {

    if (!confirm("Delete interview?")) return;

    try {
      await companyAPI.deleteInterview(id);
      toast.success("Interview deleted");
      fetchInterviews();
    } catch {
      toast.error("Delete failed");
    }
  };

  /* ================= EDIT ================= */

  const handleEdit = (i) => {

    setEditId(i._id);

    setForm({
      candidateEmail: i.candidateEmail,
      date: i.date?.slice(0, 16),
      type: i.type
    });

    setOpen(true);
  };

  /* ================= FEEDBACK ================= */

  const handleFeedback = async () => {

    try {

      await companyAPI.addFeedback(
        feedbackForm.interviewId,
        {
          feedback: feedbackForm.feedback,
          rating: feedbackForm.rating
        }
      );

      toast.success("Feedback added");

      setFeedbackOpen(false);

      setFeedbackForm({
        interviewId: "",
        feedback: "",
        rating: ""
      });

      fetchInterviews();

    } catch {
      toast.error("Feedback failed");
    }
  };

  return (

    <DashboardLayout>

      <PageHeader
        title="Interviews"
        description="Schedule and manage interviews"
      >

        <Dialog open={open} onOpenChange={setOpen}>

          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Schedule Interview
            </Button>
          </DialogTrigger>

          <DialogContent>

            <DialogHeader>
              <DialogTitle>
                {editId ? "Edit Interview" : "Schedule Interview"}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4">

              <div>
                <Label>Candidate Email</Label>
                <Input
                  value={form.candidateEmail}
                  onChange={(e) =>
                    setForm({ ...form, candidateEmail: e.target.value })
                  }
                />
              </div>

              <div>
                <Label>Date</Label>
                <Input
                  type="datetime-local"
                  value={form.date}
                  onChange={(e) =>
                    setForm({ ...form, date: e.target.value })
                  }
                />
              </div>

              <div>
                <Label>Type</Label>
                <Input
                  value={form.type}
                  onChange={(e) =>
                    setForm({ ...form, type: e.target.value })
                  }
                />
              </div>

              <Button onClick={handleSave} className="w-full">
                {editId ? "Update Interview" : "Schedule"}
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
                <TableHead>Candidate</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>

              {data.map((i) => (

                <TableRow key={i._id}>

                  <TableCell>{i.candidateEmail}</TableCell>

                  <TableCell>{i.type}</TableCell>

                  <TableCell>
                    {new Date(i.date).toLocaleString()}
                  </TableCell>

                  <TableCell>
                    <Badge>{i.status || "scheduled"}</Badge>
                  </TableCell>

                  <TableCell>

                    <div className="flex gap-2">

                      <Button size="sm" onClick={() => handleEdit(i)}>
                        Edit
                      </Button>

                      <Button
                        size="sm"
                        onClick={() => handleDelete(i._id)}
                      >
                        Delete
                      </Button>

                      <Button
                        size="sm"
                        onClick={() => {

                          setFeedbackForm({
                            interviewId: i._id,
                            feedback: "",
                            rating: ""
                          });

                          setFeedbackOpen(true);

                        }}
                      >
                        Feedback
                      </Button>

                    </div>

                  </TableCell>

                </TableRow>

              ))}

            </TableBody>

          </Table>

        </CardContent>

      </Card>


      {/* FEEDBACK DIALOG */}

      <Dialog open={feedbackOpen} onOpenChange={setFeedbackOpen}>

        <DialogContent>

          <DialogHeader>
            <DialogTitle>Add Feedback</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">

            <div>
              <Label>Feedback</Label>
              <Input
                value={feedbackForm.feedback}
                onChange={(e) =>
                  setFeedbackForm({
                    ...feedbackForm,
                    feedback: e.target.value
                  })
                }
              />
            </div>

            <div>
              <Label>Rating</Label>
              <Input
                type="number"
                min="1"
                max="5"
                value={feedbackForm.rating}
                onChange={(e) =>
                  setFeedbackForm({
                    ...feedbackForm,
                    rating: e.target.value
                  })
                }
              />
            </div>

            <Button onClick={handleFeedback} className="w-full">
              Submit Feedback
            </Button>

          </div>

        </DialogContent>

      </Dialog>

    </DashboardLayout>

  );
};

export default CompanyInterviews;