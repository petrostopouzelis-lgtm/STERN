/**
 * schema.org structured data as a <script type="application/ld+json"> tag
 * (data from lib/structured-data.js). "<" is escaped so text can't close the tag.
 *
 *   <JsonLd data={articleLd({ … })} />
 *   <JsonLd data={[jobPostingLd({ … }), breadcrumbLd([…])]} />
 */
export default function JsonLd({ data }) {
  const items = Array.isArray(data) ? data : [data];
  return items.map((item, i) => (
    <script
      key={i}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, "\\u003c") }}
    />
  ));
}
