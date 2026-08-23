import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { differentiators } from "@/data/content";

export function Approach() {
  return (
    <section className="border-y border-line bg-surface py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Why AAAM Associates" title="Insurance and everyday paperwork, handled properly." align="center" />
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {differentiators.map((item, i) => (
            <Reveal key={item.title} delay={i * 80}>
              <div className="text-center sm:text-left">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-sm font-semibold text-paper sm:mx-0">
                  {i + 1}
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
