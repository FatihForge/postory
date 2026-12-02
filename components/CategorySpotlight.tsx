"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Plus,
} from "lucide-react";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/data/blogs";

export function CategorySpotlight() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const activeCategory = BLOG_CATEGORIES[selectedIndex];
  const spotlightPost =
    BLOG_POSTS.find((post) => post.category === activeCategory) ??
    BLOG_POSTS[0];

  function handlePrev() {
    setSelectedIndex((prev) =>
      prev === 0 ? BLOG_CATEGORIES.length - 1 : prev - 1
    );
  }

  function handleNext() {
    setSelectedIndex((prev) =>
      prev === BLOG_CATEGORIES.length - 1 ? 0 : prev + 1
    );
  }

  return (
    <section className="mx-auto mt-12 w-full max-w-[1380px] px-3 sm:px-6 lg:mt-20">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left: Category Filter Pills + Sage Green Spotlight Container */}
        <div className="space-y-4 sm:space-y-5 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-[#14171A] text-white">
              <Compass className="h-4 w-4" />
            </span>

            {BLOG_CATEGORIES.map((category, idx) => {
              const isActive = idx === selectedIndex;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? "bg-[#14171A] text-white shadow-sm"
                      : "border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Sage Green Featured Card (Matching Reference Image 1) */}
          <div className="rounded-[28px] bg-[#82A592] p-5 sm:p-6 text-white shadow-sm">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 sm:items-center">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[20px] sm:col-span-5">
                <Image
                  src={spotlightPost.image}
                  alt={spotlightPost.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 240px"
                  className="object-cover"
                />
              </div>

              <div className="flex h-full flex-col justify-between gap-5 sm:col-span-7">
                <div className="space-y-2.5">
                  <span className="inline-flex rounded-full bg-white/20 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                    {spotlightPost.category} · {spotlightPost.date}
                  </span>
                  <h3 className="text-xl font-bold leading-snug text-white">
                    {spotlightPost.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-white/90 line-clamp-3">
                    {spotlightPost.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <Link
                    href={`/blogs/${spotlightPost.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#14171A] pl-4 pr-1.5 py-1.5 text-xs font-semibold text-white transition-all hover:bg-[#272B30]"
                  >
                    <span>Read Article</span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#14171A]">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs font-semibold text-white/90">
                      {selectedIndex + 1}/{BLOG_CATEGORIES.length}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous category spotlight"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white transition-colors hover:bg-white hover:text-[#14171A]"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next category spotlight"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#14171A] text-white transition-colors hover:bg-white hover:text-[#14171A]"
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Discovery Statement & Visual Accent */}
        <div className="space-y-6 lg:col-span-6 lg:pl-8">
          <h2 className="text-3xl sm:text-4xl font-semibold leading-[1.15] tracking-tight text-[#14171A]">
            Discover Excellence in Stories, Design, and Beyond
          </h2>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="relative shrink-0">
              <div className="relative h-36 w-36 overflow-hidden rounded-[22px] bg-neutral-100">
                <Image
                  src="/images/blog-wellness.jpg"
                  alt="Mindful ocean horizon editorial photography"
                  fill
                  sizes="144px"
                  className="object-cover"
                />
              </div>
              <Link
                href="/categories"
                aria-label="Browse all blog categories"
                className="absolute -left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-[#14171A] text-white shadow-md transition-transform hover:scale-105"
              >
                <Plus className="h-4 w-4" />
              </Link>
            </div>

            <div className="space-y-2.5">
              <span className="text-2xl font-light text-[#82A592]">*</span>
              <p className="text-sm leading-relaxed text-neutral-600">
                Our curated editorial tracks span visual design systems,
                modern web engineering, slow travel journals, and mindful
                studio habits—crafted for both everyday readers and makers.
              </p>
              <Link
                href="/categories"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14171A] underline underline-offset-4 hover:text-[#688C79]"
              >
                Explore all {BLOG_CATEGORIES.length} categories
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
