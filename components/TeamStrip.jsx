import { BlurImage } from "./BlurImage";
import Link from "next/link";
import { ArrowRight, BookOpen, PenTool } from "lucide-react";
import { EDITORIAL_TEAM } from "@/data/blogs";

export function TeamStrip() {
  return (
    <section className="mx-auto mt-14 w-full max-w-[1380px] px-3 sm:px-6 lg:mt-24">
      <div className="mx-auto max-w-xl text-center space-y-2.5">
        <div className="flex items-center justify-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#14171A] text-white">
            <PenTool className="h-3.5 w-3.5" />
          </span>
          <span className="rounded-full border border-neutral-200 bg-white px-3.5 py-1 text-xs font-medium text-neutral-600">
            Contributors
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#14171A]">
          Meet the dedicated writers
        </h2>
        <Link
          href="/about"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-[#14171A]"
        >
          <span>Read More</span>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#14171A] text-white">
            <ArrowRight className="h-3 w-3" />
          </span>
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {EDITORIAL_TEAM.map((member) => (
          <div
            key={member.name}
            className="group relative aspect-[4/4.2] overflow-hidden rounded-[26px] bg-neutral-900"
          >
            <BlurImage
              src={member.image}
              alt={member.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/15" />

            <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#14171A] shadow-sm backdrop-blur-sm">
                <BookOpen className="h-3.5 w-3.5" />
              </span>
              <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#14171A] shadow-sm">
                {member.articles} essays
              </span>
            </div>

            <div className="absolute inset-x-4 bottom-4 text-white">
              <h3 className="text-base font-bold">{member.name}</h3>
              <p className="text-xs text-white/80">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
