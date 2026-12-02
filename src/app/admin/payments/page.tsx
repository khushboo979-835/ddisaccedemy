"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/admin/DataTable";
import { Badge } from "@/components/ui/badge";

type PayRow = {
  invoice: string;
  student: string;
  course: string;
  amount: string;
  method: string;
  status: string;
};

const DATA: PayRow[] = [
  { invoice: "INV-2026-104", student: "Aditya Kumar", course: "Elite Career Program", amount: "₹39,999", method: "Razorpay UPI", status: "PAID" },
  { invoice: "INV-2026-105", student: "Shreya Sharma", course: "Digital Marketing Master", amount: "₹32,500", method: "Razorpay Card", status: "PAID" },
  { invoice: "INV-2026-106", student: "Aman Prakash", course: "Elite Career Program", amount: "₹13,333", method: "EMI #2", status: "PENDING" },
];

const columns: ColumnDef<PayRow, unknown>[] = [
  { accessorKey: "invoice", header: "Invoice" },
  { accessorKey: "student", header: "Student" },
  { accessorKey: "course", header: "Course" },
  { accessorKey: "amount", header: "Amount" },
  { accessorKey: "method", header: "Method" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <Badge variant={row.original.status === "PAID" ? "success" : "warning"}>
        {row.original.status}
      </Badge>
    ),
  },
];

export default function AdminPaymentsPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Fees, Invoices &amp; Razorpay Logs</h2>
      <DataTable data={DATA} columns={columns} exportFileName="ddis-payments.csv" />
    </div>
  );
}
