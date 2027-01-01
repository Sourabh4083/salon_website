/** Structured data for search engines. Renders nothing visible. */
export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      // Product text comes from admin; escaping "<" keeps it from closing the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
