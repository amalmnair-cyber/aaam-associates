import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { serviceCategories } from "@/data/content";

export function ServicesTeaser() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="What we handle" title="One office, six kinds of help." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {serviceCategories.map((category, i) => (
            <Reveal key={category.slug} delay={i * 60}>
              <div className="h-full rounded-3xl border border-line bg-surface p-7">
                <h3 className="font-display text-lg font-semibold text-ink">{category.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{category.description}</p>
                <ul className="mt-4 space-y-1.5">
                  {category.services.map((service) => (
                    <li key={service.name} className="text-sm text-ink-2">
                      {service.name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button href="/services" variant="primary">
            See all services
          </Button>
        </div>
      </Container>
    </section>
  );
}
