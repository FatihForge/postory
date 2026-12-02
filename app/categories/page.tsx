import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/data/blogs";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { NewsletterSection } from "@/components/NewsletterSection";

export const metadata: Metadata = {
  title: "Categories — Postory",
  description:
    "Browse Postory editorial categories across Design, Technology, Travel, Lifestyle, and Wellness.",
};

const CATEGORY_DETAILS: Record<
  string,
  { tagline: string; image: string }
> = {
  Design: {
    tagline:
      "Calm interfaces, spatial typography, and tactile digital aesthetics.",
    image: "/images/blog-design.jpg",
  },
  Technology: {
    tagline:
      "Full-stack architecture, web performance, and resilient engineering.",
    image: "/images/blog-tech.jpg",
  },
  Travel: {
    tagline:
      "Slow field journals across alpine pine ridges and coastal horizons.",
    image: "/images/blog-travel.jpg",
  },
  Lifestyle: {
    tagline:
      "Unhurried morning routines, analog reading, and studio culture.",
    image: "/images/blog-lifestyle.jpg",
  },
  Wellness: {
    tagline:
      "Outdoor endurance, cold-water clarity, and mindful daily balance.",
    image: "/images/blog-wellness.jpg",
  },
};

export default function CategoriesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header variant="solid" />

      <main className="mx-auto w-full max-w-[1380px] flex-1 px-4 pt-10 sm:px-6 lg:pt-14">
        <div className="mb-10 max-w-2xl space-y-3">
          <span className="inline-flex items-center rounded-full border border-neutral-200 bg-[#F7F8F7] px-3.5 py-1 text-xs font-medium text-neutral-600">
            Topics
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#14171A]">
            Browse by Category
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-neutral-600">
            Pick a topic track to explore curated stories, practical guides, and
            field notes written by our editorial team.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BLOG_CATEGORIES.map((category) => {
            const detail = CATEGORY_DETAILS[category];
            const count = BLOG_POSTS.filter(
              (post) => post.category === category
            ).length;

            return (
              <Link
                key={category}
                href={`/blogs?category=${encodeURIComponent(category)}`}
                className="group relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-[28px] bg-neutral-900 p-6 text-white shadow-sm"
              >
                <Image
                  src={detail.image}
                  alt={category}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="rounded-full bg-white/95 px-3.5 py-1 text-xs font-semibold text-[#14171A]">
                    {category}
                  </span>
                  <span className="rounded-full border border-white/35 bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
                    {count} {count === 1 ? "Article" : "Articles"}
                  </span>
                </div>

                <div className="relative z-10 flex items-end justify-between gap-4">
                  <div className="space-y-1.5">
                    <h2 className="text-2xl font-bold">{category}</h2>
                    <p className="text-xs sm:text-sm leading-relaxed text-white/85">
                      {detail.tagline}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#14171A] transition-colors group-hover:bg-[#82A592] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <NewsletterSection />
      </main>

      <Footer />
    </div>
  );
}
