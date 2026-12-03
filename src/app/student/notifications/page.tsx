import { Bell } from "lucide-react";

const NOTIFS = [
  { title: "New Assignment Graded", body: "Meta Ads 3-Angle Creative Hook Deck scored 94/100.", time: "2h ago" },
  { title: "Live Lab Today at 5 PM", body: "Google Ads Search & Quality Score Lab starts at 5:00 PM IST.", time: "5h ago" },
  { title: "Campus Placement Drive", body: "8 recruiters confirmed for Friday Patna Drive.", time: "1d ago" },
];

export default function StudentNotificationsPage() {
  return (
    <div className="max-w-3xl space-y-5">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Notifications</h2>
      <div className="space-y-3">
        {NOTIFS.map((n, idx) => (
          <div key={idx} className="flex items-start gap-3 rounded-2xl border border-[#D9E5F7] bg-white p-5 soft-shadow">
            <Bell className="mt-0.5 h-5 w-5 text-[#0057E7] shrink-0" />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="font-bold text-[#0F172A]">{n.title}</p>
                <span className="text-xs text-[#64748B]">{n.time}</span>
              </div>
              <p className="mt-1 text-sm text-[#475569]">{n.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
