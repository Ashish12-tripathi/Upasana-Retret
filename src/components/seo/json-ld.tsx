type JsonLdProps = {
  /** A schema.org object, e.g. { "@context": "https://schema.org", "@type": "Organization", ... }. */
  data: Record<string, unknown>;
};

/**
 * Renders structured data as a JSON-LD script tag (server component).
 * `<` is escaped so the payload cannot close the script element early.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
