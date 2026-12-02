import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import { BlogPostData } from "@/types";
import { formatDate } from "@/lib/utils";

export function MagazineBlogCard({ post }: { post: BlogPostData }) {
  return (
    <article className="group relative flex flex-col sm:flex-row items-stretch rounded-[28px] border border-[#F1E4D6] bg-white p-4 sm:p-5 soft-shadow transition-all duration-300 hover:-translate-y-1 hover:elevated-shadow sm:ml-4">
      {/* Bleeding-out image frame */}
      <Link
        href={`/blog/${post.slug}`}
        className="relative mb-4 sm:mb-0 sm:-ml-9 sm:mr-5 h-48 sm:h-auto sm:w-44 shrink-0 overflow-hidden rounded-2xl shadow-md"
      >
        <Image
          src={post.coverImage}
          alt={post.title}
          width={360}
          height={240}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-full bg-[#F97316] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow">
          {post.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between py-1">
        <div>
          <div className="flex items-center gap-3 text-xs font-medium text-[#64748B]">
            <span>{formatDate(post.publishedAt)}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3 text-[#F97316]" /> {post.readTime}
            </span>
          </div>

          <Link href={`/blog/${post.slug}`}>
            <h3 className="mt-2 text-lg font-bold text-[#0F172A] group-hover:text-[#F97316] transition-colors line-clamp-2">
              {post.title}
            </h3>
          </Link>

          <p className="mt-2 text-sm text-[#475569] line-clamp-2">{post.excerpt}</p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#F1E4D6] pt-3">
          <span className="text-xs font-semibold text-[#0F172A]">{post.authorName}</span>
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#F97316] group-hover:gap-2 transition-all"
          >
            Read Guide <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
