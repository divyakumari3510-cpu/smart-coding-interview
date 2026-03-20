import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { companyAPI } from "@/services/api";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { Loader2 } from "lucide-react";
import { toast } from "sonner";

const CompanyProfile = () => {

  const [form, setForm] = useState({
    name: "",
    email: "",
    website: "",
    location: "",
    description: ""
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  /* ================= FETCH PROFILE ================= */

  useEffect(() => {

    const fetchProfile = async () => {

      try {

        const res = await companyAPI.getProfile();

        setForm(res.data.data || {});

      } catch {

        toast.error("Failed to load profile");

      } finally {

        setLoading(false);

      }

    };

    fetchProfile();

  }, []);


  /* ================= UPDATE FIELD ================= */

  const updateField = (key, value) => {

    setForm((prev) => ({
      ...prev,
      [key]: value
    }));

  };


  /* ================= SAVE PROFILE ================= */

  const handleSave = async () => {

    setSaving(true);

    try {

      await companyAPI.updateProfile(form);

      toast.success("Profile updated successfully");

    } catch (err) {

      toast.error("Update failed");

    } finally {

      setSaving(false);

    }

  };


  /* ================= LOADING ================= */

  if (loading) {

    return (

      <DashboardLayout>

        <div className="flex justify-center items-center h-40">
          <Loader2 className="animate-spin" />
        </div>

      </DashboardLayout>

    );

  }


  return (

    <DashboardLayout>

      <PageHeader
        title="Company Profile"
        description="Update your company information"
      />

      <Card className="max-w-2xl">

        <CardContent className="p-6 space-y-4">

          <div className="grid grid-cols-2 gap-4">

            <div className="space-y-2">

              <Label>Company Name</Label>

              <Input
                value={form.name || ""}
                onChange={(e) => updateField("name", e.target.value)}
              />

            </div>

            <div className="space-y-2">

              <Label>Email</Label>

              <Input
                value={form.email || ""}
                onChange={(e) => updateField("email", e.target.value)}
              />

            </div>

          </div>


          <div className="grid grid-cols-2 gap-4">

            <div className="space-y-2">

              <Label>Website</Label>

              <Input
                value={form.website || ""}
                onChange={(e) => updateField("website", e.target.value)}
              />

            </div>

            <div className="space-y-2">

              <Label>Location</Label>

              <Input
                value={form.location || ""}
                onChange={(e) => updateField("location", e.target.value)}
              />

            </div>

          </div>


          <div className="space-y-2">

            <Label>Description</Label>

            <Textarea
              rows={4}
              value={form.description || ""}
              onChange={(e) =>
                updateField("description", e.target.value)
              }
            />

          </div>


          <Button
            onClick={handleSave}
            className="gradient-primary text-primary-foreground"
            disabled={saving}
          >

            {saving && (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            )}

            Save Changes

          </Button>

        </CardContent>

      </Card>

    </DashboardLayout>

  );

};

export default CompanyProfile;