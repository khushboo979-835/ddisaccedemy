"use client";

import type { ColumnDef } from "@tanstack/react-table";
import { COURSES_DATA } from "@/data/academy-data";
import { formatCurrency } from "@/lib/utils";
import { DataTable } from "@/components/admin/DataTable";
import { Badge } from "@/components/ui/badge";

type CourseRow = {
  title: string;
  category: string;
  duration: string;
  fee: string;
  seats: string;
};

const columns: ColumnDef<CourseRow, unknown>[] = [
  { accessorKey: "title", header: "Course Title" },
  {
    accessorKey: "category",
    header: "Category",
    cell: ({ row }) => <Badge variant="default">{row.original.category}</Badge>,
  },
  { accessorKey: "duration", header: "Duration" },
  { accessorKey: "fee", header: "Fee" },
  { accessorKey: "seats", header: "Seats" },
];

export default function AdminCoursesPage() {
  const rows: CourseRow[] = COURSES_DATA.map((c) => ({
    title: c.title,
    category: c.category,
    duration: c.duration,
    fee: formatCurrency(c.discountPrice ?? c.price),
    seats: `${c.seatsFilled}/${c.seatsTotal}`,
  }));

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Courses &amp; Curriculum Manager</h2>
      <DataTable
        data={rows}
        columns={columns}
        searchPlaceholder="Search courses..."
        exportFileName="ddis-courses.csv"
      />
    </div>
  );
}
