import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { quoteHref, siteConfig } from "@/lib/site";

export function ConsultationCTA({
  title = "Ready to build something that works?",
  description = "Tell us about your idea or challenge. We will help you scope it and map the fastest route to a successful launch.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="py-16 sm:py-24">
      <Container>
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-line bg-surface px-6 py-16 text-center sm:px-16 sm:py-20">
          <h2 id="cta-title" className="mx-auto max-w-2xl font-display text-4xl font-medium leading-tight text-foreground sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted">{description}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <ButtonLink href={siteConfig.bookingUrl} size="lg">
              Book a Consultation
            </ButtonLink>
            <ButtonLink href={quoteHref} variant="secondary" size="lg">
              Get a Project Quote
            </ButtonLink>
          </div>
          <p className="mt-6 text-sm text-muted">
            Prefer not to book a call?{" "}
            <a
              href={siteConfig.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline-offset-4 hover:underline"
            >
              Fill our quick form
            </a>
            {" or "}
            <a
              href={siteConfig.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline-offset-4 hover:underline"
            >
              message us on WhatsApp
            </a>
            .
          </p>
        </div>
      </Container>
    </section>
  );
}
