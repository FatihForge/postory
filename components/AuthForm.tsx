"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
} from "lucide-react";
import { getInitials, saveStoredUser } from "@/lib/auth";

interface AuthFormProps {
  mode: "signin" | "signup";
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const isSignUp = mode === "signup";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const trimmedEmail = email.trim();
    const trimmedName = name.trim();

    if (isSignUp && trimmedName.length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      return;
    }

    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    const displayName = isSignUp
      ? trimmedName
      : trimmedEmail.split("@")[0].replace(/[._-]+/g, " ");
    const formattedName = displayName
      .split(" ")
      .filter(Boolean)
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join(" ");

    saveStoredUser({
      name: formattedName || "Postory Reader",
      email: trimmedEmail,
      initials: getInitials(formattedName || trimmedEmail),
    });

    setSuccessMessage(
      isSignUp
        ? "Account created! Redirecting to Postory..."
        : "Welcome back! Redirecting to Postory..."
    );

    setTimeout(() => {
      router.push("/");
    }, 650);
  }

  return (
    <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 rounded-[28px] sm:rounded-[34px] border border-neutral-200/80 bg-[#F7F8F7] p-4 sm:p-6 lg:grid-cols-12 lg:items-stretch">
      {/* Left Visual Sage-Green / Photo Card */}
      <div className="relative flex min-h-[260px] sm:min-h-[340px] flex-col justify-between overflow-hidden rounded-[22px] sm:rounded-[26px] bg-[#1F3438] p-6 sm:p-8 text-white lg:col-span-5">
        <Image
          src={isSignUp ? "/images/blog-lifestyle.jpg" : "/images/blog-design.jpg"}
          alt="Postory reading space"
          fill
          sizes="(max-width: 1024px) 100vw, 420px"
          className="object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14171A]/90 via-[#14171A]/45 to-[#14171A]/40" />

        <div className="relative z-10 flex items-center justify-between">
          <span className="rounded-full bg-[#82A592] px-3.5 py-1 text-xs font-semibold text-white">
            Postory Membership
          </span>
          <span className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[11px] font-medium backdrop-blur-md">
            Free Access
          </span>
        </div>

        <div className="relative z-10 space-y-2.5 pt-10">
          <h2 className="text-2xl sm:text-3xl font-bold leading-snug">
            {isSignUp
              ? "Join 18,400+ Curious Readers on Postory"
              : "Welcome Back to Your Reading Desk"}
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed text-white/85">
            {isSignUp
              ? "Create your free reader profile to save favorite essays, personalize newsletter topics, and join community conversations."
              : "Sign in to access your saved stories, tailored categories, and Friday editorial dispatches."}
          </p>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex flex-col justify-center rounded-[22px] sm:rounded-[26px] bg-white p-5 sm:p-8 shadow-xs lg:col-span-7">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#14171A]">
            {isSignUp ? "Create your Postory account" : "Sign in to Postory"}
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600">
            {isSignUp ? (
              <>
                Already have an account?{" "}
                <Link
                  href="/signin"
                  className="font-semibold text-[#14171A] underline underline-offset-4 hover:text-[#688C79]"
                >
                  Sign In
                </Link>
              </>
            ) : (
              <>
                New to Postory?{" "}
                <Link
                  href="/signup"
                  className="font-semibold text-[#14171A] underline underline-offset-4 hover:text-[#688C79]"
                >
                  Create an account
                </Link>
              </>
            )}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {isSignUp && (
            <div className="space-y-1.5">
              <label
                htmlFor="auth-name"
                className="text-xs font-semibold text-[#14171A]"
              >
                Full Name
              </label>
              <div className="flex items-center gap-2.5 rounded-2xl border border-neutral-200 bg-[#F7F8F7] px-4 py-3 focus-within:border-[#82A592] focus-within:bg-white">
                <User className="h-4 w-4 text-neutral-400 shrink-0" />
                <input
                  id="auth-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rahman"
                  className="w-full bg-transparent text-sm text-[#14171A] placeholder:text-neutral-400 outline-none"
                />
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="auth-email"
              className="text-xs font-semibold text-[#14171A]"
            >
              Email Address
            </label>
            <div className="flex items-center gap-2.5 rounded-2xl border border-neutral-200 bg-[#F7F8F7] px-4 py-3 focus-within:border-[#82A592] focus-within:bg-white">
              <Mail className="h-4 w-4 text-neutral-400 shrink-0" />
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-transparent text-sm text-[#14171A] placeholder:text-neutral-400 outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="auth-password"
                className="text-xs font-semibold text-[#14171A]"
              >
                Password
              </label>
              {!isSignUp && (
                <Link
                  href="/contact"
                  className="text-[11px] font-medium text-neutral-500 hover:text-[#14171A]"
                >
                  Need help?
                </Link>
              )}
            </div>
            <div className="flex items-center gap-2.5 rounded-2xl border border-neutral-200 bg-[#F7F8F7] px-4 py-3 focus-within:border-[#82A592] focus-within:bg-white">
              <Lock className="h-4 w-4 text-neutral-400 shrink-0" />
              <input
                id="auth-password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full bg-transparent text-sm text-[#14171A] placeholder:text-neutral-400 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="text-neutral-400 hover:text-[#14171A]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-2xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          {successMessage && (
            <div className="flex items-center gap-2 rounded-2xl bg-[#82A592]/20 border border-[#82A592]/40 px-4 py-2.5 text-xs font-medium text-[#2E4D3C]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{successMessage}</span>
            </div>
          )}

          <button
            type="submit"
            className="mt-2 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#14171A] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#272B30]"
          >
            <span>{isSignUp ? "Create Account" : "Sign In"}</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#14171A]">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
