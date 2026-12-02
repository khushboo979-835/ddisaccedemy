"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { STUDENTS_DATA } from "@/data/academy-data";
import { DataTable } from "@/components/admin/DataTable";
import { Badge } from "@/components/ui/badge";

type Row = {
  name: string;
  batchCode: string;
  courseName: string;
  placementStatus: string;
  company: string;
};

const columns: ColumnDef<Row, unknown>[] = [
  { accessorKey: "name", header: "Student" },
  { accessorKey: "batchCode", header: "Batch" },
  { accessorKey: "courseName", header: "Course" },
  {
    accessorKey: "placementStatus",
    header: "Status",
    cell: ({ row }) => (
      <Badge variant={row.original.placementStatus === "PLACED" ? "success" : "teal"}>
        {row.original.placementStatus}
      </Badge>
    ),
  },
  { accessorKey: "company", header: "Company" },
];

export default function AdminStudentsPage() {
  const rows: Row[] = STUDENTS_DATA.map((s) => ({
    name: s.name,
    batchCode: s.batchCode,
    courseName: s.courseName,
    placementStatus: s.placementStatus,
    company: s.company || "—",
  }));

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Students Directory</h2>
      <DataTable
        data={rows}
        columns={columns}
        searchPlaceholder="Search student, batch or company..."
        exportFileName="ddis-students.csv"
      />
    </div>
  );
}
