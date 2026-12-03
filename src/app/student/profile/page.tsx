"use client";

import { useState } from "react";
import { CheckCircle2, Save } from "lucide-react";
import { updateStudentPublicProfileAction } from "@/actions/lms-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function StudentProfilePage() {
  const [bio, setBio] = useState(
    "Performance marketer from Chitragupta Nagar, Patna specializing in Google Ads & AI funnel automation."
  );
  const [skills, setSkills] = useState("Google Ads, Meta Ads, ChatGPT, GA4, Technical SEO");
  const [isPublic, setIsPublic] = useState(true);
  const [saved, setSaved] = useState(false);

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-[#0F172A]">Edit Public ID Pass Profile</h2>
        <p className="text-sm text-[#475569]">Changes reflect on your public Student ID Pass card.</p>
      </div>

      <form
        onSubmit={async (e) => {
          e.preventDefault();
          await updateStudentPublicProfileAction({
            bio,
            skills: skills.split(",").map((s) => s.trim()).filter(Boolean),
            isPublic,
          });
          setSaved(true);
        }}
        className="rounded-[28px] border border-[#D9E5F7] bg-white p-7 soft-shadow space-y-4"
      >
        <div>
          <label className="mb-1 block text-xs font-bold text-[#0F172A]">Headline Bio</label>
          <Textarea value={bio} onChange={(e) => setBio(e.target.value)} />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-[#0F172A]">Skills (comma separated)</label>
          <Input value={skills} onChange={(e) => setSkills(e.target.value)} />
        </div>
        <label className="flex items-center gap-2.5 text-sm font-semibold text-[#0F172A]">
          <input
            type="checkbox"
            checked={isPublic}
            onChange={(e) => setIsPublic(e.target.checked)}
            className="h-4 w-4 accent-[#0057E7]"
          />
          Show my ID Pass publicly on /students for recruiters
        </label>

        {saved && (
          <p className="flex items-center gap-1.5 text-xs font-bold text-[#16A34A]">
            <CheckCircle2 className="h-4 w-4" /> Profile preferences saved!
          </p>
        )}

        <Button type="submit">
          <Save className="h-4 w-4" /> Save Public Profile
        </Button>
      </form>
    </div>
  );
}
