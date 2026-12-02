import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TeamStrip } from "@/components/TeamStrip";
import { NewsletterSection } from "@/components/NewsletterSection";

export const metadata: Metadata = {
  title: "About — Postory",
  description:
    "Learn about Postory, our editorial philosophy, and the contributors behind every story.",
};

const STATS = [
  { label: "Published Essays", value: "140+" },
  { label: "Weekly Readers", value: "18.4k" },
  { label: "Editorial Tracks", value: "5" },
  { label: "Independent", value: "100%" },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header variant="solid" />

      <main className="mx-auto w-full max-w-[1380px] flex-1 px-4 pt-10 sm:px-6 lg:pt-14">
        <section className="grid grid-cols-1 gap-8 rounded-[30px] bg-[#F7F8F7] border border-neutral-200/80 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-6">
            <span className="inline-flex items-center rounded-full border border-neutral-200 bg-white px-3.5 py-1 text-xs font-medium text-neutral-600">
              About Postory
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold leading-[1.12] tracking-tight text-[#14171A]">
              Slow Journalism for Curious Minds &amp; Digital Makers
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-neutral-600">
              Postory began with a simple conviction: the best ideas deserve
              unhurried reading spaces. Instead of chasing daily noise, our
              writers spend weeks researching craft-driven engineering, calm
              design systems, slow travel, and sustainable creative habits.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/blogs"
                className="inline-flex items-center gap-2 rounded-full bg-[#14171A] pl-5 pr-2 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#272B30]"
              >
                <span>Read Latest Stories</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#14171A]">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full border border-neutral-300 bg-white px-5 py-2 text-xs sm:text-sm font-semibold text-[#14171A] transition-colors hover:bg-neutral-100"
              >
                Pitch a Story
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] lg:col-span-6">
            <Image
              src="/images/blog-design.jpg"
              alt="Postory editorial design studio"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </section>

        {/* Stats Strip */}
        <section className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[24px] border border-neutral-200/80 bg-white p-6 text-center shadow-xs"
            >
              <p className="text-3xl font-bold tracking-tight text-[#14171A]">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-neutral-500">
                {stat.label}
              </p>
            </div>
          ))}
        </section>

        <TeamStrip />
        <NewsletterSection />
      </main>

      <Footer />
    </div>
  );
}
