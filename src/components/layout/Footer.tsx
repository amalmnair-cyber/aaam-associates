import Link from "next/link";
import { nav, site } from "@/data/content";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink text-paper">
      <Container className="grid gap-10 py-14 sm:grid-cols-3">
        <div>
          <p className="font-display text-xl font-semibold">{site.brand}</p>
          <p className="mt-3 text-sm leading-relaxed text-paper/70">{site.tagline}</p>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-wide text-paper/50 uppercase">Explore</p>
          <ul className="mt-3 space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-paper/80 hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-wide text-paper/50 uppercase">Visit</p>
          <ul className="mt-3 space-y-2 text-sm text-paper/80">
            <li>{site.address}</li>
            <li>
              <a href={`tel:${site.phoneHref}`} className="hover:text-paper">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-paper">
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-paper/10 py-6">
        <Container>
          <p className="text-xs text-paper/50">
            © {new Date().getFullYear()} {site.brand}. All rights reserved.
          </p>
        </Container>
      </div>
    </footer>
  );
}
