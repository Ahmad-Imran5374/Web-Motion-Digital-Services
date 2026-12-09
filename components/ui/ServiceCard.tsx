import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import type { Service } from "@/types";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-surface shadow-md p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:shadow-lg">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary ">
        <ServiceIcon name={service.icon} />
      </span>
      <h3 className="mt-6 font-display text-2xl font-medium text-foreground">
        <Link href={`/services/${service.slug}`} className="after:absolute after:inset-0 after:content-['']">
          {service.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 leading-relaxed text-muted">{service.summary}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary">
        Learn more
        <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
      </span>
    </article>
  );
}
