"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Mail, Sparkles } from "lucide-react";

const TOPICS = ["Design", "Technology", "Travel", "Lifestyle"];

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([
    "Design",
    "Technology",
  ]);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  function toggleTopic(topic: string) {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned) return;
    setSubmittedEmail(cleaned);
    setEmail("");
  }

  return (
    <section
      id="newsletter"
      className="mx-auto mt-14 w-full max-w-[1380px] px-3 sm:px-6 lg:mt-24"
    >
      {/* Centered Header Matching Reference Image 2 */}
      <div className="mx-auto max-w-xl text-center space-y-3">
        <div className="flex items-center justify-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#14171A] text-white">
            <Mail className="h-3.5 w-3.5" />
          </span>
          <span className="rounded-full border border-neutral-200 bg-white px-3.5 py-1 text-xs font-medium text-neutral-600">
            Newsletter
          </span>
        </div>

        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#14171A]">
          Stay Inspired with Our Weekly Editorial Digest
        </h2>
        <p className="text-xs sm:text-sm text-neutral-600">
          One thoughtful email every Friday featuring Postory&apos;s newest
          essays, field notes, and curated creative links.
        </p>
      </div>

      {/* Dual Asymmetric Cards Matching Reference Image 2 */}
      <div className="mt-7 sm:mt-8 grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12">
        {/* Left Sage Green Subscription Card */}
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] bg-[#82A592] p-5 sm:p-8 text-white shadow-sm lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-full bg-[#14171A] px-3.5 py-1 text-xs font-semibold text-white">
              Weekly Dispatch
            </span>
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white bg-[#23322A] text-[10px] font-bold">
                  NR
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white bg-[#4A6657] text-[10px] font-bold">
                  TH
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white bg-[#14171A] text-[10px] font-bold">
                  EV
                </span>
              </div>
              <span className="text-xs font-medium text-white/90">
                18,400+ readers
              </span>
            </div>
          </div>

          <div className="mt-5 sm:mt-6 space-y-2">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Subscribe to Postory Letters
            </h3>
            <p className="max-w-lg text-xs sm:text-sm leading-relaxed text-white/90">
              Choose the topics you care about and receive our best long-form
              stories straight to your inbox.
            </p>
          </div>

          {/* Topic Interest Pills */}
          <div className="mt-5 flex flex-wrap gap-2">
            {TOPICS.map((topic) => {
              const active = selectedTopics.includes(topic);
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => toggleTopic(topic)}
                  className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all ${
                    active
                      ? "bg-white text-[#14171A] shadow-sm"
                      : "border border-white/40 bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  {active ? `✓ ${topic}` : topic}
                </button>
              );
            })}
          </div>

          {/* Subscription Form */}
          <form
            onSubmit={handleSubmit}
            className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <div className="flex-1 rounded-full bg-white/95 px-5 py-3 shadow-sm">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                aria-label="Newsletter email address"
                className="w-full bg-transparent text-sm text-[#14171A] placeholder:text-neutral-500 outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#14171A] pl-5 pr-2 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#272B30]"
            >
              <span>Subscribe Now</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#14171A]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          </form>

          {submittedEmail ? (
            <div className="mt-4 flex items-center gap-2 rounded-2xl bg-[#14171A]/20 px-4 py-2.5 text-xs sm:text-sm font-medium text-white backdrop-blur-sm">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-white" />
              <span>
                Thanks! <strong>{submittedEmail}</strong> is subscribed
                {selectedTopics.length > 0
                  ? ` for ${selectedTopics.join(", ")}.`
                  : "."}
              </span>
            </div>
          ) : (
            <p className="mt-3 text-[11px] text-white/80">
              Free forever · 1 email per week · Unsubscribe with one click
            </p>
          )}
        </div>

        {/* Right Dark Photo Editorial Highlight Card */}
        <div className="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[28px] bg-[#14171A] p-6 sm:p-8 text-white lg:col-span-5">
          <Image
            src="/images/blog-tech.jpg"
            alt="Minimalist editorial reading workspace"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/35" />

          <div className="relative z-10 flex items-center justify-between gap-3">
            <span className="rounded-full border border-white/35 bg-white/15 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-md">
              Reader Benefits
            </span>
            <Sparkles className="h-5 w-5 text-[#82A592]" />
          </div>

          <div className="relative z-10 my-6 space-y-3">
            <div className="inline-flex items-baseline gap-1.5 rounded-full bg-[#14171A]/90 px-5 py-2 border border-white/15">
              <span className="text-2xl font-bold text-white">$0</span>
              <span className="text-xs text-white/70">/ forever</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold leading-snug">
              Full Access to Every Essay &amp; Field Guide
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-white/80">
              Bookmark deep-dive architectural breakdowns, weekend trail maps,
              and thoughtful design commentary without paywalls.
            </p>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-4">
            <span className="text-xs text-white/75">
              Updated every Friday morning
            </span>
            <Link
              href="/blogs"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#14171A] transition-transform hover:scale-105"
              aria-label="Browse all blog essays"
            >
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
