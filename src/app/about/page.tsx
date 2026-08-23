import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/shared/CtaBand";
import { site, aboutContent, partners } from "@/data/content";

export const metadata: Metadata = {
  title: "About",
  description: "About K. Manikandan and AAAM Associates in Kechery, Thrissur.",
};

export default function AboutPage() {
  const initials = site.agent.name
    .replace(/\./g, "")
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <>
      <section className="border-b border-line bg-surface py-16 sm:py-20">
        <Container className="grid items-center gap-12 lg:grid-cols-[auto_1fr]">
          <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-full bg-primary font-display text-4xl font-semibold text-paper">
            {initials}
          </div>
          <div>
            <p className="text-sm font-semibold tracking-wide text-primary uppercase">About {site.brand}</p>
            <h1 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">{site.agent.name}</h1>
            <p className="mt-1 text-muted">{site.agent.role}</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{aboutContent.intro}</p>
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Approach" title="How AAAM Associates works." />
          <div className="mt-12 grid gap-8 sm:grid-cols-3">
            {aboutContent.approach.map((item, i) => (
              <Reveal key={item.title} delay={i * 100}>
                <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-surface py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Backed by" title="Agent & Portal Office" />
          <ul className="mt-8 space-y-3">
            {partners.map((partner) => (
              <li key={partner.name} className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                <span className="font-medium text-ink">{partner.name}</span>
                <span className="text-sm text-muted">{partner.note}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
