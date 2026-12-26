import { notFound } from "next/navigation";
import { getBlogPosts } from "@/lib/data-service";
import { createMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { MagazineBlogCard } from "@/components/cards/MagazineBlogCard";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return Array.from(new Set(posts.map((p) => p.categorySlug))).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const all = await getBlogPosts();
  const match = all.find((p) => p.categorySlug === slug);
  if (!match) {
    return createMetadata({
      title: "Blog Category Not Found | DDIS Academy",
      description: "Read Digital Marketing and AI guides from DDIS Academy Patna.",
      path: `/blog/category/${slug}`,
      noIndex: true,
    });
  }
  return createMetadata({
    title: `${match.category} Articles | DDIS Academy Blog`,
    description: `Read ${match.category} guides and career insights from DDIS Academy Patna.`,
    path: `/blog/category/${slug}`,
  });
}

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const all = await getBlogPosts();
  const filtered = all.filter((p) => p.categorySlug === slug);
  if (filtered.length === 0) notFound();

  const title = filtered[0].category;

  return (
    <div className="bg-[#F8FAFF] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Blog", href: "/blog" },
            { name: title, href: `/blog/category/${slug}` },
          ]}
        />
        <h1 className="text-3xl font-extrabold text-[#0F172A] sm:text-5xl mb-8">
          {title} Guides
        </h1>
        <div className="grid gap-8 lg:grid-cols-2">
          {filtered.map((post) => (
            <MagazineBlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
