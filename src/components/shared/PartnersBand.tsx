import { Container } from "@/components/ui/Container";
import { partners } from "@/data/content";

export function PartnersBand() {
  return (
    <section className="border-b border-line bg-ink py-8">
      <Container className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-10">
        <p className="text-xs font-semibold tracking-[0.14em] text-paper/50 uppercase">Agent &amp; Portal Office for</p>
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
          {partners.map((partner) => (
            <span
              key={partner.name}
              className="rounded-full border border-paper/20 px-4 py-1.5 text-sm font-medium text-paper"
            >
              {partner.name}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
