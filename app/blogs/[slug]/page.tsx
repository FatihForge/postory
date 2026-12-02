import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BlogCard } from "@/components/BlogCard";
import { NewsletterSection } from "@/components/NewsletterSection";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found — Postory",
    };
  }

  return {
    title: `${post.title} — Postory`,
    description: post.description,
  };
}

async function BlogArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter(
    (item) => item.slug !== post.slug
  ).slice(0, 4);

  return (
    <>
      <article className="mx-auto mt-8 max-w-4xl">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/blogs?category=${encodeURIComponent(post.category)}`}
              className="rounded-full bg-[#82A592] px-3.5 py-1 text-xs font-semibold text-white"
            >
              {post.category}
            </Link>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500">
              <Calendar className="h-3.5 w-3.5 text-[#82A592]" />
              {post.date}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500">
              <Clock className="h-3.5 w-3.5 text-[#82A592]" />
              {post.readTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold leading-[1.12] tracking-tight text-[#14171A]">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-neutral-600">
            {post.description}
          </p>

          <div className="flex items-center gap-3 pt-2">
            <span
              className="flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold text-white"
              style={{ backgroundColor: post.author.bg }}
            >
              {post.author.initials}
            </span>
            <div>
              <p className="text-sm font-semibold text-[#14171A]">
                {post.author.name}
              </p>
              <p className="text-xs text-neutral-500">{post.author.role}</p>
            </div>
          </div>
        </div>

        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-[28px] bg-neutral-100">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="mt-10 space-y-8">
          {post.content.map((section, idx) => (
            <section key={idx} className="space-y-4">
              {section.heading && (
                <h2 className="text-2xl font-bold tracking-tight text-[#14171A] pt-2">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className="text-base sm:text-[17px] leading-[1.8] text-neutral-700"
                >
                  {para}
                </p>
              ))}
              {section.quote && (
                <blockquote className="my-6 rounded-[24px] bg-[#F7F8F7] border-l-4 border-[#82A592] px-6 py-5 text-lg font-medium italic text-[#14171A]">
                  &ldquo;{section.quote}&rdquo;
                </blockquote>
              )}
            </section>
          ))}
        </div>
      </article>

      <section className="mt-16 rounded-[30px] border border-neutral-200/80 bg-[#F7F8F7] p-5 sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-[#14171A]">
            More from Postory
          </h2>
          <Link
            href="/blogs"
            className="rounded-full bg-[#14171A] px-4 py-1.5 text-xs font-semibold text-white"
          >
            All Stories
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {relatedPosts.map((item) => (
            <BlogCard key={item.id} post={item} />
          ))}
        </div>
      </section>
    </>
  );
}

export default function BlogDetailPage({
  params,
}: PageProps<"/blogs/[slug]">) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header variant="solid" />

      <main className="mx-auto w-full max-w-[1380px] flex-1 px-4 pt-8 sm:px-6 lg:pt-12">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-[#F7F8F7] px-4 py-1.5 text-xs font-semibold text-[#14171A] transition-colors hover:bg-neutral-200/70"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to All Blogs</span>
        </Link>

        <Suspense
          fallback={
            <div className="mx-auto mt-8 max-w-4xl space-y-4">
              <div className="h-6 w-32 rounded-full bg-neutral-200 animate-pulse" />
              <div className="h-12 w-3/4 rounded-2xl bg-neutral-200 animate-pulse" />
              <div className="aspect-[16/9] w-full rounded-[28px] bg-neutral-100 animate-pulse" />
            </div>
          }
        >
          <BlogArticleContent params={params} />
        </Suspense>

        <NewsletterSection />
      </main>

      <Footer />
    </div>
  );
}
