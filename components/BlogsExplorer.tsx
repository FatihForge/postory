"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { BLOG_CATEGORIES, BLOG_POSTS, type BlogCategory } from "@/data/blogs";
import { BlogCard } from "./BlogCard";

export function BlogsExplorer() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const initialCategoryParam = searchParams.get("category");
  const initialCategory: "All" | BlogCategory =
    initialCategoryParam &&
    BLOG_CATEGORIES.includes(initialCategoryParam as BlogCategory)
      ? (initialCategoryParam as BlogCategory)
      : "All";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | BlogCategory
  >(initialCategory);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCat =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.author.name.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, selectedCategory]);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Search & Category Bar */}
      <div className="rounded-[24px] sm:rounded-[28px] border border-neutral-200/80 bg-[#F7F8F7] p-4 sm:p-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {(["All", ...BLOG_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3.5 sm:px-4 py-1.5 text-xs font-medium transition-all ${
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

          <div className="flex items-center rounded-full border border-neutral-200 bg-white pl-4 pr-1.5 py-1.5 focus-within:border-[#82A592]">
            <input
              type="text"
              inputMode="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles, authors..."
              aria-label="Search all articles"
              className="w-full md:w-64 bg-transparent text-xs sm:text-sm text-[#14171A] placeholder:text-neutral-400 outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : (
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#14171A] text-white">
                <Search className="h-3.5 w-3.5" />
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-neutral-500">
        <span>
          Showing {filteredPosts.length} of {BLOG_POSTS.length} published stories
        </span>
        {(query || selectedCategory !== "All") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
            className="text-[#14171A] underline underline-offset-4 hover:text-[#688C79]"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Cards Grid */}
      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="rounded-[28px] border border-dashed border-neutral-300 bg-[#F7F8F7] p-10 sm:p-12 text-center">
          <h2 className="text-lg font-bold text-[#14171A]">No stories found</h2>
          <p className="mt-2 text-sm text-neutral-600">
            Try another keyword or clear your category filter.
          </p>
        </div>
      )}
    </div>
  );
}
