"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { renderRichText } from "@/lib/renderRichText";
import { defaultNavigationContent, type NavData } from "@/lib/navigationContent";

export type PageLink = { title: string; slug: string };

export function Navbar({
  data,
  pages = [],
  chapterNavigation,
}: {
  data?: NavData;
  pages?: PageLink[];
  chapterNavigation?: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  const navData = data || defaultNavigationContent;

  return (
    <>
      {!isHome && <header className={`${chapterNavigation ? "sticky grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] bg-white px-2 md:grid-cols-[1fr_auto_1fr]" : "relative grid-cols-[1fr_auto] px-4 md:fixed"} top-0 left-0 right-0 z-50 grid items-center py-[0.675rem] text-neutral-950 md:px-[2.7rem] md:py-[1.35rem]`}>
        <div className="text-xs font-semibold tracking-wider uppercase leading-none">
          {/* Home button — shown on every page except the home page */}
          {!isHome && (
            <Link
              href="/"
              aria-label="Hjem"
              className="group inline-flex min-h-11 min-w-11 items-center transition-opacity hover:opacity-70"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="m3 10 9-7 9 7" />
                <path d="M5 9v11h14V9" />
                <path d="M9 20v-6h6v6" />
              </svg>
            </Link>
          )}
        </div>
        {chapterNavigation ? (
          <>
            <div className="min-w-0">{chapterNavigation}</div>
            <div aria-hidden="true" />
          </>
        ) : (
        <button 
          onClick={() => setIsOpen(true)}
          aria-label="Åpne meny"
          aria-expanded={isOpen}
          className="group flex min-h-11 min-w-11 items-center justify-end justify-self-end transition-opacity hover:opacity-70"
        >
          <div className="flex h-5 w-5 flex-col justify-between">
            <span className="ml-auto block h-[2px] w-full bg-neutral-950 transition-all group-hover:w-3/4" />
            <span className="block h-[2px] w-full bg-neutral-950" />
            <span className="ml-auto block h-[2px] w-full bg-neutral-950 transition-all group-hover:w-1/2" />
          </div>
        </button>
        )}
      </header>}

      {/* Full Screen Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Informasjon"
            onKeyDown={(event) => {
              if (event.key === "Escape") setIsOpen(false);
            }}
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] bg-white text-neutral-900 overflow-y-auto"
          >
            {/* Close Button */}
            <div className="absolute top-6 right-6 md:top-12 md:right-12 z-50">
              <button 
                onClick={() => setIsOpen(false)}
                autoFocus
                className="group flex items-center gap-2 text-sm font-bold tracking-widest uppercase hover:text-black transition-colors"
              >
                <span>Lukk</span>
                <div className="relative w-6 h-6">
                  <span className="absolute top-1/2 left-0 w-full h-[1px] bg-neutral-600 rotate-45 group-hover:bg-black transition-colors" />
                  <span className="absolute top-1/2 left-0 w-full h-[1px] bg-neutral-600 -rotate-45 group-hover:bg-black transition-colors" />
                </div>
              </button>
            </div>

            <div className="min-h-screen w-full max-w-5xl mx-auto px-6 py-24 md:py-32 flex flex-col gap-24">

              {/* Page links */}
              {pages.length > 0 && (
                <nav className="flex flex-col gap-3">
                  <Link
                    href="/"
                    onClick={() => setIsOpen(false)}
                    className="text-2xl md:text-3xl font-light text-neutral-900 hover:text-neutral-500 transition-colors w-fit"
                  >
                    Forside
                  </Link>
                  {pages.map((page) => (
                    <Link
                      key={page.slug}
                      href={`/${page.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="text-2xl md:text-3xl font-light text-neutral-900 hover:text-neutral-500 transition-colors w-fit"
                    >
                      {page.title}
                    </Link>
                  ))}
                </nav>
              )}

              {/* Project Section (Primary Focus) */}
              <section className="max-w-3xl">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                >
                  <h2 className="text-xs md:text-sm text-neutral-500 uppercase tracking-widest mb-6">{navData.about.sectionLabel}</h2>
                  <h1 className="text-4xl md:text-6xl font-light mb-8 text-neutral-900">{navData.about.heading}</h1>
                  <p className="text-xl md:text-2xl font-light text-neutral-600 mb-8">{navData.about.subtitle}</p>
                  
                  <div className="space-y-6 text-base md:text-lg font-light leading-relaxed text-neutral-700">
                    {renderRichText(navData.about.description)}
                  </div>

                  <div className="mt-12 pt-12 border-t border-neutral-200">
                    <h3 className="text-xs text-neutral-500 uppercase tracking-widest mb-4">{navData.about.partnersHeading}</h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {navData.about.partnersText}
                    </p>
                  </div>
                </motion.div>
              </section>

              {/* Artists Section (Secondary Focus) */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 pt-12 border-t border-neutral-200/50">
                {navData.artists.map((artist, index) => (
                  <motion.div
                    key={artist.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + (index * 0.1), duration: 0.8 }}
                  >
                    <h3 className="text-2xl font-light text-neutral-900 mb-2">{artist.name}</h3>
                    <p className="text-sm text-neutral-500 uppercase tracking-wider mb-6">{artist.role}</p>
                    
                    <div className="space-y-4 text-sm md:text-base font-light text-neutral-600 leading-relaxed mb-8">
                      {renderRichText(artist.bio)}
                    </div>
                    
                    {artist.website && (
                      <div className="flex flex-col gap-2">
                        <a href={artist.website} target="_blank" rel="noopener noreferrer" className="text-sm text-neutral-900 hover:text-neutral-600 transition-colors underline underline-offset-4 decoration-neutral-300">
                          {artist.website.replace('https://', '').replace('www.', '').replace(/\/$/, '')}
                        </a>
                      </div>
                    )}
                  </motion.div>
                ))}
              </section>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
