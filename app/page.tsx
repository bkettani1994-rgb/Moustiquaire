import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { TrustBadges } from "@/components/ui/TrustBadges";
import { StatsBar } from "@/components/home/StatsBar";
import { LogosSection } from "@/components/home/LogosSection";
import { WhyUs } from "@/components/home/WhyUs";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Gallery } from "@/components/home/Gallery";
import { Testimonials } from "@/components/home/Testimonials";
import { VideoSection } from "@/components/shared/VideoSection";
import { InstagramSection } from "@/components/shared/InstagramSection";
import { FaqPreview } from "@/components/home/FaqPreview";
import { FinalCta } from "@/components/home/FinalCta";

export const metadata: Metadata = {
  title: "Moustiquaire magnétique sur mesure pour portes et fenêtres",
  description:
    "Configurez votre moustiquaire magnétique sur mesure : dimensions et couleur. Prix calculé en direct, pose adhésive sans perçage, fabrication au Maroc.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="py-10">
        <div className="container-p">
          <TrustBadges />
        </div>
      </section>
      <StatsBar />
      <LogosSection />
      <WhyUs />
      <HowItWorks />
      <Gallery />
      <Testimonials />
      <VideoSection />
      <InstagramSection />
      <FaqPreview />
      <FinalCta />
    </>
  );
}
