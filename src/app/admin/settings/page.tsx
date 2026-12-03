"use client";

import { useState } from "react";
import { CheckCircle2, Save } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AdminSettingsPage() {
  const [name, setName] = useState(siteConfig.name);
  const [phone, setPhone] = useState(siteConfig.phone);
  const [address, setAddress] = useState(siteConfig.address.full);
  const [saved, setSaved] = useState(false);

  return (
    <div className="max-w-2xl space-y-6">
      <h2 className="text-2xl font-extrabold text-[#0F172A]">Site Config, NAP &amp; Tracking IDs</h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSaved(true);
        }}
        className="rounded-[28px] border border-[#D9E5F7] bg-white p-7 soft-shadow space-y-4"
      >
        <div>
          <label className="text-xs font-bold text-[#0F172A]">Academy Name</label>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label className="text-xs font-bold text-[#0F172A]">Primary Phone (NAP)</label>
          <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
        <div>
          <label className="text-xs font-bold text-[#0F172A]">Patna Campus Address</label>
          <Input value={address} onChange={(e) => setAddress(e.target.value)} />
        </div>
        <div>
          <label className="text-xs font-bold text-[#0F172A]">Google Business Profile Review URL</label>
          <Input defaultValue={siteConfig.gmb.reviewUrl} />
        </div>
        {saved && (
          <p className="flex items-center gap-1.5 text-xs font-bold text-[#16A34A]">
            <CheckCircle2 className="h-4 w-4" /> Settings saved!
          </p>
        )}
        <Button type="submit">
          <Save className="h-4 w-4" /> Save Site Settings
        </Button>
      </form>
    </div>
  );
}
