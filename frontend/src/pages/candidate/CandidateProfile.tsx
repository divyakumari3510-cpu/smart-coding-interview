import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { candidateAPI } from "@/services/api";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Upload } from "lucide-react";
import { toast } from "sonner";

const CandidateProfile = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    bio: "",
    skills: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // ✅ FIX 1: profile fetch correct
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const r = await candidateAPI.getProfile();
        setForm(r.data.data); // IMPORTANT FIX
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // ✅ FIX 2: update ke baad refresh
  const handleSave = async () => {
    setSaving(true);
    try {
      await candidateAPI.updateProfile(form);
      toast.success("Profile updated");

      const r = await candidateAPI.getProfile();
      setForm(r.data.data); // refresh profile
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed");
    } finally {
      setSaving(false);
    }
  };

  const handleResume = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("resume", file);

    try {
      await candidateAPI.uploadResume(formData);
      toast.success("Resume uploaded");
    } catch {
      toast.error("Upload failed");
    }
  };

  const u = (k: string, v: string) =>
    setForm((p) => ({ ...p, [k]: v }));

  // ✅ loading screen
  if (loading) {
    return <div className="p-6">Loading profile...</div>;
  }

  return (
    <DashboardLayout>
      <PageHeader
        title="My Profile"
        description="Update your information"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardContent className="p-6 space-y-4">

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input
                  value={form.name}
                  onChange={(e) => u("name", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  value={form.email}
                  onChange={(e) => u("email", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input
                  value={form.phone}
                  onChange={(e) => u("phone", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Skills</Label>
                <Input
                  placeholder="React, Python, etc."
                  value={form.skills}
                  onChange={(e) => u("skills", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Bio</Label>
              <Textarea
                value={form.bio}
                onChange={(e) => u("bio", e.target.value)}
                rows={3}
              />
            </div>

            <Button
              onClick={handleSave}
              className="gradient-primary text-primary-foreground"
              disabled={saving}
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : null}
              Save
            </Button>

          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex flex-col items-center gap-4">
            <Upload className="h-10 w-10 text-muted-foreground" />

            <p className="text-sm text-muted-foreground text-center">
              Upload your resume
            </p>

            <Input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleResume}
              className="text-sm"
            />
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default CandidateProfile;