"use client";

import { useState, FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, MessageSquare } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  }

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header variant="solid" />

      <main className="mx-auto w-full max-w-[1380px] flex-1 px-4 pt-10 sm:px-6 lg:pt-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Info Column */}
          <div className="space-y-6 lg:col-span-5">
            <span className="inline-flex items-center rounded-full border border-neutral-200 bg-[#F7F8F7] px-3.5 py-1 text-xs font-medium text-neutral-600">
              Contact
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold leading-[1.12] tracking-tight text-[#14171A]">
              Get in Touch with Our Editorial Desk
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-neutral-600">
              Have a story pitch, design essay idea, or feedback on an article?
              Drop us a note and our editors will reply within two business
              days.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-[#F7F8F7] p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#82A592] text-white">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-neutral-500">Email</p>
                  <p className="text-sm font-semibold text-[#14171A]">
                    editorial@postory.blog
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-[#F7F8F7] p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#14171A] text-white">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-neutral-500">Studio</p>
                  <p className="text-sm font-semibold text-[#14171A]">
                    Dhaka · Remote Editorial Collective
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-[#F7F8F7] p-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white border border-neutral-200 text-[#14171A]">
                  <MessageSquare className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-neutral-500">
                    Submissions
                  </p>
                  <p className="text-sm font-semibold text-[#14171A]">
                    Open for Design, Tech &amp; Travel Pitches
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="rounded-[28px] border border-neutral-200/80 bg-[#F7F8F7] p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-xs font-semibold text-[#14171A]"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSent(false);
                    }}
                    placeholder="Your name"
                    className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-[#14171A] outline-none focus:border-[#82A592]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-semibold text-[#14171A]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setSent(false);
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-[#14171A] outline-none focus:border-[#82A592]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="text-xs font-semibold text-[#14171A]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Story pitch, feedback, or collaboration"
                  className="w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-[#14171A] outline-none focus:border-[#82A592]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-xs font-semibold text-[#14171A]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setSent(false);
                  }}
                  placeholder="Tell us about your story idea or question..."
                  className="w-full resize-none rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm text-[#14171A] outline-none focus:border-[#82A592]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#14171A] pl-5 pr-2 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#272B30]"
              >
                <span>Send Message</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#14171A]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>

              {sent && (
                <div className="flex items-center gap-2 rounded-2xl bg-[#82A592]/20 border border-[#82A592]/40 px-4 py-3 text-sm font-medium text-[#2E4D3C]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    Message received! Our editorial desk will get back to you
                    soon.
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
