"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Play, X, ZoomIn, ZoomOut } from "lucide-react";
import { screenURL, type Screen } from "@/data/portfolio";

export default function Gallery({ slug, screens }: { slug: string; screens: Screen[] }) {
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const current = screens[index];
  const tourIndex = screens.findIndex((screen) => screen.video);
  const src = screenURL(slug, current.file);
  const video = current.video && "/screens/" + slug + "/" + current.video;

  function select(next: number) {
    setZoomed(false);
    setIndex((next + screens.length) % screens.length);
  }
  function navigate(e: KeyboardEvent) {
    if (e.target instanceof HTMLVideoElement || zoomed) return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      select(index + (e.key === "ArrowLeft" ? -1 : 1));
    }
  }
  function start(e: TouchEvent) {
    touch.current =
      e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
  }
  function finish(e: TouchEvent) {
    if (!touch.current || zoomed) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.35) {
      select(index + (dx > 0 ? -1 : 1));
      // Suppress the click some touch browsers send after a swipe.
      if (e.cancelable) e.preventDefault();
    }
  }
  const controls = (
    <div className="slide-controls">
      <button type="button" aria-label="Previous slide" onClick={() => select(index - 1)}>
        <ChevronLeft size={21} />
      </button>
      <button type="button" aria-label="Next slide" onClick={() => select(index + 1)}>
        <ChevronRight size={21} />
      </button>
    </div>
  );
  const caption = (
    <div className="slide-caption" aria-live="polite" aria-atomic="true">
      <span>
        {index + 1} / {screens.length}
      </span>
      <strong>{current.title}</strong>
    </div>
  );
  return (
    <section
      className="gallery"
      aria-label="Project gallery"
      aria-roledescription="carousel"
      onKeyDown={navigate}
    >
      <div className="stage">
        {video ? (
          <video
            key={video}
            aria-label={current.alt}
            src={video}
            controls
            playsInline
            preload="metadata"
            poster={src}
            autoPlay={!expanded}
            muted
          />
        ) : (
          <button
            type="button"
            aria-label={"Enlarge " + current.title}
            className="preview"
            onClick={() => {
              setExpanded(true);
              dialog.current?.showModal();
            }}
            onTouchStart={start}
            onTouchEnd={finish}
          >
            <Image
              className="screenshot"
              src={src}
              key={src}
              alt={current.alt}
              width={1600}
              height={1000}
              loading="eager"
              fetchPriority="high"
              draggable={false}
            />
            <span>
              <Maximize2 size={18} />
            </span>
          </button>
        )}
        {index === 0 && tourIndex > 0 && (
          <button className="watch-tour" type="button" onClick={() => select(tourIndex)}>
            <Play size={15} fill="currentColor" aria-hidden />
            Watch tour
          </button>
        )}
      </div>
      <div className="slide-meta">
        {caption}
        {controls}
      </div>
      <div className="thumbs" aria-label="Choose a slide" role="group">
        {screens.map((item, i) => (
          <button
            type="button"
            key={item.title}
            aria-label={"Show " + item.title}
            aria-pressed={i === index}
            title={item.title}
            onClick={() => select(i)}
          >
            <Image
              src={screenURL(slug, item.file)}
              alt=""
              width={160}
              height={90}
              loading={item.file === current.file ? "eager" : "lazy"}
            />
            {item.video && (
              <span>
                <Play size={18} fill="currentColor" />
              </span>
            )}
          </button>
        ))}
      </div>
      <dialog
        className="lightbox"
        ref={dialog}
        aria-label="Expanded project gallery"
        onClose={() => {
          setZoomed(false);
          setExpanded(false);
        }}
      >
        <div className="lightbox-bar">
          {caption}
          {!video && (
            <button
              type="button"
              aria-label={zoomed ? "Zoom out" : "Zoom in"}
              onClick={() => setZoomed(!zoomed)}
            >
              {zoomed ? <ZoomOut /> : <ZoomIn />}
            </button>
          )}
          <button type="button" aria-label="Close gallery" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <div
          className={"large-view" + (zoomed ? " is-zoomed" : "")}
          onTouchStart={start}
          onTouchEnd={finish}
          key={src}
        >
          {!expanded ? null : video ? (
            <video
              controls
              playsInline
              src={video}
              poster={src}
              preload="none"
              aria-label={current.alt}
            />
          ) : (
            <button
              type="button"
              aria-label={zoomed ? "Fit image" : "Magnify image"}
              onClick={() => setZoomed(!zoomed)}
            >
              <Image src={src} width={1600} height={1000} alt={current.alt} draggable={false} />
            </button>
          )}
        </div>
        <div className="lightbox-footer">
          <p>{current.alt}</p>
          {controls}
        </div>
      </dialog>
    </section>
  );
}
