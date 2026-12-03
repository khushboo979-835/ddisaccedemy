"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, GitCompare, Search, SlidersHorizontal, X } from "lucide-react";
import type { CourseCardData } from "@/types";
import { FoldedCourseCard } from "@/components/cards/FoldedCourseCard";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

export function CoursesCatalogClient({ courses }: { courses: CourseCardData[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [level, setLevel] = useState("ALL");
  const [mode, setMode] = useState("ALL");
  const [sort, setSort] = useState("featured");
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const categories = useMemo(
    () => Array.from(new Set(courses.map((c) => c.category))),
    [courses]
  );

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    const list = courses.filter((c) => {
      if (category !== "ALL" && c.category !== category) return false;
      if (level !== "ALL" && c.level !== level) return false;
      if (mode !== "ALL" && c.mode !== mode) return false;
      if (
        q &&
        !c.title.toLowerCase().includes(q) &&
        !c.shortDesc.toLowerCase().includes(q) &&
        !c.tools.some((t) => t.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });

    if (sort === "price-asc") {
      return [...list].sort(
        (a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price)
      );
    }
    if (sort === "price-desc") {
      return [...list].sort(
        (a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price)
      );
    }
    return list;
  }, [courses, search, category, level, mode, sort]);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const compareCourses = courses.filter((c) => compareIds.includes(c.id));

  return (
    <div>
      {/* Filter Controls */}
      <div className="rounded-[28px] border border-[#D9E5F7] bg-white p-5 soft-shadow">
        <div className="grid gap-3 md:grid-cols-5">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
            <Input
              placeholder="Search course, SEO, Google Ads, ChatGPT..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="ALL">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </Select>

          <Select value={level} onChange={(e) => setLevel(e.target.value)}>
            <option value="ALL">All Levels</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
            <option value="Career Track">Career Track</option>
          </Select>

          <div className="flex gap-2">
            <Select value={mode} onChange={(e) => setMode(e.target.value)}>
              <option value="ALL">Any Mode</option>
              <option value="Offline + Live">Offline + Live</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Online Live">Online Live</option>
            </Select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#D9E5F7] pt-3 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#475569]">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#0057E7]" />
            Showing {filtered.length} of {courses.length} programs
          </span>
          <div className="flex items-center gap-3">
            <Select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="h-9 w-44 text-xs"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Fee: Low to High</option>
              <option value="price-desc">Fee: High to Low</option>
            </Select>

            {compareIds.length > 0 && (
              <Button size="sm" variant="teal" onClick={() => setCompareOpen(true)}>
                <GitCompare className="h-3.5 w-3.5" /> Compare ({compareIds.length}/3)
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Course Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-[28px] border border-[#D9E5F7] bg-white p-12 text-center">
          <h3 className="text-lg font-bold text-[#0F172A]">No matching courses found</h3>
          <p className="mt-1 text-sm text-[#475569]">
            Reset filters or search for SEO, Meta Ads, or AI Marketing.
          </p>
          <Button
            className="mt-4"
            variant="outline"
            onClick={() => {
              setSearch("");
              setCategory("ALL");
              setLevel("ALL");
              setMode("ALL");
            }}
          >
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => {
            const selected = compareIds.includes(course.id);
            return (
              <div key={course.id} className="flex flex-col gap-2">
                <FoldedCourseCard course={course} />
                <button
                  type="button"
                  onClick={() => toggleCompare(course.id)}
                  className={`self-end rounded-xl px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                    selected
                      ? "bg-[#0284C7] text-white"
                      : "bg-white border border-[#D9E5F7] text-[#475569] hover:border-[#0057E7]"
                  }`}
                >
                  {selected ? "✓ Added to Compare" : "+ Compare Course"}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Comparison Drawer Modal */}
      {compareOpen && compareCourses.length > 0 && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setCompareOpen(false)}
        >
          <div
            className="w-full max-w-4xl rounded-[32px] bg-white p-6 sm:p-8 elevated-shadow max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-extrabold text-[#0F172A]">
                Compare DDIS Courses
              </h3>
              <button
                type="button"
                onClick={() => setCompareOpen(false)}
                className="rounded-xl p-2 hover:bg-[#EAF2FF] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-[#D9E5F7]">
                    <th className="py-3 pr-4 text-xs uppercase text-[#64748B]">Feature</th>
                    {compareCourses.map((c) => (
                      <th key={c.id} className="py-3 px-4 font-bold text-[#0F172A]">
                        {c.title}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D9E5F7]">
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#475569]">Duration</td>
                    {compareCourses.map((c) => (
                      <td key={c.id} className="py-3 px-4">{c.duration}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#475569]">Level</td>
                    {compareCourses.map((c) => (
                      <td key={c.id} className="py-3 px-4">{c.level}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#475569]">Mode</td>
                    {compareCourses.map((c) => (
                      <td key={c.id} className="py-3 px-4">{c.mode}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#475569]">Fee</td>
                    {compareCourses.map((c) => (
                      <td key={c.id} className="py-3 px-4 font-stat font-bold text-[#0057E7]">
                        {formatCurrency(c.discountPrice ?? c.price)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#475569]">Action</td>
                    {compareCourses.map((c) => (
                      <td key={c.id} className="py-3 px-4">
                        <Link href={`/courses/${c.slug}`}>
                          <Button size="sm">
                            View <ArrowRight className="h-3.5 w-3.5" />
                          </Button>
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
