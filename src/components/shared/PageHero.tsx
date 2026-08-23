import { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-line bg-surface py-16 sm:py-20">
      <Container>
        <p className="text-sm font-semibold tracking-wide text-primary uppercase">{eyebrow}</p>
        <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold text-ink sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{description}</p>
        {children}
      </Container>
    </section>
  );
}
