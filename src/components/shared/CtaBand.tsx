import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function CtaBand({
  title = "Talk to us about your insurance.",
  description = "Call, email, or walk in — we'll help you find the right cover and handle the paperwork.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="rounded-3xl bg-ink px-8 py-16 text-center sm:px-16">
          <h2 className="font-display text-3xl font-semibold text-paper sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-paper/70">{description}</p>
          <div className="mt-9">
            <Button href="/contact" variant="primary">
              Contact Us
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
