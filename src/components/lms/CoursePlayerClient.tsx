"use client";

import { useState } from "react";
import { CheckCircle2, FileText, MessageSquare, PlayCircle } from "lucide-react";
import type { CourseCardData } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";

export function CoursePlayerClient({ course }: { course: CourseCardData }) {
  const flatLessons = course.modules.flatMap((m, mIdx) =>
    m.lessons.map((l, lIdx) => ({ ...l, key: `${mIdx}-${lIdx}`, moduleTitle: m.title }))
  );

  const [activeKey, setActiveKey] = useState(flatLessons[0]?.key || "0-0");
  const [completed, setCompleted] = useState<string[]>([flatLessons[0]?.key || "0-0"]);
  const [tab, setTab] = useState<"notes" | "resources" | "qa">("notes");
  const [question, setQuestion] = useState("");
  const [questions, setQuestions] = useState<string[]>([
    "How do we verify domain ownership inside Meta Business Manager?",
  ]);

  const activeLesson = flatLessons.find((l) => l.key === activeKey) || flatLessons[0];
  const isDone = completed.includes(activeKey);

  const toggleComplete = () => {
    setCompleted((prev) =>
      prev.includes(activeKey) ? prev.filter((k) => k !== activeKey) : [...prev, activeKey]
    );
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Main Video & Tabs */}
      <div className="lg:col-span-8 space-y-5">
        <div className="overflow-hidden rounded-[28px] border border-[#F1E4D6] bg-[#0F172A] aspect-video flex flex-col items-center justify-center text-white p-6 text-center">
          <PlayCircle className="h-16 w-16 text-[#F97316]" />
          <p className="mt-3 text-lg font-bold">{activeLesson?.title}</p>
          <p className="text-xs text-slate-400">
            {activeLesson?.moduleTitle} • {activeLesson?.duration}
          </p>
          <p className="mt-4 rounded-full bg-white/10 px-4 py-1 text-[11px] text-slate-300">
            HD Lesson Stream Ready (Bunny Stream / YouTube Unlisted Embed)
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-[#F1E4D6] bg-white p-5">
          <div>
            <h2 className="text-lg font-extrabold text-[#0F172A]">{activeLesson?.title}</h2>
            <p className="text-xs text-[#64748B]">
              Progress: {completed.length}/{flatLessons.length} lessons completed
            </p>
          </div>
          <Button
            variant={isDone ? "teal" : "default"}
            onClick={toggleComplete}
          >
            <CheckCircle2 className="h-4 w-4" />
            {isDone ? "Completed" : "Mark as Complete"}
          </Button>
        </div>

        {/* Lesson Tabs */}
        <div className="rounded-[28px] border border-[#F1E4D6] bg-white p-6">
          <div className="flex gap-2 border-b border-[#F1E4D6] pb-3">
            {(["notes", "resources", "qa"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`rounded-xl px-4 py-2 text-xs font-bold uppercase cursor-pointer ${
                  tab === t ? "bg-[#F97316] text-white" : "bg-[#FFFBF7] text-[#475569]"
                }`}
              >
                {t === "qa" ? "Q&A Discussion" : t}
              </button>
            ))}
          </div>

          {tab === "notes" && (
            <div className="mt-4 text-sm leading-relaxed text-[#475569] space-y-2">
              <p className="font-bold text-[#0F172A]">Key Lesson Takeaways</p>
              <p>
                Focus on mapping buyer intent before configuring campaign objectives.
                Always verify GTM preview events before allocating daily ad spend.
              </p>
            </div>
          )}

          {tab === "resources" && (
            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-between rounded-2xl border border-[#F1E4D6] bg-[#FFFBF7] p-3.5 text-sm">
                <span className="flex items-center gap-2 font-semibold text-[#0F172A]">
                  <FileText className="h-4 w-4 text-[#F97316]" /> Campaign Launch Checklist.pdf
                </span>
                <Badge variant="default">Download</Badge>
              </div>
            </div>
          )}

          {tab === "qa" && (
            <div className="mt-4 space-y-4">
              <div className="space-y-2">
                {questions.map((q, idx) => (
                  <div key={idx} className="rounded-2xl bg-[#FFFBF7] border border-[#F1E4D6] p-3 text-sm">
                    <MessageSquare className="inline h-3.5 w-3.5 mr-1.5 text-[#F97316]" />
                    {q}
                  </div>
                ))}
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!question.trim()) return;
                  setQuestions((p) => [...p, question.trim()]);
                  setQuestion("");
                }}
                className="space-y-2"
              >
                <Textarea
                  placeholder="Ask your mentor a question about this lesson..."
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                />
                <Button size="sm" type="submit">Post Question</Button>
              </form>
            </div>
          )}
        </div>
      </div>

      {/* Right Lesson Sidebar */}
      <aside className="lg:col-span-4 rounded-[28px] border border-[#F1E4D6] bg-white p-5 h-fit">
        <h3 className="text-base font-extrabold text-[#0F172A] mb-4">Course Curriculum</h3>
        <div className="space-y-4">
          {course.modules.map((mod, mIdx) => (
            <div key={mIdx}>
              <p className="text-xs font-bold uppercase text-[#F97316] mb-2">{mod.title}</p>
              <div className="space-y-1.5">
                {mod.lessons.map((l, lIdx) => {
                  const key = `${mIdx}-${lIdx}`;
                  const active = key === activeKey;
                  const done = completed.includes(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveKey(key)}
                      className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? "bg-[#FFF3E8] text-[#C2410C] border border-[#F97316]/30"
                          : "hover:bg-[#FFFBF7] text-[#0F172A]"
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate pr-2">
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 ${
                            done ? "text-[#16A34A]" : "text-[#CBD5E1]"
                          }`}
                        />
                        <span className="truncate">{l.title}</span>
                      </span>
                      <span className="shrink-0 text-[10px] text-[#64748B]">{l.duration}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
