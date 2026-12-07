"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type MediaSlide = {
  /** Image path, video file (.mp4/.webm) or any YouTube link. */
  src: string;
  /** Optional: detected from `src` when left out. */
  type?: "image" | "video" | "youtube";
  /** Alt text for images / title for videos. */
  alt?: string;
  caption?: string;
  /** Poster image shown before a video file plays. */
  poster?: string;
};

type Props = {
  slides: MediaSlide[];
  /** Aspect ratio of the frame, e.g. "16/9" (default) or "4/3". */
  aspect?: string;
};

const YT_RE =
  /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/;

function detectType(slide: MediaSlide): NonNullable<MediaSlide["type"]> {
  if (slide.type) return slide.type;
  if (YT_RE.test(slide.src)) return "youtube";
  if (/\.(mp4|webm|ogg|mov)(\?|#|$)/i.test(slide.src)) return "video";
  return "image";
}

function youtubeEmbed(src: string) {
  const id = src.match(YT_RE)?.[1];
  // enablejsapi lets us pause the video when the user moves to another slide
  return id ? `https://www.youtube-nocookie.com/embed/${id}?enablejsapi=1&rel=0` : src;
}

export default function MediaCarousel({ slides = [], aspect = "16/9" }: Props) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start" });
  const [selected, setSelected] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  const pauseAll = useCallback(() => {
    slideRefs.current.forEach((el) => {
      el?.querySelectorAll("video").forEach((v) => v.pause());
      el?.querySelectorAll("iframe").forEach((f) =>
        f.contentWindow?.postMessage(
          JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
          "*"
        )
      );
    });
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      setSelected(emblaApi.selectedScrollSnap());
      setCanPrev(emblaApi.canScrollPrev());
      setCanNext(emblaApi.canScrollNext());
      pauseAll();
    };
    onSelect();
    emblaApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaApi, pauseAll]);

  if (!slides.length) return null;
  const multiple = slides.length > 1;
  const caption = slides[selected]?.caption;

  return (
    <figure
      className="not-prose my-8"
      role="region"
      aria-roledescription="carousel"
      aria-label="Media gallery"
      tabIndex={multiple ? 0 : undefined}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") emblaApi?.scrollPrev();
        if (e.key === "ArrowRight") emblaApi?.scrollNext();
      }}
    >
      <div className="overflow-hidden rounded-xl border bg-muted" ref={emblaRef}>
        <div className="flex touch-pan-y">
          {slides.map((slide, i) => {
            const type = detectType(slide);
            return (
              <div
                key={i}
                ref={(el) => {
                  slideRefs.current[i] = el;
                }}
                className="relative min-w-0 flex-[0_0_100%]"
                style={{ aspectRatio: aspect }}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${slides.length}`}
              >
                {type === "image" && (
                  <Image
                    src={slide.src}
                    alt={slide.alt ?? slide.caption ?? ""}
                    fill
                    sizes="(max-width: 768px) 100vw, 672px"
                    className="object-contain"
                    draggable={false}
                  />
                )}
                {type === "video" && (
                  <video
                    src={slide.src}
                    poster={slide.poster}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full bg-black object-contain"
                    aria-label={slide.alt ?? slide.caption}
                  />
                )}
                {type === "youtube" && (
                  <iframe
                    src={youtubeEmbed(slide.src)}
                    title={slide.alt ?? slide.caption ?? "YouTube video"}
                    loading="lazy"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {(multiple || caption) && (
        <div className="mt-3 flex items-start justify-between gap-4">
          <figcaption className="min-h-[1.25rem] text-sm text-muted-foreground" aria-live="polite">
            {caption}
          </figcaption>

          {multiple && (
            <div className="flex shrink-0 items-center gap-3">
              <div className="flex items-center gap-1.5">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Go to slide ${i + 1}`}
                    aria-current={i === selected}
                    onClick={() => emblaApi?.scrollTo(i)}
                    className={cn(
                      "h-1.5 rounded-full transition-all",
                      i === selected ? "w-5 bg-foreground" : "w-1.5 bg-muted-foreground/40 hover:bg-muted-foreground"
                    )}
                  />
                ))}
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {selected + 1}/{slides.length}
              </span>
              <div className="flex gap-1">
                <button
                  type="button"
                  aria-label="Previous slide"
                  onClick={() => emblaApi?.scrollPrev()}
                  disabled={!canPrev}
                  className="flex h-8 w-8 items-center justify-center rounded-full border text-foreground transition-colors hover:bg-secondary disabled:opacity-30"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next slide"
                  onClick={() => emblaApi?.scrollNext()}
                  disabled={!canNext}
                  className="flex h-8 w-8 items-center justify-center rounded-full border text-foreground transition-colors hover:bg-secondary disabled:opacity-30"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </figure>
  );
}
