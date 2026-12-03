"use client";

import { useState } from "react";
import { CheckCircle2, Clock, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const QUESTIONS = [
  {
    prompt: "Which metric best measures how well a Meta ad stops users from scrolling?",
    options: ["CPC", "Thumbstop Ratio (3-sec video plays / impressions)", "Bounce Rate", "Domain Rating"],
    correct: 1,
  },
  {
    prompt: "In Google Ads, what determines Ad Rank alongside your bid?",
    options: ["Quality Score & expected impact of ad assets", "Only daily budget", "Instagram followers", "WordPress theme"],
    correct: 0,
  },
  {
    prompt: "Which JSON-LD schema type displays expandable Q&As in Google Search results?",
    options: ["Person", "FAQPage", "ImageObject", "Offer"],
    correct: 1,
  },
];

export default function StudentQuizzesPage() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = QUESTIONS.reduce(
    (acc, q, idx) => (answers[idx] === q.correct ? acc + 1 : acc),
    0
  );
  const pct = Math.round((score / QUESTIONS.length) * 100);

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-[#0F172A]">Timed Assessment Quiz</h2>
          <p className="text-sm text-[#475569]">Performance Marketing &amp; SEO Checkpoint</p>
        </div>
        <Badge variant="violet">
          <Clock className="h-3.5 w-3.5" /> 15 Mins
        </Badge>
      </div>

      {submitted && (
        <div className="rounded-[28px] border border-[#16A34A]/30 bg-[#16A34A]/10 p-6 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-[#15803D]">Auto-Graded Result</p>
            <p className="font-stat text-3xl font-extrabold text-[#0F172A]">
              {score}/{QUESTIONS.length} ({pct}%)
            </p>
          </div>
          <Button
            variant="outline"
            onClick={() => {
              setAnswers({});
              setSubmitted(false);
            }}
          >
            <RotateCcw className="h-4 w-4" /> Retake
          </Button>
        </div>
      )}

      <div className="space-y-4">
        {QUESTIONS.map((q, qIdx) => (
          <div key={qIdx} className="rounded-[26px] border border-[#D9E5F7] bg-white p-6 soft-shadow">
            <p className="font-bold text-[#0F172A]">
              Q{qIdx + 1}. {q.prompt}
            </p>
            <div className="mt-3 space-y-2">
              {q.options.map((opt, oIdx) => {
                const picked = answers[qIdx] === oIdx;
                const isCorrect = submitted && q.correct === oIdx;
                return (
                  <button
                    key={oIdx}
                    type="button"
                    disabled={submitted}
                    onClick={() => setAnswers((p) => ({ ...p, [qIdx]: oIdx }))}
                    className={`w-full flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                      isCorrect
                        ? "border-[#16A34A] bg-[#16A34A]/10 text-[#15803D]"
                        : picked
                        ? "border-[#0057E7] bg-[#EAF2FF] text-[#003899]"
                        : "border-[#D9E5F7] bg-[#F8FAFF] text-[#0F172A]"
                    }`}
                  >
                    <span>{opt}</span>
                    {isCorrect && <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {!submitted && (
        <Button size="lg" onClick={() => setSubmitted(true)}>
          Submit &amp; Auto-Grade Quiz
        </Button>
      )}
    </div>
  );
}
