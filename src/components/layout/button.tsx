import Link from "next/link";
import type { ComponentPropsWithRef, ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

/*
 * Brand button. Square corners, uppercase letter-spaced label (`eyebrow`), slow 500ms
 * transitions. Renders a <button> by default, or a link when `href` is passed.
 *
 *   <Button>Check Availability</Button>
 *   <Button variant="outline-light" href="/rooms">Explore Your Stay</Button>
 *   <Button variant="gold" href="https://booking.example.com">Book Now</Button>   // new tab
 *   <Button variant="outline-dark" size="icon" aria-label="Next"><ArrowRight /></Button>
 *   <Button variant="link" href="/rooms/duplex">View Details</Button>
 *
 * Icons (any <svg>) are sized automatically. To animate one on hover, use the
 * `button` group: <ArrowRight className="transition-transform group-hover/button:translate-x-1" />
 */

export type ButtonVariant =
  /** Solid gold. Main call to action, works on light and dark/photo backgrounds. */
  | "gold"
  /** Solid forest green. Main action on light backgrounds (forms, content sections). */
  | "forest"
  /** Ivory outline. Secondary action on dark or photo backgrounds. */
  | "outline-light"
  /** Forest outline. Secondary action on light backgrounds. */
  | "outline-dark"
  /** Gold underlined text. Inline "View details"-style link on dark backgrounds. */
  | "link";

export type ButtonSize =
  /** 40px tall. Dense UI such as toolbars or desktop navigation. */
  | "sm"
  /** 44px tall on mobile -> 48px from tablet up. Default. */
  | "md"
  /** 48px tall on mobile -> 56px from tablet up. Hero and section CTAs. */
  | "lg"
  /** Square icon button, 40px -> 44px. Always give it an `aria-label`. */
  | "icon-sm"
  /** Square icon button, 44px -> 48px. Always give it an `aria-label`. */
  | "icon";

type ButtonStyleProps = {
  /** Defaults to `forest`. */
  variant?: ButtonVariant;
  /** Defaults to `md`. Ignored by the `link` variant. */
  size?: ButtonSize;
  /** `true` = always full width; `"mobile"` = full width below 640px only. */
  fullWidth?: boolean | "mobile";
  className?: string;
};

const BASE =
  "eyebrow group/button relative inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-none transition-all duration-500 ease-out " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring " +
  "disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 " +
  "[&_svg]:pointer-events-none [&_svg]:shrink-0";

const VARIANTS: Record<ButtonVariant, string> = {
  gold: "tracking-[0.24em] bg-gold text-ink hover:bg-ivory hover:shadow-gold-glow",
  forest: "tracking-[0.24em] bg-forest text-ivory hover:bg-emerald hover:shadow-soft",
  "outline-light":
    "tracking-[0.24em] border border-ivory/50 bg-transparent text-ivory backdrop-blur-[2px] hover:border-gold hover:bg-ivory/10 hover:text-gold",
  "outline-dark":
    "tracking-[0.24em] border border-forest/40 bg-transparent text-forest hover:border-forest hover:bg-forest hover:text-ivory",
  link: "text-2xs border-b border-gold/60 pb-1 text-gold hover:border-ivory hover:text-ivory",
};

// Heights stay >= 44px on touch screens (except `sm`/`icon-sm`), per accessibility guidance.
const SIZES: Record<ButtonSize, string> = {
  sm: "h-10 px-5 text-2xs",
  md: "h-11 px-6 md:h-12 md:px-7",
  lg: "h-12 px-7 md:h-14 md:px-9",
  "icon-sm": "size-10 md:size-11",
  icon: "size-11 md:size-12",
};

// Exactly one icon-size class is applied per button, so the result never depends on CSS order.
function iconSizeClass(variant: ButtonVariant, size: ButtonSize): string {
  if (variant === "link") return "[&_svg]:size-3.5";
  if (size === "icon") return "[&_svg]:size-5";
  return "[&_svg]:size-4";
}

const FULL_WIDTH = {
  always: "w-full",
  mobile: "w-full sm:w-auto",
} as const;

/** Class string for the button styles, for elements the Button component can't render. */
export function buttonClassName({
  variant = "forest",
  size = "md",
  fullWidth,
  className,
}: ButtonStyleProps = {}): string {
  return cn(
    BASE,
    VARIANTS[variant],
    variant !== "link" && SIZES[size],
    iconSizeClass(variant, size),
    fullWidth === true && FULL_WIDTH.always,
    fullWidth === "mobile" && FULL_WIDTH.mobile,
    className,
  );
}

type ButtonAsButtonProps = ButtonStyleProps &
  Omit<ComponentPropsWithRef<"button">, keyof ButtonStyleProps> & {
    href?: undefined;
    children: ReactNode;
  };

type ButtonAsLinkProps = ButtonStyleProps &
  Omit<ComponentPropsWithRef<"a">, keyof ButtonStyleProps | "href"> & {
    /** Internal paths ("/rooms") use next/link; http(s), mailto:, tel: and # use <a>. */
    href: string;
    children: ReactNode;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

const isInternalPath = (href: string) => href.startsWith("/") && !href.startsWith("//");
const isExternalUrl = (href: string) => /^(https?:)?\/\//.test(href);

export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant, size, fullWidth, className, href, target, rel, ...rest } = props;
    const classes = buttonClassName({ variant, size, fullWidth, className });

    if (isInternalPath(href)) {
      return <Link href={href} target={target} rel={rel} className={classes} {...rest} />;
    }

    // External sites open in a new tab by default; mailto:, tel: and #anchors stay in place.
    const external = isExternalUrl(href);
    const linkTarget = target ?? (external ? "_blank" : undefined);
    const linkRel = rel ?? (linkTarget === "_blank" ? "noopener noreferrer" : undefined);

    return <a href={href} target={linkTarget} rel={linkRel} className={classes} {...rest} />;
  }

  const { variant, size, fullWidth, className, type = "button", ...rest } = props;
  return (
    <button type={type} className={buttonClassName({ variant, size, fullWidth, className })} {...rest} />
  );
}
