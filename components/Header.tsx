"use client";

import { useState, useEffect, useSyncExternalStore, FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, LogOut, Menu, Search, X } from "lucide-react";
import { Logo } from "./Logo";
import {
  clearStoredUser,
  getServerUserSnapshot,
  getStoredUserSnapshot,
  subscribeAuthChange,
} from "@/lib/auth";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Blogs", href: "/blogs" },
  { label: "Categories", href: "/categories" },
  { label: "Contact", href: "/contact" },
];

interface HeaderProps {
  variant?: "hero" | "solid";
}

export function Header({ variant = "solid" }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [openForPath, setOpenForPath] = useState<string | null>(null);

  const user = useSyncExternalStore(
    subscribeAuthChange,
    getStoredUserSnapshot,
    getServerUserSnapshot
  );

  const mobileMenuOpen = openForPath === pathname;
  const isHero = variant === "hero";

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  function closeMenu() {
    setOpenForPath(null);
  }

  function toggleMenu() {
    setOpenForPath((prev) => (prev === pathname ? null : pathname));
  }

  function handleSearchSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    closeMenu();
    if (trimmed) {
      router.push(`/blogs?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/blogs");
    }
  }

  function handleSignOut() {
    clearStoredUser();
    closeMenu();
  }

  return (
    <>
      {/* Full-screen tap-outside backdrop for mobile menu */}
      {mobileMenuOpen && (
        <div
          onClick={closeMenu}
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-black/35 backdrop-blur-[2px] lg:hidden"
        />
      )}

      <header
        className={
          isHero
            ? "relative z-50 w-full"
            : "sticky top-0 z-50 w-full border-b border-neutral-200/80 bg-white/95 backdrop-blur-md"
        }
      >
        <div
          className={
            isHero
              ? "flex items-start justify-between gap-2 px-3 sm:px-5 pt-0"
              : "mx-auto flex max-w-[1380px] items-center justify-between gap-2 px-4 py-3 sm:px-6"
          }
        >
          {/* Left Navigation Pills (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className={`hidden lg:flex items-center gap-1 xl:gap-1.5 ${
              isHero ? "pt-4" : ""
            }`}
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-2.5 xl:px-3.5 py-1.5 text-xs font-medium transition-all duration-200 whitespace-nowrap ${
                    isHero
                      ? active
                        ? "bg-white text-[#14171A] shadow-sm"
                        : "border border-white/35 bg-white/15 text-white backdrop-blur-md hover:bg-white hover:text-[#14171A]"
                      : active
                      ? "bg-[#14171A] text-white"
                      : "border border-neutral-200 bg-neutral-50 text-neutral-700 hover:border-neutral-300 hover:bg-neutral-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Left Logo */}
          <div className={`lg:hidden ${isHero ? "pt-3.5" : ""}`}>
            {isHero ? (
              <div className="rounded-full bg-white/95 px-3.5 py-1.5 shadow-sm backdrop-blur-md">
                <Logo compact />
              </div>
            ) : (
              <Logo compact />
            )}
          </div>

          {/* Center Iconic Notched Cutout Logo (Desktop Hero) or Center Logo (Solid) */}
          {isHero ? (
            <div className="hidden lg:flex relative items-center justify-center shrink-0">
              <div className="relative bg-white px-6 xl:px-7 pt-2.5 pb-3 rounded-b-[26px] shadow-[0_6px_20px_rgba(0,0,0,0.08)]">
                <Logo stacked />
              </div>
            </div>
          ) : (
            <div className="hidden lg:block shrink-0">
              <Logo />
            </div>
          )}

          {/* Right Search Bar + Auth Actions + Mobile Toggle */}
          <div
            className={`flex items-center gap-1.5 xl:gap-2 ${
              isHero ? "pt-3.5 lg:pt-4" : ""
            }`}
          >
            {/* Desktop/Tablet Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              role="search"
              className={`hidden md:flex items-center rounded-full pl-3 pr-1 py-1 transition-all ${
                isHero
                  ? "border border-white/35 bg-white/15 backdrop-blur-md focus-within:bg-white/25"
                  : "border border-neutral-200 bg-[#F7F8F7] focus-within:border-[#82A592] focus-within:bg-white"
              }`}
            >
              <input
                type="text"
                inputMode="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search here..."
                aria-label="Search blog articles"
                className={`w-24 xl:w-32 bg-transparent text-xs outline-none ${
                  isHero
                    ? "text-white placeholder:text-white/80"
                    : "text-[#14171A] placeholder:text-neutral-500"
                }`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search text"
                  className={`mr-1 flex h-5 w-5 items-center justify-center rounded-full transition-colors ${
                    isHero
                      ? "text-white/80 hover:bg-white/20 hover:text-white"
                      : "text-neutral-500 hover:bg-neutral-200"
                  }`}
                >
                  <X className="h-3 w-3" />
                </button>
              )}
              <button
                type="submit"
                aria-label="Submit search"
                className={`flex h-6 w-6 xl:h-7 xl:w-7 items-center justify-center rounded-full transition-colors ${
                  isHero
                    ? "bg-white text-[#14171A] hover:bg-neutral-100"
                    : "bg-[#14171A] text-white hover:bg-[#82A592]"
                }`}
              >
                <Search className="h-3.5 w-3.5" />
              </button>
            </form>

            {/* Auth Controls (Desktop & Tablet) */}
            {user ? (
              <div className="hidden sm:flex items-center gap-1.5">
                <div
                  className={`inline-flex items-center gap-2 rounded-full pl-1.5 pr-3 py-1 text-xs font-semibold ${
                    isHero
                      ? "bg-white/95 text-[#14171A] shadow-sm"
                      : "border border-neutral-200 bg-[#F7F8F7] text-[#14171A]"
                  }`}
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#82A592] text-[10px] font-bold text-white">
                    {user.initials}
                  </span>
                  <span className="max-w-[90px] truncate">{user.name}</span>
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  aria-label="Sign out"
                  title="Sign out"
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                    isHero
                      ? "border border-white/35 bg-white/15 text-white backdrop-blur-md hover:bg-white hover:text-[#14171A]"
                      : "border border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100"
                  }`}
                >
                  <LogOut className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-1.5">
                <Link
                  href="/signin"
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-all ${
                    isHero
                      ? "border border-white/40 bg-white/15 text-white backdrop-blur-md hover:bg-white hover:text-[#14171A]"
                      : "border border-neutral-200 bg-white text-[#14171A] hover:bg-neutral-100"
                  }`}
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#14171A] pl-3.5 pr-1.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap shadow-sm transition-all hover:bg-[#272B30]"
                >
                  <span>Sign Up</span>
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#14171A]">
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </Link>
              </div>
            )}

            {/* Mobile Menu Hamburger Button */}
            <button
              type="button"
              onClick={toggleMenu}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className={`inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full transition-colors ${
                isHero
                  ? "border border-white/40 bg-white/20 text-white backdrop-blur-md hover:bg-white hover:text-[#14171A]"
                  : "border border-neutral-200 bg-neutral-100 text-[#14171A] hover:bg-neutral-200"
              }`}
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute inset-x-3 sm:inset-x-6 top-full mt-2 z-50 rounded-3xl border border-neutral-200/90 bg-white/98 p-4 sm:p-5 shadow-2xl backdrop-blur-xl">
            <form
              onSubmit={handleSearchSubmit}
              role="search"
              className="mb-4 flex items-center rounded-full border border-neutral-200 bg-[#F7F8F7] pl-4 pr-1.5 py-1.5 focus-within:border-[#82A592]"
            >
              <input
                type="text"
                inputMode="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles, topics..."
                aria-label="Search blog articles"
                className="w-full bg-transparent text-sm text-[#14171A] placeholder:text-neutral-500 outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="mr-1.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="submit"
                aria-label="Submit search"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#14171A] text-white"
              >
                <Search className="h-4 w-4" />
              </button>
            </form>

            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    className={`flex items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#14171A] text-white"
                        : "text-neutral-700 hover:bg-neutral-100"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-70" />
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Auth Section */}
            <div className="mt-4 border-t border-neutral-100 pt-4">
              {user ? (
                <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#F7F8F7] p-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#82A592] text-xs font-bold text-white">
                      {user.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#14171A] truncate">
                        {user.name}
                      </p>
                      <p className="text-xs text-neutral-500 truncate">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#14171A] px-3.5 py-1.5 text-xs font-semibold text-white"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    href="/signin"
                    onClick={closeMenu}
                    className="flex items-center justify-center rounded-full border border-neutral-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#14171A] hover:bg-neutral-50"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/signup"
                    onClick={closeMenu}
                    className="flex items-center justify-center gap-1.5 rounded-full bg-[#14171A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#272B30]"
                  >
                    <span>Sign Up</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
