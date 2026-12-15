import {
  lexicalEditor,
  FixedToolbarFeature,
  TextStateFeature,
  defaultColors,
  createServerFeature,
  UploadFeature,
} from "@payloadcms/richtext-lexical";

export const textStyles: NonNullable<Parameters<typeof TextStateFeature>[0]>["state"] = {
  color: {
    defaultColor: { label: "Default color", css: { color: "inherit" } },
    ...defaultColors.text,
    brandBlue: { label: "Brand Blue", css: { color: "#1d4ed8" } },
    neutral: { label: "Neutral", css: { color: "#404040" } },
  },
  size: {
    defaultSize: { label: "Default size", css: { "font-size": "inherit" } },
    tiny: { label: "75%", css: { "font-size": "0.75em" } },
    small: { label: "85%", css: { "font-size": "0.85em" } },
    medium: { label: "100%", css: { "font-size": "1em" } },
    bigger: { label: "110%", css: { "font-size": "1.1em" } },
    large: { label: "125%", css: { "font-size": "1.25em" } },
    larger: { label: "150%", css: { "font-size": "1.5em" } },
    xlarge: { label: "160%", css: { "font-size": "1.6em" } },
    huge: { label: "200%", css: { "font-size": "2em" } },
  },
  font: {
    defaultFont: { label: "Default font", css: { "font-family": "inherit" } },
    sans: { label: "Sans serif", css: { "font-family": "Arial, Helvetica, sans-serif" } },
    serif: { label: "Serif", css: { "font-family": "Georgia, 'Times New Roman', serif" } },
    mono: { label: "Monospace", css: { "font-family": "ui-monospace, 'SF Mono', monospace" } },
  },
};

/**
 * Shared rich-text editor used across every `richText` field.
 *
 * Starts from Payload's default feature set (bold, italic, underline,
 * strikethrough, headings, alignment, lists, links, blockquote, inline
 * images, horizontal rule, inline toolbar, …) and adds:
 *  - a persistent (fixed) toolbar so all controls are always visible, and
 *  - TextState controls for inline text COLOR, SIZE and FONT.
 *
 * Inline colors use a curated, contrast-safe palette (Payload's defaultColors
 * plus a few brand tones). Per-block / per-section backgrounds use the free
 * hex color fields in `fields/color.ts`.
 */
export const richTextEditor = lexicalEditor({
  features: ({ defaultFeatures }) => [
    ...defaultFeatures,
    FixedToolbarFeature(),
    TextStateFeature({ state: textStyles }),
  ],
});

const chapterTextStyles = createServerFeature({
  key: "textState",
  feature: {
    ClientFeature: "/components/admin/ChapterTextStyles#ChapterTextStyles",
    clientFeatureProps: { state: textStyles },
  },
});

export const chapterEditor = lexicalEditor({
  features: ({ defaultFeatures }) => [
    ...defaultFeatures.filter(({ key }) => key !== "upload"),
    UploadFeature({
      collections: {
        media: {
          fields: [
            {
              name: "alignment",
              label: "Image alignment",
              type: "select",
              defaultValue: "center",
              options: [
                { label: "Left", value: "left" },
                { label: "Center", value: "center" },
                { label: "Right", value: "right" },
              ],
            },
            {
              name: "width",
              label: "Image size",
              type: "select",
              defaultValue: "full",
              options: [
                { label: "Full width", value: "full" },
                { label: "Three-quarter width", value: "three-quarter" },
                { label: "Half width", value: "half" },
              ],
            },
            { name: "caption", label: "Caption (optional)", type: "text" },
          ],
        },
      },
    }),
    FixedToolbarFeature(),
    chapterTextStyles(),
  ],
});

export const chapterTitleEditor = lexicalEditor({
  features: ({ defaultFeatures }) => [
    ...defaultFeatures.filter(({ key }) => [
      "bold", "italic", "underline", "strikethrough", "subscript",
      "superscript", "paragraph", "align", "toolbarInline",
    ].includes(key)),
    FixedToolbarFeature(),
    chapterTextStyles(),
  ],
});
