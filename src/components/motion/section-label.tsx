import { cn } from "@/lib/utils/cn";

type SectionLabelProps = {
  label: string;
  /** `dark` for light backgrounds, `light` for dark backgrounds. */
  tone?: "dark" | "light";
  /** Show the short gold rule before the label. Defaults to true. */
  rule?: boolean;
  className?: string;
};

/** Editorial section label: optional gold rule, uppercase label. */
export function SectionLabel({ label, tone = "dark", rule = true, className }: SectionLabelProps) {
  return (
    <p className={cn("flex items-center gap-4", tone === "light" ? "text-gold" : "text-moss", className)}>
      {rule && <span aria-hidden="true" className="gold-rule" />}
      <span className="eyebrow">{label}</span>
    </p>
  );
}
