import { Hero } from "@/components/home/Hero";
import { PartnersBand } from "@/components/shared/PartnersBand";
import { Approach } from "@/components/shared/Approach";
import { ServicesTeaser } from "@/components/home/ServicesTeaser";
import { FaqSection } from "@/components/shared/FaqSection";
import { CtaBand } from "@/components/shared/CtaBand";

export default function Home() {
  return (
    <>
      <Hero />
      <PartnersBand />
      <Approach />
      <ServicesTeaser />
      <FaqSection />
      <CtaBand />
    </>
  );
}
