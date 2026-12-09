import Image from "next/image";
import type { Project } from "@/types";

/**
 * Project preview. Uses a real screenshot when `project.image` is set,
 * otherwise generated brand artwork so layouts are complete before screenshots exist.
 */
export function ProjectVisual({
  project,
  className = "",
  // Generous defaults so high-DPI screens get a sharp srcset candidate rather than an upscaled small one.
  sizes = "(min-width: 1024px) 66vw, 100vw",
}: {
  project: Pick<Project, "title" | "image" | "accent">;
  className?: string;
  sizes?: string;
}) {
  if (project.image) {
    return (
      <div className={`relative overflow-hidden bg-background ${className}`}>
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes={sizes}
          quality={95}
          className="object-contain"
        />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`${project.title} project artwork`}
      className={`relative overflow-hidden bg-primary-soft ${className}`}
    >
      <span
        aria-hidden
        className="absolute bottom-4 left-5 max-w-[90%] truncate font-display text-4xl font-semibold tracking-tight text-primary/20 sm:text-5xl"
      >
        {project.title}
      </span>
    </div>
  );
}
