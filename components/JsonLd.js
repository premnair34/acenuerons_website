// Renders one or more schema.org objects as JSON-LD for search engines.
export default function JsonLd({ data }) {
  const list = Array.isArray(data) ? data : [data];
  return list.map((item, i) => (
    <script
      key={i}
      type="application/ld+json"
      // JSON.stringify output is safe here; "<" is escaped to avoid closing the script tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, '\\u003c') }}
    />
  ));
}
