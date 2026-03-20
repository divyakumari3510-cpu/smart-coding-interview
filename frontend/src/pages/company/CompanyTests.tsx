import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { DashboardLayout } from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { companyAPI } from "@/services/api";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

import { Plus, Loader2, Play } from "lucide-react";
import { toast } from "sonner";

const CompanyTests = () => {

  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [assignOpen, setAssignOpen] = useState(false);
  const [questionOpen, setQuestionOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    duration: "",
    jobId: ""
  });

  const [assignForm, setAssignForm] = useState({
    testId: "",
    candidateId: ""
  });

  const [questionForm, setQuestionForm] = useState({
    testId: "",
    question: "",
    options: "",
    correctAnswer: ""
  });

  /* ================= CREATE TEST ================= */

  const handleCreate = async () => {
    if (!form.title || !form.jobId) {
      toast.error("Title and JobId required");
      return;
    }

    setSaving(true);

    try {
      await companyAPI.createTest(form);
      toast.success("Test created");
      setOpen(false);
      setForm({ title: "", description: "", duration: "", jobId: "" });
    } catch (err) {
      toast.error("Failed");
    } finally {
      setSaving(false);
    }
  };

  /* ================= ASSIGN TEST ================= */

  const handleAssign = async () => {
    if (!assignForm.testId || !assignForm.candidateId) {
      toast.error("Test ID and Candidate ID required");
      return;
    }

    setSaving(true);

    try {
      await companyAPI.assignTest(assignForm.testId, {
        candidateId: assignForm.candidateId
      });

      toast.success("Assigned");
      setAssignOpen(false);
      setAssignForm({ testId: "", candidateId: "" });

    } catch {
      toast.error("Failed");
    } finally {
      setSaving(false);
    }
  };

  /* ================= ADD QUESTION ================= */

  const handleAddQuestion = async () => {

    if (
      !questionForm.testId ||
      !questionForm.question ||
      !questionForm.options ||
      !questionForm.correctAnswer
    ) {
      toast.error("All fields required");
      return;
    }

    setSaving(true);

    try {
      await companyAPI.addTestQuestion(questionForm.testId, {
        question: questionForm.question,
        options: questionForm.options.split(","), // important
        correctAnswer: questionForm.correctAnswer
      });

      toast.success("Question added");

      setQuestionForm({
        testId: "",
        question: "",
        options: "",
        correctAnswer: ""
      });

      setQuestionOpen(false);

    } catch {
      toast.error("Failed");
    } finally {
      setSaving(false);
    }
  };

  const runCode = () => {
    if (!questionForm.question) {
      toast.error("Enter question first");
      return;
    }
    navigate(`/code/run`);
  };

  return (
    <DashboardLayout>

      <PageHeader title="Tests" description="Manage tests">
        <div className="flex gap-2">

          <Button onClick={() => setOpen(true)}>Create Test</Button>
          <Button onClick={() => setAssignOpen(true)}>Assign</Button>
          <Button onClick={() => setQuestionOpen(true)}>Add Question</Button>

        </div>
      </PageHeader>

      <Card>
        <CardContent className="p-6 text-center">
          <p>Create and assign tests easily</p>
        </CardContent>
      </Card>

      {/* CREATE TEST */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Create Test</DialogTitle></DialogHeader>

          <Input placeholder="Title" value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })} />

          <Textarea placeholder="Description" value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })} />

          <Input placeholder="Duration" value={form.duration}
            onChange={(e) => setForm({ ...form, duration: e.target.value })} />

          <Input placeholder="Job ID" value={form.jobId}
            onChange={(e) => setForm({ ...form, jobId: e.target.value })} />

          <Button onClick={handleCreate}>
            {saving ? "Saving..." : "Create"}
          </Button>
        </DialogContent>
      </Dialog>

      {/* ASSIGN */}
      <Dialog open={assignOpen} onOpenChange={setAssignOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Assign Test</DialogTitle></DialogHeader>

          <Input placeholder="Test ID"
            value={assignForm.testId}
            onChange={(e) => setAssignForm({ ...assignForm, testId: e.target.value })} />

          <Input placeholder="Candidate ID"
            value={assignForm.candidateId}
            onChange={(e) => setAssignForm({ ...assignForm, candidateId: e.target.value })} />

          <Button onClick={handleAssign}>
            {saving ? "Assigning..." : "Assign"}
          </Button>
        </DialogContent>
      </Dialog>

      {/* ADD QUESTION */}
      <Dialog open={questionOpen} onOpenChange={setQuestionOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Add Question</DialogTitle></DialogHeader>

          <Input placeholder="Test ID"
            value={questionForm.testId}
            onChange={(e) => setQuestionForm({ ...questionForm, testId: e.target.value })} />

          <Textarea placeholder="Question"
            value={questionForm.question}
            onChange={(e) => setQuestionForm({ ...questionForm, question: e.target.value })} />

          <Input placeholder="Options (A,B,C,D)"
            value={questionForm.options}
            onChange={(e) => setQuestionForm({ ...questionForm, options: e.target.value })} />

          <Input placeholder="Correct Answer"
            value={questionForm.correctAnswer}
            onChange={(e) => setQuestionForm({ ...questionForm, correctAnswer: e.target.value })} />

          <Button onClick={handleAddQuestion}>
            {saving ? "Adding..." : "Add Question"}
          </Button>
        </DialogContent>
      </Dialog>

    </DashboardLayout>
  );
};

export default CompanyTests;