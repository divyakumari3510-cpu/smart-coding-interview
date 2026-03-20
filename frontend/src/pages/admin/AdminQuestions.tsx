
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { adminAPI } from "@/services/api";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";

const AdminQuestions = () => {

  const navigate = useNavigate();

  const [questions, setQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    difficulty: "easy",
    category: "",
    testCases: ""
  });

  const [saving, setSaving] = useState(false);

  const fetchQuestions = () => {
    setLoading(true);

    adminAPI.getQuestions()
      .then((r) => setQuestions(r.data?.questions || r.data || []))
      .catch(() => { })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  const handleSave = async () => {

    if (!form.title || !form.description) {
      toast.error("Title and description required");
      return;
    }

    setSaving(true);

    try {

      if (editing)
        await adminAPI.updateQuestion(editing._id || editing.id, form);
      else
        await adminAPI.createQuestion(form);

      toast.success(editing ? "Question updated" : "Question created");

      setOpen(false);
      setEditing(null);

      setForm({
        title: "",
        description: "",
        difficulty: "easy",
        category: "",
        testCases: ""
      });

      fetchQuestions();

    } catch (err: any) {

      toast.error(err.response?.data?.message || "Failed");

    } finally {

      setSaving(false);

    }

  };

  const handleDelete = async (id: string) => {

    try {

      await adminAPI.deleteQuestion(id);

      toast.success("Question deleted");

      fetchQuestions();

    } catch {

      toast.error("Delete failed");

    }

  };

  const openEdit = (q: any) => {

    setEditing(q);

    setForm({
      title: q.title,
      description: q.description,
      difficulty: q.difficulty || "easy",
      category: q.category || "",
      testCases: q.testCases || ""
    });

    setOpen(true);

  };

  return (

    <DashboardLayout>

      <PageHeader title="Questions" description="Manage coding questions">

        <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) setEditing(null); }}>

          <DialogTrigger asChild>

            <Button className="gradient-primary text-primary-foreground">
              <Plus className="h-4 w-4 mr-2" />
              Add Question
            </Button>

          </DialogTrigger>

          <DialogContent>

            <DialogHeader>
              <DialogTitle>
                {editing ? "Edit Question" : "New Question"}
              </DialogTitle>
            </DialogHeader>

            <div className="space-y-4">

              <div className="space-y-2">
                <Label>Title</Label>
                <Input value={form.title}
                  onChange={(e) => setForm(p => ({ ...p, title: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea value={form.description}
                  onChange={(e) => setForm(p => ({ ...p, description: e.target.value }))}
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">

                <div className="space-y-2">
                  <Label>Difficulty</Label>

                  <Select value={form.difficulty}
                    onValueChange={(v) => setForm(p => ({ ...p, difficulty: v }))}
                  >

                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="easy">Easy</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="hard">Hard</SelectItem>
                    </SelectContent>

                  </Select>

                </div>

                <div className="space-y-2">
                  <Label>Category</Label>
                  <Input value={form.category}
                    onChange={(e) => setForm(p => ({ ...p, category: e.target.value }))}
                  />
                </div>

              </div>

              <div className="space-y-2">
                <Label>Test Cases (JSON)</Label>
                <Textarea
                  value={form.testCases}
                  onChange={(e) => setForm(p => ({ ...p, testCases: e.target.value }))}
                  rows={3}
                  className="font-mono text-sm"
                />
              </div>

              <Button onClick={handleSave} className="w-full" disabled={saving}>
                {saving ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                {editing ? "Update" : "Create"}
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
                <TableHead>Difficulty</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>

            </TableHeader>

            <TableBody>

              {questions.length === 0 ?

                <TableRow>
                  <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                    No questions
                  </TableCell>
                </TableRow>

                :

                questions.map((q: any) => (

                  <TableRow key={q._id || q.id}>

                    <TableCell className="font-medium">
                      {q.title}
                    </TableCell>

                    <TableCell>

                      <Badge
                        variant={
                          q.difficulty === "hard"
                            ? "destructive"
                            : q.difficulty === "medium"
                              ? "default"
                              : "secondary"
                        }
                      >
                        {q.difficulty}
                      </Badge>

                    </TableCell>

                    <TableCell>
                      {q.category || "—"}
                    </TableCell>

                    <TableCell className="flex gap-1">

                      {/* FIXED RUN BUTTON */}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => navigate(`/code/run/${q._id || q.id}`)}
                      >
                        Run
                      </Button>









                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => openEdit(q)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>

                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDelete(q._id || q.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>

                    </TableCell>

                  </TableRow>

                ))

              }

            </TableBody>

          </Table>

        </CardContent>

      </Card>

    </DashboardLayout>

  );

};

export default AdminQuestions;

