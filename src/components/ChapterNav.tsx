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
    <nav className="w-full px-4 pt-8 md:pt-28" aria-label="Kapitler">
      <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-base sm:gap-x-10 sm:text-lg md:text-xl">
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
