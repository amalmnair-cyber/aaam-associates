import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/shared/ContactForm";
import { PageHero } from "@/components/shared/PageHero";
import { site } from "@/data/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call, email, or visit AAAM Associates in Kechery, Thrissur.",
};

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`;

  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Call, email, or walk in."
        description="Fill out the form below, call the office directly, or stop by during business hours."
      />

      <section className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-wide text-ink-2 uppercase">Office</p>
              <p className="mt-2 text-ink-2">{site.address}</p>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wide text-ink-2 uppercase">Phone</p>
              <a href={`tel:${site.phoneHref}`} className="mt-2 block text-ink-2 hover:text-primary">
                {site.phone}
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wide text-ink-2 uppercase">Email</p>
              <a href={`mailto:${site.email}`} className="mt-2 block text-ink-2 hover:text-primary">
                {site.email}
              </a>
              <a href={`mailto:${site.emailSecondary}`} className="block text-ink-2 hover:text-primary">
                {site.emailSecondary}
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wide text-ink-2 uppercase">Hours</p>
              <ul className="mt-2 space-y-1">
                {site.hours.map((h) => (
                  <li key={h.day} className="flex justify-between gap-4 text-sm text-ink-2">
                    <span>{h.day}</span>
                    <span>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="overflow-hidden rounded-2xl border border-line">
              <iframe
                src={mapSrc}
                title="AAAM Associates office location"
                width="100%"
                height="220"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <ContactForm />
        </Container>
      </section>
    </>
  );
}
