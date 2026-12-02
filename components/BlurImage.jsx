"use client";

import { useState } from "react";
import Image from "next/image";
import heroBg from "@/public/images/hero-bg.jpg";
import blogDesign from "@/public/images/blog-design.jpg";
import blogTech from "@/public/images/blog-tech.jpg";
import blogTravel from "@/public/images/blog-travel.jpg";
import blogLifestyle from "@/public/images/blog-lifestyle.jpg";
import blogWellness from "@/public/images/blog-wellness.jpg";

const STATIC_IMAGES = {
  "/images/hero-bg.jpg": heroBg,
  "/images/blog-design.jpg": blogDesign,
  "/images/blog-tech.jpg": blogTech,
  "/images/blog-travel.jpg": blogTravel,
  "/images/blog-lifestyle.jpg": blogLifestyle,
  "/images/blog-wellness.jpg": blogWellness,
};

const FALLBACK_BLUR_DATA_URL =
  "data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 10'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%23283d3e'/%3E%3Cstop offset='50%25' stop-color='%23597a6b'/%3E%3Cstop offset='100%25' stop-color='%2382a592'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='16' height='10' fill='url(%23g)'/%3E%3C/svg%3E";

export function BlurImage({ src, alt, className = "", onLoad, ...props }) {
  const resolvedSrc = typeof src === "string" ? STATIC_IMAGES[src] ?? src : src;
  const srcKey = typeof src === "string" ? src : resolvedSrc?.src ?? "";
  const [loadedKey, setLoadedKey] = useState(null);
  const isLoaded = loadedKey === srcKey;

  const isStaticImport =
    typeof resolvedSrc === "object" && resolvedSrc !== null;

  return (
    <Image
      src={resolvedSrc}
      alt={alt}
      placeholder="blur"
      blurDataURL={isStaticImport ? undefined : FALLBACK_BLUR_DATA_URL}
      onLoad={(event) => {
        setLoadedKey(srcKey);
        if (onLoad) {
          onLoad(event);
        }
      }}
      className={`${className} transition-[filter,transform] duration-700 ease-out ${
        isLoaded ? "blur-0" : "blur-md scale-[1.03]"
      }`}
      {...props}
    />
  );
}
