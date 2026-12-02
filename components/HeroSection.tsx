"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Mail, Share2 } from "lucide-react";
import { Header } from "./Header";

const READER_AVATARS = [
  { initials: "NR", bg: "#82A592" },
  { initials: "TH", bg: "#2B3A42" },
  { initials: "EV", bg: "#5E7B6A" },
];

function InstagramIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function XTwitterIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function FacebookIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M13.5 22v-8.25h2.77l.41-3.22H13.5V8.48c0-.93.26-1.57 1.6-1.57h1.71V4.03c-.3-.04-1.31-.13-2.49-.13-2.46 0-4.15 1.5-4.15 4.26v2.37H7.38v3.22h2.79V22h3.33z" />
    </svg>
  );
}

const PLATFORM_SOCIALS = [
  {
    name: "Instagram",
    href: "https://instagram.com",
    badgeClass:
      "bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white",
    hoverClass:
      "hover:border-[#DD2A7B]/40 hover:bg-gradient-to-r hover:from-[#FFF0F6] hover:to-white",
    icon: <InstagramIcon className="h-4 w-4 sm:h-3.5 sm:w-3.5" />,
  },
  {
    name: "X / Twitter",
    href: "https://x.com",
    badgeClass: "bg-[#14171A] text-white",
    hoverClass: "hover:border-[#14171A]/40 hover:bg-neutral-100",
    icon: <XTwitterIcon className="h-4 w-4 sm:h-3.5 sm:w-3.5" />,
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    badgeClass: "bg-[#1877F2] text-white",
    hoverClass: "hover:border-[#1877F2]/40 hover:bg-[#EEF5FF]",
    icon: <FacebookIcon className="h-4 w-4 sm:h-3.5 sm:w-3.5" />,
  },
];

