export default function StudentAttendancePage() {
  const days = Array.from({ length: 28 }, (_, i) => ({
    day: i + 1,
    status: i % 11 === 0 ? "ABSENT" : "PRESENT",
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-[#0F172A]">Attendance Record</h2>
          <p className="text-sm text-[#475569]">Batch DDIS-PAT-26A • Minimum 85% required for placement drives</p>
        </div>
        <div className="rounded-2xl bg-[#16A34A]/15 px-5 py-2.5 font-stat text-lg font-extrabold text-[#15803D]">
          92% Present
        </div>
      </div>

      <div className="rounded-[28px] border border-[#D9E5F7] bg-white p-6 soft-shadow">
        <h3 className="text-sm font-bold text-[#0F172A] mb-4">Current Month Calendar</h3>
        <div className="grid grid-cols-7 gap-2.5">
          {days.map((d) => (
            <div
              key={d.day}
              className={`rounded-xl p-3 text-center text-xs font-bold ${
                d.status === "PRESENT"
                  ? "bg-[#16A34A]/15 text-[#15803D]"
                  : "bg-red-100 text-red-700"
              }`}
            >
              Day {d.day}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
