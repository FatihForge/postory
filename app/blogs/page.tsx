import { Suspense } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BlogsExplorer } from "@/components/BlogsExplorer";
import { NewsletterSection } from "@/components/NewsletterSection";

export const metadata: Metadata = {
  title: "All Blogs — Postory",
  description:
    "Browse all Postory stories across Design, Technology, Travel, Lifestyle, and Wellness.",
};

export default function BlogsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header variant="solid" />

      <main className="mx-auto w-full max-w-[1380px] flex-1 px-4 pt-10 sm:px-6 lg:pt-14">
        <div className="mb-8 max-w-2xl space-y-3">
          <span className="inline-flex items-center rounded-full border border-neutral-200 bg-[#F7F8F7] px-3.5 py-1 text-xs font-medium text-neutral-600">
            Editorial Archive
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#14171A]">
            Explore All Stories
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-neutral-600">
            Thoughtful long-form writing on calm interfaces, modern software
            architecture, slow travel, and creative rituals.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="rounded-[28px] border border-neutral-200 bg-[#F7F8F7] p-8 text-sm text-neutral-500">
              Loading articles...
            </div>
          }
        >
          <BlogsExplorer />
        </Suspense>

        <NewsletterSection />
      </main>

      <Footer />
    </div>
  );
}
