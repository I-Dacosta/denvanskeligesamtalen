import { RichText } from "@payloadcms/richtext-lexical/react";
import { PlayButton } from "@/components/PlayButton";
import { chapterConverters, titleConverters } from "@/lib/richTextConverters";
import { convertLexicalToPlaintext } from "@payloadcms/richtext-lexical/plaintext";
import type { StoryChapter } from "@/payload-types";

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
