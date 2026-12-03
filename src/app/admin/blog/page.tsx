"use client";

import { useState } from "react";
import { CheckCircle2, FileText } from "lucide-react";
import { publishBlogArticleAction } from "@/actions/admin-actions";
import { RichEditor } from "@/components/admin/RichEditor";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function AdminBlogCmsPage() {
  const [title, setTitle] = useState("Digital Marketing Career Scope in Patna 2026");
  const [content, setContent] = useState(
    "<p>Write SEO-optimized articles for Patna learners with clean H2 headings...</p>"
  );
  const [published, setPublished] = useState(false);

  const seoScore = Math.min(100, 55 + (title.length > 35 ? 25 : 10) + (content.length > 80 ? 20 : 5));

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-extrabold text-[#0F172A]">Blog CMS (Tiptap + SEO Score)</h2>
        <Badge variant="success">SEO Score: {seoScore}/100</Badge>
      </div>

      <div className="rounded-[28px] border border-[#D9E5F7] bg-white p-6 soft-shadow space-y-4">
        <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Article Title" />
        <RichEditor content={content} onChange={setContent} />
        {published && (
          <p className="flex items-center gap-1.5 text-xs font-bold text-[#16A34A]">
            <CheckCircle2 className="h-4 w-4" /> Article saved &amp; published to /blog!
          </p>
        )}
        <Button
          onClick={async () => {
            await publishBlogArticleAction({ title, content });
            setPublished(true);
          }}
        >
          <FileText className="h-4 w-4" /> Publish Article
        </Button>
      </div>
    </div>
  );
}
