"use client";

import { useEffect, useRef, useState, useCallback } from "react";

async function loadHls() {
  const mod = await import("hls.js");
  return mod.default;
}

type Shot = { id: string; src: string; poster?: string; caption?: string };
type Resp = { items: Shot[]; nextCursor: string | null };

export default function ShotsFeed() {
  const [items, setItems] = useState<Shot[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const listRef = useRef<HTMLDivElement | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  /** Fetch + Prevent Duplicate Items */
  const loadPage = useCallback(async () => {
    if (busy || !hasMore) return;
    setBusy(true);

    try {
      const url = cursor ? `/api/shots?cursor=${cursor}` : "/api/shots";
      const res = await fetch(url, { cache: "no-store" });
      const data: Resp = await res.json();

      setItems(prev => {
        const seen = new Set(prev.map(v => v.id));
        const fresh = data.items.filter(v => !seen.has(v.id));
        return [...prev, ...fresh];
      });

      setCursor(data.nextCursor);
      setHasMore(Boolean(data.nextCursor));
    } finally {
      setBusy(false);
    }
  }, [busy, hasMore, cursor]);

  /** First Load */
  useEffect(() => {
    loadPage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Infinite Scroll Load More */
  useEffect(() => {
    const sentinel = sentinelRef.current;
    const root = listRef.current;
    if (!sentinel || !root) return;

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) loadPage();
      },
      { root, rootMargin: "500px 0px 500px 0px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [loadPage]);

  /** Autoplay the most visible video */
  useEffect(() => {
    const root = listRef.current;
    if (!root) return;

    const videos = Array.from(root.querySelectorAll("video"));
    let active: HTMLVideoElement | null = null;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          const video = entry.target as HTMLVideoElement;
          const visible = entry.intersectionRatio > 0.8;

          if (visible) {
            if (active && active !== video) active.pause();
            active = video;
            active.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      {
        root,
        threshold: [0, 0.5, 0.8, 1],
      }
    );

    videos.forEach(v => observer.observe(v));
    return () => observer.disconnect();
  }, [items.length]);

  const attachHls = useCallback(async (video: HTMLVideoElement, src: string) => {
    const isHls = src.endsWith(".m3u8");
    if (!isHls) {
      video.src = src;
      return;
    }
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
      return;
    }
    const Hls = await loadHls();
    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(src);
      hls.attachMedia(video);
    }
  }, []);

  return (
    <div className="w-full h-screen  bg-gray-900 border-r border-gray-800  ">
      <div
        ref={listRef}
        className="
          h-screen  overflow-y-scroll snap-y snap-mandatory scroll-smooth
          overscroll-contain touch-pan-y
          [&::-webkit-scrollbar]:hidden [scrollbar-width:none] [-ms-overflow-style:none]
        "
      >
        {items.map((shot, i) => (
          <section
            key={shot.id}
            className="
             mt-[100px] snap-center h-[98%] lg:max-w-[540px] mx-auto 
              relative flex items-center justify-center bg-neutral-900
            "
          >
            <Video
              shot={shot}
              attachHls={attachHls}
              nextSrc={items[i + 1]?.src}
            />
            <div className="pointer-events-none absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/50">
              <p className="text-white text-sm">{shot.caption}</p>
            </div>
          </section>
        ))}

        <div
          ref={sentinelRef}
          className="h-20 flex items-center justify-center text-gray-400 text-sm"
        >
          {busy ? "Loading…" : hasMore ? "Scroll for more" : "✨ End of videos"}
        </div>
      </div>
    </div>
  );
}

function Video({
  shot,
  nextSrc,
  attachHls,
}: {
  shot: Shot;
  nextSrc?: string;
  attachHls: (v: HTMLVideoElement, src: string) => void;
}) {
  const ref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const v = ref.current!;
    v.muted = true;
    v.playsInline = true;
    v.preload = "metadata";
    attachHls(v, shot.src);
  }, [shot.src, attachHls]);

  // Preload next video
  useEffect(() => {
    if (!nextSrc) return;
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "video";
    link.href = nextSrc;
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, [nextSrc]);

  return (
    <video
      ref={ref}
      className="h-full w-full object-cover m-auto"
      loop
      muted
      playsInline
      onClick={(e) => {
        const v = e.currentTarget;
        v.paused ? v.play() : v.pause();
      }}
    />
  );
}
