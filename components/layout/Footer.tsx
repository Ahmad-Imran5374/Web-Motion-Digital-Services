import { Logo } from "@/components/ui/Logo";
import Link from "next/link";
import { services } from "@/data/services";
import { mainNav, siteConfig } from "@/lib/site";

export function Footer() {
  const { social, contactEmail } = siteConfig;
  return (
    <footer className="border-t border-line bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label="Web Motion Digital Services home">
            <Logo markSize={40} />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">{siteConfig.tagline}</p>
          <address className="mt-5 text-sm not-italic leading-relaxed text-muted">
            <a href={siteConfig.address.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-primary-hover">
              {siteConfig.address.lines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </a>
          </address>
          <a
            href={siteConfig.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 block text-sm text-primary hover:text-primary-hover"
          >
            WhatsApp: {siteConfig.whatsapp.display}
          </a>
          {contactEmail && (
            <a href={`mailto:${contactEmail}`} className="mt-2 inline-block text-sm text-primary hover:text-primary-hover">
              {contactEmail}
            </a>
          )}
        </div>

        <nav aria-label="Services">
          <h2 className="text-sm font-medium text-foreground">Services</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-primary-hover">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="text-sm font-medium text-foreground">Company</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            {mainNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-primary-hover">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-medium text-foreground">Start a project</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li>
              <Link href="/contact?intent=quote" className="hover:text-primary-hover">
                Get a Project Quote
              </Link>
            </li>
            <li>
              <a
                href={siteConfig.bookingUrl}
                className="hover:text-primary-hover"
                {...(/^https?:/.test(siteConfig.bookingUrl) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                Book a Consultation
              </a>
            </li>
            {social.linkedin && (
              <li>
                <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary-hover">
                  LinkedIn
                </a>
              </li>
            )}
            {social.github && (
              <li>
                <a href={social.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary-hover">
                  GitHub
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-muted sm:px-8">
          &copy; {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
