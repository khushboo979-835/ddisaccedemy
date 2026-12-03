import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Clock, User } from "lucide-react";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/data-service";
import { createMetadata, getArticleJsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { LeadForm } from "@/components/forms/LeadForm";
import { MagazineBlogCard } from "@/components/cards/MagazineBlogCard";
import { Badge } from "@/components/ui/badge";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) {
    return createMetadata({
      title: "Article | DDIS Academy Blog",
      description: "Digital marketing and AI guides.",
      path: `/blog/${slug}`,
    });
  }
  return createMetadata({
    title: `${post.title} | DDIS Academy`,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    ogImage: post.coverImage,
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = (await getBlogPosts()).filter((p) => p.slug !== post.slug).slice(0, 2);
  const blocks = post.content.split("\n\n");

  return (
    <div className="bg-[#F8FAFF] py-10">
      <JsonLd
        data={getArticleJsonLd({
          title: post.title,
          description: post.excerpt,
          slug: post.slug,
          authorName: post.authorName,
          publishedAt: post.publishedAt,
          image: post.coverImage,
        })}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Blog", href: "/blog" },
            { name: post.title, href: `/blog/${post.slug}` },
          ]}
        />

        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <article className="lg:col-span-8 rounded-[32px] border border-[#D9E5F7] bg-white p-6 sm:p-10 soft-shadow">
            <Badge variant="primary">{post.category}</Badge>
            <h1 className="mt-4 text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
              {post.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#64748B]">
              <span className="inline-flex items-center gap-1.5 text-[#0F172A]">
                <User className="h-4 w-4 text-[#0057E7]" /> {post.authorName} ({post.authorRole})
              </span>
              <span>{formatDate(post.publishedAt)}</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-[#0284C7]" /> {post.readTime}
              </span>
            </div>

            <Image
              src={post.coverImage}
              alt={post.title}
              width={900}
              height={600}
              className="mt-6 h-64 sm:h-80 w-full rounded-3xl object-cover"
            />

            <div className="mt-8 space-y-5 text-base leading-relaxed text-[#334155]">
              {blocks.map((block, idx) => {
                if (block.startsWith("## ")) {
                  return (
                    <h2 key={idx} className="pt-3 text-2xl font-extrabold text-[#0F172A]">
                      {block.replace("## ", "")}
                    </h2>
                  );
                }
                if (block.startsWith("### ")) {
                  return (
                    <h3 key={idx} className="pt-2 text-xl font-bold text-[#0F172A]">
                      {block.replace("### ", "")}
                    </h3>
                  );
                }
                return <p key={idx}>{block}</p>;
              })}
            </div>

            <div className="mt-8 flex flex-wrap gap-2 border-t border-[#D9E5F7] pt-6">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-xl bg-[#EAF2FF] px-3 py-1 text-xs font-bold text-[#003899]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </article>

          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="rounded-[28px] border border-[#D9E5F7] bg-white p-6 elevated-shadow">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0057E7]">
                Free Patna Demo Class
              </p>
              <h2 className="mt-1 text-lg font-extrabold text-[#0F172A] mb-4">
                Want to Master These Skills Hands-On?
              </h2>
              <LeadForm source={`BLOG_${post.slug}`} ctaLabel="Book Free Demo" />
            </div>

            <div className="rounded-[28px] border border-[#D9E5F7] bg-[#0F172A] p-6 text-white">
              <h3 className="text-base font-bold">Popular Patna Courses</h3>
              <ul className="mt-3 space-y-2 text-xs text-slate-300">
                <li>
                  <Link href="/digital-marketing-course-in-patna" className="hover:text-[#0057E7]">
                    &rarr; Digital Marketing Course in Patna
                  </Link>
                </li>
                <li>
                  <Link href="/ai-course-in-patna" className="hover:text-[#0057E7]">
                    &rarr; AI Course in Patna
                  </Link>
                </li>
                <li>
                  <Link href="/seo-course-in-patna" className="hover:text-[#0057E7]">
                    &rarr; SEO Course in Patna
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>

        <div className="mt-14">
          <h2 className="text-2xl font-extrabold text-[#0F172A] mb-6">Related Guides</h2>
          <div className="grid gap-8 lg:grid-cols-2">
            {related.map((p) => (
              <MagazineBlogCard key={p.id} post={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
