import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { adminAPI } from "@/services/api";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, XCircle, Ban, Loader2 } from "lucide-react";
import { toast } from "sonner";

const AdminCompanies = () => {

  const [companies, setCompanies] = useState<any[]>([]);
  const [pending, setPending] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState("");

  const fetchCompanies = async () => {

    try {

      setLoading(true);

      const res = await adminAPI.getCompanies();

      const list = res.data?.companies || [];

      setCompanies(list);

      const pendingList = list.filter(
        (c: any) => !c.status || c.status === "pending"
      );

      setPending(pendingList);

    } catch (err) {

      toast.error("Failed to load companies");

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    fetchCompanies();
  }, []);

  const handleAction = async (id: string, action: string) => {

    try {

      setActionLoading(id + action);

      if (action === "approve") {
        await adminAPI.approveCompany(id);
      }

      if (action === "reject") {
        await adminAPI.rejectCompany(id);
      }

      toast.success(`Company ${action} successful`);

      fetchCompanies();

    } catch {

      toast.error("Action failed");

    } finally {

      setActionLoading("");

    }

  };

  const CompanyTable = ({ data }: { data: any[] }) => (

    <Table>

      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>

        {data.length === 0 ? (
          <TableRow>
            <TableCell colSpan={4} className="text-center py-10 text-muted-foreground">
              No companies found
            </TableCell>
          </TableRow>
        ) : data.map((c) => (

          <TableRow key={c._id}>

            <TableCell className="font-medium">
              {c.name}
            </TableCell>

            <TableCell>
              {c.email}
            </TableCell>

            <TableCell>

              <Badge
                variant={
                  c.status === "approved"
                    ? "default"
                    : c.status === "rejected"
                      ? "destructive"
                      : "secondary"
                }
              >
                {c.status || "pending"}
              </Badge>

            </TableCell>

            <TableCell className="flex justify-end gap-2">

              <Button
                size="sm"
                variant="ghost"
                disabled={actionLoading === c._id + "approve"}
                onClick={() => handleAction(c._id, "approve")}
              >
                {actionLoading === c._id + "approve" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <CheckCircle className="h-4 w-4 text-green-600" />
                )}
              </Button>

              <Button
                size="sm"
                variant="ghost"
                disabled={actionLoading === c._id + "reject"}
                onClick={() => handleAction(c._id, "reject")}
              >
                <XCircle className="h-4 w-4 text-red-600" />
              </Button>

            </TableCell>

          </TableRow>

        ))}

      </TableBody>

    </Table>

  );

  return (

    <DashboardLayout>

      <PageHeader
        title="Companies"
        description="Manage company registrations"
      />

      <Tabs defaultValue="all">

        <TabsList>
          <TabsTrigger value="all">
            All Companies ({companies.length})
          </TabsTrigger>

          <TabsTrigger value="pending">
            Pending ({pending.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all">

          <Card>
            <CardContent className="p-0">

              {loading ? (
                <div className="flex justify-center p-10">
                  <Loader2 className="animate-spin" />
                </div>
              ) : (
                <CompanyTable data={companies} />
              )}

            </CardContent>
          </Card>

        </TabsContent>

        <TabsContent value="pending">

          <Card>
            <CardContent className="p-0">

              {loading ? (
                <div className="flex justify-center p-10">
                  <Loader2 className="animate-spin" />
                </div>
              ) : (
                <CompanyTable data={pending} />
              )}

            </CardContent>
          </Card>

        </TabsContent>

      </Tabs>

    </DashboardLayout>

  );
};

export default AdminCompanies;