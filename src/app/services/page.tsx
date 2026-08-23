import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { PageHero } from "@/components/shared/PageHero";
import { CtaBand } from "@/components/shared/CtaBand";
import { serviceCategories } from "@/data/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Insurance, investments, RTO services, travel booking, documentation, and land & construction support from AAAM Associates.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything handled from one office."
        description="Insurance policies, government paperwork, travel bookings, and more — browse what AAAM Associates can help with."
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="space-y-16">
            {serviceCategories.map((category, i) => (
              <Reveal key={category.slug} delay={i * 60}>
                <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-ink">{category.title}</h2>
                    <p className="mt-2 text-muted">{category.description}</p>
                  </div>
                  <ul className="divide-y divide-line border-t border-b border-line">
                    {category.services.map((service) => (
                      <li key={service.name} className="py-4">
                        <p className="font-medium text-ink">{service.name}</p>
                        <p className="mt-1 text-sm text-muted">{service.description}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
