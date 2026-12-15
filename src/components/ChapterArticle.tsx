import { RichText, type JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
import { PlayButton } from "@/components/PlayButton";
import { textStyles } from "@/lib/editor";
import { convertLexicalToPlaintext } from "@payloadcms/richtext-lexical/plaintext";
import type { StoryChapter } from "@/payload-types";

// Lexical stores the toolbar's style names on the text node, not the CSS.
const chapterConverters: JSXConvertersFunction = ({ defaultConverters }) => ({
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
});

const titleConverters: JSXConvertersFunction = (args) => ({
  ...chapterConverters(args),
  paragraph: ({ node, nodesToJSX }) => (
    <span className="block">{node.children.length ? nodesToJSX({ nodes: node.children }) : <br />}</span>
  ),
  heading: ({ node, nodesToJSX }) => (
    <span className="block">{nodesToJSX({ nodes: node.children })}</span>
  ),
});

export function ChapterArticle({ chapter }: { chapter: StoryChapter }) {
  const hasFormattedTitle = chapter.formattedTitle &&
    convertLexicalToPlaintext({ data: chapter.formattedTitle }).trim().length > 0;
  return (
    <section className="flex flex-1 items-center justify-center px-5 py-12 sm:px-8 md:py-20">
      <div
        className="w-full min-w-0 max-w-[52rem] text-center text-neutral-800"
        style={chapter.textColor ? { color: chapter.textColor } : undefined}
      >
        <h1 className="chapter-title text-balance wrap-anywhere font-normal">
          {hasFormattedTitle ? (
            <RichText data={chapter.formattedTitle!} converters={titleConverters} disableContainer />
          ) : <>
          {chapter.titleLine1}
          {chapter.titleLine2 ? (
            <>
              <br />
              {chapter.titleLine2}
            </>
          ) : null}
          </>}
        </h1>
        <RichText
          data={chapter.text}
          converters={chapterConverters}
          className="rich-text chapter-text mx-auto text-left wrap-anywhere"
        />
        {chapter.showPlayButton ? (
          <PlayButton audioUrl={chapter.podcastUrl ?? undefined} />
        ) : null}
      </div>
    </section>
  );
}
