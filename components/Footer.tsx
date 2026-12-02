"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Logo } from "./Logo";
import { BLOG_CATEGORIES } from "@/data/blogs";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Blogs", href: "/blogs" },
  { label: "Categories", href: "/categories" },
  { label: "Contact", href: "/contact" },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Twitter / X", href: "https://x.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleJoin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="mt-14 border-t border-neutral-200/80 bg-[#FAFBFB]">
      <div className="mx-auto max-w-[1380px] px-4 py-10 sm:px-6 lg:py-16">
        <div className="grid grid-cols-2 gap-8 sm:gap-10 lg:grid-cols-12">
          {/* Brand Logo & Description */}
          <div className="col-span-2 lg:col-span-4 space-y-4">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-neutral-600">
              Postory is an independent editorial publication exploring calm
              digital design, modern web engineering, slow travel, and mindful
              living.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-600">
              <span className="h-2 w-2 rounded-full bg-[#82A592]" />
              <span>Fresh stories published every Friday</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-sm font-semibold text-[#14171A] mb-3.5 sm:mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-neutral-600 transition-colors hover:text-[#14171A]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-sm font-semibold text-[#14171A] mb-3.5 sm:mb-4">
              Categories
            </h3>
            <ul className="space-y-2.5">
              {BLOG_CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    href={`/blogs?category=${encodeURIComponent(category)}`}
                    className="text-sm text-neutral-600 transition-colors hover:text-[#14171A]"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media Links */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-sm font-semibold text-[#14171A] mb-3.5 sm:mb-4">
              Social Media
            </h3>
            <ul className="space-y-2.5">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-neutral-600 transition-colors hover:text-[#14171A]"
                  >
                    <span>{social.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Mini Newsletter Join Us */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-2">
            <h3 className="text-sm font-semibold text-[#14171A] mb-4">
              Join Us
            </h3>
            <form onSubmit={handleJoin} className="space-y-2.5">
              <div className="flex items-center rounded-full border border-neutral-200 bg-white pl-3.5 pr-1 py-1 focus-within:border-[#82A592]">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSubscribed(false);
                  }}
                  placeholder="Enter your email"
                  aria-label="Footer email address"
                  className="w-full min-w-0 bg-transparent text-xs text-[#14171A] placeholder:text-neutral-400 outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe in footer"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#14171A] text-white transition-colors hover:bg-[#82A592]"
                >
                  {subscribed ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <ArrowRight className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
              {subscribed ? (
                <p className="text-xs font-medium text-[#5D836E]">
                  Subscribed to weekly updates.
                </p>
              ) : (
                <p className="text-xs text-neutral-500">
                  No noise. Just thoughtful stories.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-neutral-200/80 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <p>© 2026 Postory. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/about" className="hover:text-[#14171A]">
              Editorial Standards
            </Link>
            <Link href="/contact" className="hover:text-[#14171A]">
              Privacy &amp; Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
