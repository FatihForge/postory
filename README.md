# Postory — Modern Editorial Blog & Story Journal

**Postory** is a responsive editorial blog and storytelling web application built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**. Designed with a calm, magazine-inspired aesthetic, Postory pairs atmospheric photography with tactile pill navigation, sage-green (`#82A592`) editorial highlights, instant search and category filtering, and clean multi-page reading experiences.

---

## Features

- **Responsive Navigation Header (`Header.tsx`):**
  - Brand logo (`POSTORY`), `Home`, `About`, `Blogs`, `Categories`, and `Contact` navigation links.
  - Integrated live search bar that queries articles via `/blogs?q=...`.
  - **Sign In** and **Sign Up** reader authentication flow with session persistence and user profile badge.
  - Mobile drawer navigation with tap-outside-to-close backdrop and `Escape` key support.
- **Editorial Hero Section (`HeroSection.tsx`):**
  - Iconic top notched cutout logo integration over full-bleed hero photography.
  - Welcome introduction, bold editorial headline, `Explore Blogs` CTA, shareable link widget, weekly digest card, and platform-styled social buttons (**Instagram**, **X / Twitter**, **Facebook**).
- **Category Spotlight & Editorial Intro (`EditorialIntro.tsx`, `CategorySpotlight.tsx`):**
  - Interactive carousel highlights and category filter tabs (`Design`, `Technology`, `Travel`, `Lifestyle`, `Wellness`) inside a sage-green featured showcase.
- **Latest Blogs Grid (`LatestBlogs.tsx`, `BlogCard.tsx`):**
  - Displays curated blog cards with cover image, category badge, read time, publication date, title, excerpt, author badge, live search, category pills, and pagination controls.
- **Full Article Reader (`/blogs/[slug]`):**
  - Dedicated article detail pages with metadata, pull-quotes, reading time, author details, and related stories.
- **Newsletter Subscription (`NewsletterSection.tsx`):**
  - Topic-selectable weekly dispatch signup form with instant confirmation feedback.
- **Dedicated Footer (`Footer.tsx`):**
  - Brand summary, Quick Links, Categories, Social Media links, and quick email subscription input.

---

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/) & [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/) & custom SVG brand icons
- **Font:** `Plus Jakarta Sans` & `Geist Mono` via `next/font/google`

---

## Project Structure

```text
├── app/
│   ├── about/page.tsx          # Editorial mission, stats & contributors
│   ├── blogs/
│   │   ├── page.tsx            # Searchable & filterable blog archive
│   │   └── [slug]/page.tsx     # Dynamic article reading page
│   ├── categories/page.tsx     # Topic directory
│   ├── contact/page.tsx        # Contact & story pitch form
│   ├── signin/page.tsx         # Reader sign-in page
│   ├── signup/page.tsx         # Reader sign-up page
│   ├── globals.css             # Global styles & Tailwind theme tokens
│   ├── icon.svg                # Postory favicon
│   ├── layout.tsx              # Root layout & typography
│   └── page.tsx                # Landing page
├── components/
│   ├── AuthForm.tsx            # Reusable Sign In / Sign Up form
│   ├── BlogCard.tsx            # Blog post card component
│   ├── BlogsExplorer.tsx       # Client search & category explorer
│   ├── CategorySpotlight.tsx   # Interactive category showcase
│   ├── EditorialIntro.tsx      # Featured editorial strip
│   ├── Footer.tsx              # Reusable site footer
│   ├── Header.tsx              # Reusable responsive header
│   ├── HeroSection.tsx         # Hero banner & platform social links
│   ├── LatestBlogs.tsx         # Latest blogs grid with filters
│   ├── Logo.tsx                # Postory brand mark
│   ├── NewsletterSection.tsx   # Newsletter subscription section
│   └── TeamStrip.tsx           # Contributors showcase
├── data/
│   └── blogs.ts                # Blog posts, categories & team data
├── lib/
│   └── auth.ts                 # Client-side auth state helpers
└── public/
    └── images/                 # Editorial photography assets
```

---

## Getting Started

### Prerequisites

- **Node.js** `18.18+` (or `20+` / `24+`)
- **npm** (or `pnpm` / `yarn`)

### Installation & Local Development

1. **Clone the repository:**

   ```bash
   git clone https://github.com/FatihForge/postory.git
   cd postory
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Run the development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for production:**

   ```bash
   npm run build
   npm run start
   ```

   *(If running in an environment without native Turbopack support, use `npx next build --webpack`.)*

---

## Available Routes

| Route | Description |
| :--- | :--- |
| `/` | Home page with Hero, Category Spotlight, Latest Blogs & Newsletter |
| `/blogs` | Full blog archive with search query (`?q=`) and category (`?category=`) filters |
| `/blogs/[slug]` | Individual long-form article view |
| `/categories` | Curated editorial categories directory |
| `/about` | About Postory, editorial philosophy & team |
| `/contact` | Contact form & editorial desk details |
| `/signin` | Reader Sign In page |
| `/signup` | Reader Sign Up page |

---

## Author

Made with care by **FatihForge** — [github.com/FatihForge](https://github.com/FatihForge)
