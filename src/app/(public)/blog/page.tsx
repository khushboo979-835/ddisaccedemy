import Link from "next/link";
import { getBlogPosts } from "@/lib/data-service";
import { createMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { MagazineBlogCard } from "@/components/cards/MagazineBlogCard";
import { CtaBandSection } from "@/components/sections/CtaBandSection";

export const metadata = createMetadata({
  title: "AI & Digital Marketing Blog (Patna Career Guides) | DDIS",
  description:
    "Read SEO, Google Ads, Meta Ads, AI marketing tools, salary insights & digital marketing career guides for Patna & Bihar.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const categories = Array.from(
    new Map(posts.map((p) => [p.categorySlug, p.category])).entries()
  );

  return (
    <div className="bg-[#FFFBF7] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ name: "Blog", href: "/blog" }]} />

        <div className="max-w-3xl mb-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#F97316]">
            DDIS Editorial &amp; Playbooks
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-[#0F172A] sm:text-5xl">
            AI &amp; Digital Marketing Career Blog
          </h1>
          <div className="mt-5 flex flex-wrap gap-2">
            {categories.map(([slug, name]) => (
              <Link
                key={slug}
                href={`/blog/category/${slug}`}
                className="rounded-full border border-[#F1E4D6] bg-white px-4 py-1.5 text-xs font-bold text-[#0F172A] hover:border-[#F97316] hover:text-[#F97316]"
              >
                {name}
              </Link>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {posts.map((post) => (
            <MagazineBlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>

      <CtaBandSection />
    </div>
  );
}
