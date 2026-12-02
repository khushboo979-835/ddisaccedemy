import { Receipt } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function StudentPaymentsPage() {
  const installments = [
    { no: "Installment #1", amount: "₹12,500", date: "01 Sep 2026", status: "PAID", inv: "INV-2026-104" },
    { no: "Installment #2", amount: "₹10,000", date: "01 Oct 2026", status: "PAID", inv: "INV-2026-218" },
    { no: "Installment #3", amount: "₹10,000", date: "01 Dec 2026", status: "DUE", inv: "Pending" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-[#0F172A]">Fee Ledger &amp; GST Invoices</h2>
        <p className="text-sm text-[#475569]">Course: AI-Powered Digital Marketing Master (₹32,500)</p>
      </div>

      <div className="rounded-[28px] border border-[#F1E4D6] bg-white p-6 soft-shadow overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#F1E4D6] text-xs uppercase text-[#64748B]">
              <th className="py-3">Plan</th>
              <th className="py-3">Amount</th>
              <th className="py-3">Date</th>
              <th className="py-3">Status</th>
              <th className="py-3">Invoice</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1E4D6]">
            {installments.map((row) => (
              <tr key={row.no}>
                <td className="py-3.5 font-bold text-[#0F172A]">{row.no}</td>
                <td className="py-3.5 font-stat font-bold">{row.amount}</td>
                <td className="py-3.5 text-[#475569]">{row.date}</td>
                <td className="py-3.5">
                  <Badge variant={row.status === "PAID" ? "success" : "warning"}>{row.status}</Badge>
                </td>
                <td className="py-3.5 text-xs font-semibold text-[#F97316]">
                  <Receipt className="inline h-3.5 w-3.5 mr-1" /> {row.inv}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
