import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";
import type { BlogPost } from "@/data/blogs";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-[24px] border border-neutral-200/80 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(0,0,0,0.07)]">
      <Link
        href={`/blogs/${post.slug}`}
        className="relative block aspect-[4/3.4] w-full overflow-hidden bg-neutral-100"
      >
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15" />

        {/* Category Badge */}
        <span className="absolute top-3.5 left-3.5 inline-flex items-center rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#14171A] shadow-sm backdrop-blur-sm">
          {post.category}
        </span>

        {/* Read Time Pill */}
        <span className="absolute top-3.5 right-3.5 inline-flex items-center rounded-full border border-white/30 bg-black/35 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
          {post.readTime}
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          {/* Date */}
          <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-neutral-500">
            <Calendar className="h-3.5 w-3.5 text-[#82A592]" />
            <time dateTime={post.date}>{post.date}</time>
          </div>

          {/* Title */}
          <h3 className="text-base sm:text-[17px] font-bold leading-snug tracking-tight text-[#14171A] line-clamp-2 transition-colors group-hover:text-[#5B7E6B]">
            <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
          </h3>

          {/* Description */}
          <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-neutral-600 line-clamp-2">
            {post.description}
          </p>
        </div>

        {/* Card Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3.5">
          <div className="flex items-center gap-2">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold text-white"
              style={{ backgroundColor: post.author.bg }}
            >
              {post.author.initials}
            </span>
            <span className="text-xs font-medium text-neutral-700 truncate max-w-[120px]">
              {post.author.name}
            </span>
          </div>

          <Link
            href={`/blogs/${post.slug}`}
            aria-label={`Read ${post.title}`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-[#14171A] transition-all duration-200 group-hover:bg-[#14171A] group-hover:text-white"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
