import { Footer } from "@/components/footer";
import { GallerySection } from "@/components/gallery-section";
import { HeroSection } from "@/components/hero-section";
import { MeetTheCouple } from "@/components/meet-the-couple-section";
import { ShareMemories } from "@/components/share-memories-section";
import { TimelineSection } from "@/components/timeline-section";
import { WeddingDetails } from "@/components/wedding-details-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection/>
      <MeetTheCouple/>
      <TimelineSection/>
      <WeddingDetails/>
      <GallerySection/>
      <ShareMemories/>
      <Footer/>
    </main>
  );
}
