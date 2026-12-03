"use client";

import { useState } from "react";
import { CheckCircle2, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function InstructorLessonsPage() {
  const [title, setTitle] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [saved, setSaved] = useState(false);

  return (
    <div className="max-w-2xl space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Upload Course Lesson</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSaved(true);
          setTitle("");
          setVideoUrl("");
        }}
        className="rounded-[28px] border border-[#D9E5F7] bg-white p-7 soft-shadow space-y-4"
      >
        <Select defaultValue="AI-Powered Digital Marketing Master">
          <option>AI-Powered Digital Marketing Master</option>
          <option>Generative AI &amp; Marketing Automation Pro</option>
          <option>SEO &amp; GMB Mastery</option>
        </Select>
        <Input
          required
          placeholder="Lesson Title (e.g. Server-Side Meta CAPI Setup)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <Input
          required
          type="url"
          placeholder="Bunny Stream / Unlisted YouTube / Vimeo URL"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
        />
        <Textarea placeholder="Lesson notes & workbook summary..." />
        {saved && (
          <p className="flex items-center gap-1.5 text-xs font-bold text-[#16A34A]">
            <CheckCircle2 className="h-4 w-4" /> Lesson published to student LMS!
          </p>
        )}
        <Button type="submit">
          <UploadCloud className="h-4 w-4" /> Publish Lesson
        </Button>
      </form>
    </div>
  );
}
