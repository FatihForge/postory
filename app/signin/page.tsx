import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AuthForm } from "@/components/AuthForm";

export const metadata: Metadata = {
  title: "Sign In — Postory",
  description: "Sign in to your Postory reader account.",
};

export default function SignInPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header variant="solid" />
      <main className="mx-auto w-full max-w-[1380px] flex-1 px-3 py-8 sm:px-6 sm:py-14">
        <AuthForm mode="signin" />
      </main>
      <Footer />
    </div>
  );
}
