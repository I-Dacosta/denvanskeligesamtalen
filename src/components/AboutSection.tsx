import Link from "next/link";
import { RichText, type JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";
import { defaultNavigationContent, type NavData } from "@/lib/navigationContent";
import { renderRichText } from "@/lib/renderRichText";
import { chapterConverters, titleConverters } from "@/lib/richTextConverters";

const aboutTitleConverters: JSXConvertersFunction = (args) => ({
  ...titleConverters(args),
  list: ({ node, nodesToJSX }) => <span className="block">{nodesToJSX({ nodes: node.children })}</span>,
  listitem: ({ node, nodesToJSX }) => <span className="block">{nodesToJSX({ nodes: node.children })}</span>,
  quote: ({ node, nodesToJSX }) => <span className="block">{nodesToJSX({ nodes: node.children })}</span>,
  upload: () => null,
  horizontalrule: () => null,
});

function renderAboutContent(content: NavData["about"]["description"]) {
  if (content && !Array.isArray(content) && typeof content === "object" && content.root) {
    return <RichText data={content as SerializedEditorState} converters={chapterConverters} disableContainer />;
  }
  return renderRichText(content);
}

export function AboutSection({
  data,
  pages = [],
  heading,
  headingRich,
}: {
  data?: NavData | null;
  pages?: Array<{ title: string; slug: string }>;
  heading?: string | null;
  headingRich?: SerializedEditorState | null;
}) {
  const content = data || defaultNavigationContent;

  return (
    <section
      id="informasjon"
      aria-labelledby="about-heading"
      className="w-full bg-white px-4 pb-24 pt-16 text-neutral-900 md:px-12 md:pb-32 md:pt-24"
    >
      <div className="mx-auto max-w-7xl border-t border-neutral-200 pt-12 md:pt-16">
        <div className="mx-auto w-full max-w-[52rem]">
          <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 md:text-sm">
            {content.about.sectionLabel}
          </p>
          <h2 id="about-heading" className="chapter-title text-center text-balance font-normal">
            {headingRich ? (
              <RichText data={headingRich} converters={aboutTitleConverters} disableContainer />
            ) : heading || content.about.heading}
          </h2>
          <div className="chapter-text mx-auto text-left text-neutral-700">
            {content.about.subtitle ? (
              <p className="mb-6 text-xl leading-relaxed text-neutral-600 md:text-2xl">
                {content.about.subtitle}
              </p>
            ) : null}
            <div>
              {renderAboutContent(content.about.description)}
            </div>
            {content.about.partnersHeading || content.about.partnersText ? (
              <div className="mt-10 border-t border-neutral-200 pt-8">
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-neutral-500">
                  {content.about.partnersHeading}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-600">
                  {content.about.partnersText}
                </p>
              </div>
            ) : null}
          </div>
        </div>

        {content.artists?.length ? (
          <div className="mt-20 grid gap-12 border-t border-neutral-200 pt-12 md:mt-24 md:grid-cols-2 md:gap-16 md:pt-16">
            {content.artists.map((artist, index) => (
              <section key={`${artist.name}-${index}`} aria-label={artist.name}>
                <h3 className="mb-2 text-2xl font-medium tracking-tight">{artist.name}</h3>
                <p className="mb-6 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  {artist.role}
                </p>
                <div className="space-y-4 text-base leading-relaxed text-neutral-700">
                  {renderAboutContent(artist.bio)}
                </div>
                {artist.website ? (
                  <a
                    href={artist.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-block text-sm text-neutral-700 underline underline-offset-4 hover:text-neutral-950"
                  >
                    {artist.website.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "")}
                  </a>
                ) : null}
              </section>
            ))}
          </div>
        ) : null}

        {pages.length ? (
          <nav aria-label="Flere sider" className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-neutral-200 pt-8">
            {pages.map((page) => (
              <Link key={page.slug} href={`/${page.slug}`} className="text-base text-neutral-700 underline underline-offset-4 hover:text-neutral-950">
                {page.title}
              </Link>
            ))}
          </nav>
        ) : null}
      </div>
    </section>
  );
}
