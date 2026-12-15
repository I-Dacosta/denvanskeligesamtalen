import type { JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
import { textStyles } from "@/lib/editor";
import type { Media } from "@/payload-types";

// Lexical stores the toolbar's style names on the text node, not the CSS.
export const chapterConverters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  text(args) {
    const render = defaultConverters.text;
    const content = typeof render === "function" ? render(args) : args.node.text;
    const state = args.node.$;
    if (!state) return content;

    const { color, size, font } = state;
    return (
      <span style={{
        color: typeof color === "string" ? textStyles.color[color]?.css?.color : undefined,
        fontSize: typeof size === "string" ? textStyles.size[size]?.css?.["font-size"] : undefined,
        fontFamily: typeof font === "string" ? textStyles.font[font]?.css?.["font-family"] : undefined,
      }}>
        {content}
      </span>
    );
  },
  upload({ node }) {
    if (node.relationTo !== "media" || typeof node.value !== "object" || !node.value) return null;
    const media = node.value as Media;
    if (!media.url) return null;
    if (!media.mimeType?.startsWith("image/")) {
      return <a href={media.url}>{media.filename}</a>;
    }
    const alignment = ["left", "center", "right"].includes(String(node.fields?.alignment))
      ? String(node.fields?.alignment) : "center";
    const width = ["full", "three-quarter", "half"].includes(String(node.fields?.width))
      ? String(node.fields?.width) : "full";
    const caption = typeof node.fields?.caption === "string" ? node.fields.caption : "";
    return (
      <figure className={`chapter-image chapter-image--${width} chapter-image--${alignment}`}>
        {/* Images come from Payload and retain their original aspect ratio. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={media.url} alt={media.alt || ""} width={media.width ?? undefined} height={media.height ?? undefined} loading="lazy" />
        {caption ? <figcaption>{caption}</figcaption> : null}
      </figure>
    );
  },
});

export const titleConverters: JSXConvertersFunction = (args) => ({
  ...chapterConverters(args),
  paragraph: ({ node, nodesToJSX }) => (
    <span className="block">{node.children.length ? nodesToJSX({ nodes: node.children }) : <br />}</span>
  ),
  heading: ({ node, nodesToJSX }) => (
    <span className="block">{nodesToJSX({ nodes: node.children })}</span>
  ),
});