export function HeroSection() {
  const [copied, setCopied] = useState(false);

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Clipboard fallback in non-HTTPS contexts
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }

  return (
    <section className="mx-auto w-full max-w-[1380px] px-3 pt-3 sm:px-6 sm:pt-5">
      <div className="relative flex min-h-[540px] sm:min-h-[600px] lg:min-h-[650px] flex-col justify-between overflow-hidden rounded-[26px] sm:rounded-[34px] bg-[#1F3438] shadow-sm">
        {/* Background Atmospheric Photograph */}
        <Image
          src="/images/hero-bg.jpg"
          alt="Moody alpine pine forest editorial scene for Postory"
          fill
          priority
          sizes="(max-width: 1380px) 100vw, 1380px"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#172C30]/65 via-[#172C30]/25 to-[#0B1315]/92" />

        {/* Integrated Top Header with Notched Center Logo */}
        <Header variant="hero" />

        {/* Hero Main Content */}
        <div className="relative z-20 flex flex-1 flex-col justify-between gap-6 sm:gap-8 px-4 pb-5 pt-5 sm:px-9 sm:pb-9 lg:pt-8">
          {/* Upper Row: Welcome Text + Platform-Wise Social Buttons */}
          <div className="flex items-start justify-between gap-3 sm:gap-6">
            <div className="max-w-[230px] sm:max-w-xs space-y-2.5 sm:space-y-3">
              {/* Overlapping Contributor Avatars */}
              <div className="flex items-center -space-x-2">
                {READER_AVATARS.map((avatar) => (
                  <span
                    key={avatar.initials}
                    className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border-2 border-white/80 text-[10px] sm:text-[11px] font-bold text-white shadow-sm"
                    style={{ backgroundColor: avatar.bg }}
                  >
                    {avatar.initials}
                  </span>
                ))}
                <span className="pl-3.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-white/90">
                  18k+ Readers
                </span>
              </div>

              {/* Welcome Text */}
              <p className="text-xs sm:text-[13px] leading-relaxed text-white/90">
                Welcome to{" "}
                <span className="font-semibold text-white">Postory</span> —
                thoughtful stories in a calm, inspiring space.
              </p>

              {/* Desktop Hero CTA (on mobile, placed cleanly right under the main headline) */}
              <div className="hidden sm:block pt-1">
                <Link
                  href="#latest-blogs"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#14171A] pl-4 pr-1.5 py-1.5 text-[13px] font-semibold text-white shadow-md transition-all hover:bg-[#262B30]"
                >
                  <span>Explore Blogs</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#14171A]">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </div>
            </div>

            {/* Platform-Wise Social Buttons: Icon-only on mobile, Icon + Label on sm+ */}
            <div className="flex flex-col items-end gap-2 shrink-0">
              {PLATFORM_SOCIALS.map((platform) => (
                <a
                  key={platform.name}
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Postory on ${platform.name}`}
                  title={platform.name}
                  className={`group inline-flex items-center justify-center sm:justify-start sm:gap-2 rounded-full border border-white/75 bg-white/95 p-1 sm:pl-1.5 sm:pr-3.5 sm:py-1 text-xs font-semibold text-[#14171A] shadow-md backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 ${platform.hoverClass}`}
                >
                  <span
                    className={`flex h-7 w-7 sm:h-6 sm:w-6 items-center justify-center rounded-full shadow-xs ${platform.badgeClass}`}
                  >
                    {platform.icon}
                  </span>
                  <span className="hidden sm:inline">{platform.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Bottom Row: Hero Display Heading + Mobile Action Strip / Desktop Floating Cards */}
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-xl space-y-3">
              <span className="inline-flex sm:hidden items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur-md">
                Design · Tech · Slow Travel
              </span>

              <h1 className="text-[31px] sm:text-4xl lg:text-[50px] font-bold leading-[1.08] tracking-tight text-white">
                Refresh, Read, and Rediscover Ideas Worth Sharing
              </h1>

              <p className="max-w-md text-[13px] sm:text-sm leading-relaxed text-white/85">
                Unhurried storytelling, calm digital craft, and outdoor
                perspectives that spark deep curiosity.
              </p>

              {/* Mobile Primary CTA Row */}
              <div className="flex sm:hidden flex-wrap items-center gap-2.5 pt-1">
                <Link
                  href="#latest-blogs"
                  className="inline-flex items-center gap-2 rounded-full bg-white pl-4 pr-1.5 py-1.5 text-xs font-bold text-[#14171A] shadow-md transition-transform active:scale-95"
                >
                  <span>Explore Blogs</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#14171A] text-white">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>

                <Link
                  href="#newsletter"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-white/15 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Weekly Digest</span>
                </Link>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  aria-label="Share Postory link"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white backdrop-blur-md"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#82A592]" />
                  ) : (
                    <Share2 className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Tablet/Desktop Floating Cards (Hidden on < sm for ultra-clean mobile cover) */}
            <div className="hidden sm:grid sm:grid-cols-2 lg:flex lg:flex-col items-stretch lg:items-end gap-3">
              {/* Frosted Glass Share Card */}
              <div className="w-full lg:w-64 rounded-2xl border border-white/30 bg-white/20 p-4 text-white backdrop-blur-xl shadow-lg">
                <p className="text-sm font-semibold">Share with friends</p>
                <p className="mt-0.5 text-[11px] text-white/80">
                  Send this Postory issue to fellow readers
                </p>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#14171A] transition-colors hover:bg-neutral-100"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#5E8670]" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="h-3.5 w-3.5" />
                        <span>Share link</span>
                      </>
                    )}
                  </button>
                  <div className="flex items-center -space-x-1.5">
                    {READER_AVATARS.map((a) => (
                      <span
                        key={`share-${a.initials}`}
                        className="flex h-6 w-6 items-center justify-center rounded-full border border-white text-[9px] font-bold text-white"
                        style={{ backgroundColor: a.bg }}
                      >
                        {a.initials}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Clean White Floating Newsletter Card */}
              <div className="flex w-full lg:w-52 items-center justify-between gap-3 rounded-2xl bg-white p-4 text-[#14171A] shadow-lg">
                <div>
                  <p className="text-[11px] font-medium text-neutral-500">
                    Weekly
                  </p>
                  <p className="text-sm font-bold leading-tight">
                    Digest Issue
                  </p>
                </div>
                <Link
                  href="#newsletter"
                  className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-[#F7F8F7] px-3 py-1.5 text-xs font-semibold text-[#14171A] transition-colors hover:bg-[#14171A] hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Join</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
