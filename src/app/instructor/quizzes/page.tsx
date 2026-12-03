"use client";

import { useState } from "react";
import { CheckCircle2, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function InstructorQuizzesPage() {
  const [created, setCreated] = useState(false);

  return (
    <div className="max-w-2xl space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Quiz Builder</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setCreated(true);
        }}
        className="rounded-[28px] border border-[#D9E5F7] bg-white p-7 soft-shadow space-y-4"
      >
        <Input required placeholder="Quiz Title (e.g. GA4 & GTM Weekly Check)" />
        <Input required type="number" placeholder="Timer (minutes)" defaultValue="20" />
        <Input required placeholder="Sample Question Prompt" />
        <div className="grid grid-cols-2 gap-2">
          <Input required placeholder="Option A" />
          <Input required placeholder="Option B" />
          <Input required placeholder="Option C" />
          <Input required placeholder="Option D" />
        </div>
        {created && (
          <p className="flex items-center gap-1.5 text-xs font-bold text-[#16A34A]">
            <CheckCircle2 className="h-4 w-4" /> Quiz published with auto-grading!
          </p>
        )}
        <Button type="submit">
          <PlusCircle className="h-4 w-4" /> Create Timed Quiz
        </Button>
      </form>
    </div>
  );
}
