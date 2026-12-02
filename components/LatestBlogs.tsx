"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import { BLOG_CATEGORIES, BLOG_POSTS, type BlogCategory } from "@/data/blogs";
import { BlogCard } from "./BlogCard";

const CARDS_PER_PAGE = 4;

export function LatestBlogs() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | BlogCategory
  >("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCat =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / CARDS_PER_PAGE));
  const safePage = Math.min(page, totalPages - 1);
  const visiblePosts = filteredPosts.slice(
    safePage * CARDS_PER_PAGE,
    safePage * CARDS_PER_PAGE + CARDS_PER_PAGE
  );

  function handleCategoryChange(cat: "All" | BlogCategory) {
    setSelectedCategory(cat);
    setPage(0);
  }

  return (
    <section
      id="latest-blogs"
      className="mx-auto mt-12 w-full max-w-[1380px] px-3 sm:px-6 lg:mt-20"
    >
      <div className="rounded-[24px] sm:rounded-[30px] border border-neutral-200/80 bg-[#F7F8F7] p-4 sm:p-8">
        {/* Top Header Row */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span className="inline-flex items-center rounded-full border border-neutral-200 bg-white px-3.5 py-1 text-xs font-medium text-neutral-600">
              Latest
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#14171A]">
              Latest Blogs
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
            {/* Search Input */}
            <div className="flex flex-1 sm:flex-initial items-center rounded-full border border-neutral-200 bg-white pl-3.5 pr-1.5 py-1.5 focus-within:border-[#82A592]">
              <input
                type="text"
                inputMode="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(0);
                }}
                placeholder="Search here..."
                aria-label="Filter latest blogs"
                className="w-full sm:w-44 bg-transparent text-xs text-[#14171A] placeholder:text-neutral-400 outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setPage(0);
                  }}
                  aria-label="Clear search"
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : (
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-600">
                  <Search className="h-3.5 w-3.5" />
                </span>
              )}
            </div>

            <Link
              href="/blogs"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#14171A] pl-4 pr-1.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#272B30] self-start sm:self-auto"
            >
              <span>View All</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#14171A]">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2">
          {(["All", ...BLOG_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? "bg-[#14171A] text-white shadow-sm"
                    : "border border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300 hover:text-[#14171A]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Blog Cards Grid (Minimum 4 Cards Displayed) */}
        {visiblePosts.length > 0 ? (
          <div className="mt-5 sm:mt-6 grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visiblePosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-neutral-300 bg-white p-8 sm:p-10 text-center">
            <p className="text-sm font-medium text-neutral-700">
              No stories matched &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("All");
              }}
              className="mt-3 rounded-full bg-[#14171A] px-4 py-1.5 text-xs font-semibold text-white"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Bottom Controls */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setPage((p) => (p === 0 ? totalPages - 1 : p - 1))
              }
              disabled={totalPages <= 1}
              aria-label="Previous blog page"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#14171A] transition-colors hover:bg-neutral-100 disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() =>
                setPage((p) => (p === totalPages - 1 ? 0 : p + 1))
              }
              disabled={totalPages <= 1}
              aria-label="Next blog page"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#14171A] text-white transition-colors hover:bg-[#82A592] disabled:opacity-40"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <span className="ml-2 text-xs font-medium text-neutral-500">
              Showing {visiblePosts.length} of {filteredPosts.length} stories
            </span>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-neutral-500 sm:text-right">
            Dive into Postory essays across design craft, modern web
            engineering, slow travel, and everyday studio wellness.
          </p>
        </div>
      </div>
    </section>
  );
}
