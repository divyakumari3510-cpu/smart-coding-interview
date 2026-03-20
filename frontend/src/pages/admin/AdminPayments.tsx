import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { PageHeader } from "@/components/PageHeader";
import { adminAPI } from "@/services/api";

import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const AdminPayments = () => {

  const [payments, setPayments] = useState<any[]>([]);

  useEffect(() => {
    adminAPI
      .getPayments()
      .then((res) => {
        setPayments(res.data?.payments || []);
      })
      .catch((err) => {
        console.error("Error fetching payments:", err);
      });
  }, []);

  // ✅ Date format function
  const formatDate = (date: string) => {
    const d = new Date(date);

    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();

    let hours: any = d.getHours();
    const minutes = String(d.getMinutes()).padStart(2, "0");

    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12;

    return `${day}/${month}/${year}, ${hours}:${minutes} ${ampm}`;
  };

  return (
    <DashboardLayout>
      <PageHeader
        title="Payments"
        description="View all payment records"
      />

      <Card>
        <CardContent className="p-0">

          <Table>

            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>

              {payments.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="text-center text-muted-foreground py-8"
                  >
                    No payments found
                  </TableCell>
                </TableRow>
              ) : (
                payments.map((p: any) => (
                  <TableRow key={p._id}>

                    {/* Company */}
                    <TableCell>
                      {p.company?.name || "-"}
                    </TableCell>

                    {/* Plan */}
                    <TableCell>
                      {p.plan?.name || "-"}
                    </TableCell>

                    {/* Amount */}
                    <TableCell>
                      {p.amount
                        ? p.amount.toLocaleString("en-IN", {
                          style: "currency",
                          currency: "INR",
                        })
                        : "-"}
                    </TableCell>

                    {/* Date */}
                    <TableCell>
                      {p.createdAt ? formatDate(p.createdAt) : "-"}
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      <Badge
                        variant={p.status === "Paid" ? "default" : "secondary"}
                      >
                        {p.status || "Unknown"}
                      </Badge>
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

export default AdminPayments;