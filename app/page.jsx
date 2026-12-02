import { HeroSection } from "@/components/HeroSection";
import { EditorialIntro } from "@/components/EditorialIntro";
import { CategorySpotlight } from "@/components/CategorySpotlight";
import { LatestBlogs } from "@/components/LatestBlogs";
import { NewsletterSection } from "@/components/NewsletterSection";
import { TeamStrip } from "@/components/TeamStrip";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="flex-1">
        <HeroSection />
        <EditorialIntro />
        <CategorySpotlight />
        <LatestBlogs />
        <NewsletterSection />
        <TeamStrip />
      </main>
      <Footer />
    </div>
  );
}
