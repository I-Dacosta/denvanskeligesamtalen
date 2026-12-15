import React from "react";
import Link from "next/link";
import clsx from "clsx";
import { slugify } from "@/lib/slugify";

export type ChapterNavItem = {
  subtitle?: string | null;
};

/**
 * Horizontal chapter navigation shown on each chapter page. Lists every
 * chapter by its subtitle and links to its own page, highlighting the active
 * one.
 */
export function ChapterNav({
  chapters,
  activeSlug,
}: {
  chapters: ChapterNavItem[];
  activeSlug?: string;
}) {
  if (!chapters || chapters.length === 0) return null;

  return (
    <nav aria-label="Kapitler">
      <ul className="flex flex-wrap items-center justify-center gap-x-[clamp(0.3rem,2vw,1rem)] gap-y-2 text-[clamp(0.875rem,4.1vw,1rem)] md:gap-x-8 md:text-[1.375rem]">
        {chapters.map((c) => {
          const slug = slugify(c.subtitle);
          const isActive = slug === activeSlug;
          return (
            <li key={slug}>
              <Link
                href={`/kapittel/${slug}`}
                aria-current={isActive ? "page" : undefined}
                className={clsx(
                  "transition-colors",
                  isActive
                    ? "text-neutral-900"
                    : "text-neutral-500 hover:text-neutral-900"
                )}
              >
                {c.subtitle}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
