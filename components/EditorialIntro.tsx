"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";

const FEATURE_SLIDES = [
  {
    primary: BLOG_POSTS[2],
    secondary: BLOG_POSTS[0],
  },
  {
    primary: BLOG_POSTS[1],
    secondary: BLOG_POSTS[3],
  },
  {
    primary: BLOG_POSTS[4],
    secondary: BLOG_POSTS[5],
  },
];

export function EditorialIntro() {
  const [slideIndex, setSlideIndex] = useState(0);
  const current = FEATURE_SLIDES[slideIndex];

  function handlePrev() {
    setSlideIndex((prev) =>
      prev === 0 ? FEATURE_SLIDES.length - 1 : prev - 1
    );
  }

  function handleNext() {
    setSlideIndex((prev) =>
      prev === FEATURE_SLIDES.length - 1 ? 0 : prev + 1
    );
  }

  return (
    <section className="mx-auto mt-10 w-full max-w-[1380px] px-3 sm:px-6 lg:mt-16">
      <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-12 md:items-stretch">
        {/* Left Editorial Welcome Column */}
        <div className="flex flex-col justify-between gap-5 sm:gap-6 md:col-span-4 py-1 sm:py-2">
          <div className="space-y-3 sm:space-y-4">
            <span className="inline-flex items-center rounded-full border border-neutral-200 bg-white px-3.5 py-1 text-xs font-medium text-neutral-600">
              Editorial Journal
            </span>
            <h2 className="text-2xl sm:text-[28px] font-semibold leading-snug tracking-tight text-[#14171A]">
              Welcome to Postory, where curious minds and makers explore ideas
              that last.
            </h2>
          </div>

          <div>
            <Link
              href="/about"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#14171A] pl-4 pr-1.5 py-1.5 text-xs font-semibold text-white transition-all hover:bg-[#272B30]"
            >
              <span>About Us</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#14171A]">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>

        {/* Middle Feature Card */}
        <Link
          href={`/blogs/${current.primary.slug}`}
          className="group relative min-h-[250px] overflow-hidden rounded-[26px] bg-neutral-900 md:col-span-4"
        >
          <Image
            src={current.primary.image}
            alt={current.primary.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10" />

          <span className="absolute top-4 left-4 rounded-full border border-white/40 bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
            {current.primary.category}
          </span>

          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
            <p className="text-sm font-medium leading-snug text-white line-clamp-2">
              {current.primary.title}
            </p>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#14171A] text-white transition-colors group-hover:bg-white group-hover:text-[#14171A]">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </Link>

        {/* Right Feature Card + Carousel Controls */}
        <div className="flex flex-col justify-between gap-4 md:col-span-4">
          <Link
            href={`/blogs/${current.secondary.slug}`}
            className="group relative min-h-[165px] flex-1 overflow-hidden rounded-[26px] bg-neutral-100"
          >
            <Image
              src={current.secondary.image}
              alt={current.secondary.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
            <span className="absolute top-4 left-4 rounded-full border border-white/40 bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
              {current.secondary.category}
            </span>
            <span className="absolute bottom-4 left-4 text-xs font-semibold text-white">
              {current.secondary.readTime}
            </span>
          </Link>

          <div className="flex items-end justify-between gap-4 px-1">
            <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-600 line-clamp-2">
              {current.secondary.description}
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous featured highlight"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#14171A] transition-colors hover:bg-neutral-100"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next featured highlight"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#14171A] text-white transition-colors hover:bg-[#82A592]"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
