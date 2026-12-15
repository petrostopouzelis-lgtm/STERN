import { template } from "@/lib/post-template";

/** A post's text for visitors and crawlers without JavaScript (static build, lib/post-template.js). */
export default function PostNoScript() {
  return (
    <noscript>
      <div className="container">
        <h1 className="title-secondary">{template.title}</h1>
        <p>{template.excerpt}</p>
        <div dangerouslySetInnerHTML={{ __html: template.bodyHtml }} />
      </div>
    </noscript>
  );
}
