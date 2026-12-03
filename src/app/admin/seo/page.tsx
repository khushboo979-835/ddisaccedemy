"use client";

import { useState } from "react";
import { CheckCircle2, Globe } from "lucide-react";
import { saveSeoMetadataAction } from "@/actions/admin-actions";
import { PATNA_SEO_PAGES } from "@/data/patna-seo-pages";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function AdminSeoManagerPage() {
  const pages = Object.values(PATNA_SEO_PAGES);
  const [selectedSlug, setSelectedSlug] = useState(pages[0].slug);
  const current = pages.find((p) => p.slug === selectedSlug) || pages[0];
  const [title, setTitle] = useState(current.metaTitle);
  const [desc, setDesc] = useState(current.metaDesc);
  const [saved, setSaved] = useState(false);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Pages &amp; Local SEO Manager</h2>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-[28px] border border-[#D9E5F7] bg-white p-5 soft-shadow space-y-2">
          <p className="text-xs font-bold uppercase text-[#0057E7]">Tracked Patna Keyword Pages</p>
          {pages.map((p) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => {
                setSelectedSlug(p.slug);
                setTitle(p.metaTitle);
                setDesc(p.metaDesc);
                setSaved(false);
              }}
              className={`w-full flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-left text-xs font-bold cursor-pointer ${
                p.slug === selectedSlug ? "bg-[#EAF2FF] text-[#003899]" : "hover:bg-[#F8FAFF]"
              }`}
            >
              <span>/{p.slug}</span>
              <Badge variant="teal">{p.keyword}</Badge>
            </button>
          ))}
        </div>

        <div className="lg:col-span-7 rounded-[28px] border border-[#D9E5F7] bg-white p-6 soft-shadow space-y-4">
          <p className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
            <Globe className="h-4 w-4 text-[#0057E7]" /> Edit Meta Tags for /{selectedSlug}
          </p>
          <div>
            <label className="text-xs font-bold text-[#475569]">
              Meta Title ({title.length}/60 chars)
            </label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-bold text-[#475569]">
              Meta Description ({desc.length}/155 chars)
            </label>
            <Input value={desc} onChange={(e) => setDesc(e.target.value)} />
          </div>
          {saved && (
            <p className="flex items-center gap-1.5 text-xs font-bold text-[#16A34A]">
              <CheckCircle2 className="h-4 w-4" /> SEO metadata updated &amp; sitemap queued!
            </p>
          )}
          <Button
            onClick={async () => {
              await saveSeoMetadataAction({
                path: `/${selectedSlug}`,
                title,
                description: desc,
                keywords: [current.keyword],
              });
              setSaved(true);
            }}
          >
            Save SEO Metadata
          </Button>
        </div>
      </div>
    </div>
  );
}
