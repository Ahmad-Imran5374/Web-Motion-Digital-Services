import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { isExternal } from "@/lib/site";

type Variant = "primary" | "secondary" | "ghost" | "dark";
type Size = "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-xl font-semibold whitespace-nowrap transition-[background-color,color,border-color,transform] duration-150 ease-brand active:translate-y-px disabled:opacity-40";
const variants: Record<Variant, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary-hover",
  secondary: "border-[1.5px] border-primary text-primary hover:bg-primary-soft",
  ghost: "text-foreground hover:bg-primary-soft",
  dark: "border-[1.5px] border-line bg-ink text-white hover:border-primary hover:bg-primary-hover hover:text-on-primary",
};
const sizes: Record<Size, string> = {
  md: "h-11 px-[18px] text-sm",
  lg: "h-11 px-5 text-[15px]",
};

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  arrow?: boolean;
};

/** Link styled as a button. Opens external URLs (e.g. booking links) in a new tab. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  arrow = false,
}: ButtonLinkProps) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </>
  );
  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
