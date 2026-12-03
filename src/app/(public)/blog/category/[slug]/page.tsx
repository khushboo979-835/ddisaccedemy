import { getBlogPosts } from "@/lib/data-service";
import { createMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { MagazineBlogCard } from "@/components/cards/MagazineBlogCard";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const label = slug.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
  return createMetadata({
    title: `${label} Articles | DDIS Academy Blog`,
    description: `Read ${label} guides and career insights from DDIS Academy Patna.`,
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
  const title = filtered[0]?.category || slug.replace(/-/g, " ").toUpperCase();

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
          {(filtered.length > 0 ? filtered : all).map((post) => (
            <MagazineBlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
