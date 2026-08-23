import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/data/content";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <p className="mb-5 inline-flex items-center rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-semibold tracking-wide text-ink-2 uppercase">
            Insurance &amp; Everyday Services
          </p>
          <h1 className="font-display text-4xl leading-[1.1] font-semibold text-ink sm:text-5xl lg:text-6xl">
            {site.tagline}
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">{site.description}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="/contact" variant="primary">
              Contact Us
            </Button>
            <Button href="/services" variant="outline">
              View Services
            </Button>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-md">
          <ShieldGraphic />
        </div>
      </Container>
    </section>
  );
}

function ShieldGraphic() {
  const nodes = [
    { x: 120, y: 15 },
    { x: 215, y: 70 },
    { x: 215, y: 180 },
    { x: 120, y: 235 },
    { x: 25, y: 180 },
    { x: 25, y: 70 },
  ];

  return (
    <svg viewBox="0 0 240 250" fill="none" className="h-full w-full" aria-hidden="true">
      <circle
        cx="120"
        cy="125"
        r="110"
        stroke="var(--color-accent)"
        strokeOpacity="0.25"
        strokeWidth="2"
        strokeDasharray="2 10"
      />
      {nodes.map((node, i) => (
        <circle key={i} cx={node.x} cy={node.y} r="6" fill={i % 2 === 0 ? "var(--color-primary)" : "var(--color-accent)"} />
      ))}
      <path
        d="M120,40 L178,63 L178,118 C178,163 152,193 120,209 C88,193 62,163 62,118 L62,63 Z"
        fill="var(--color-surface)"
        stroke="var(--color-primary)"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M92,122 L112,144 L152,100"
        stroke="var(--color-accent)"
        strokeWidth="9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
