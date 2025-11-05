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
  const didInit = useRef(false);

  /** Fetch + Prevent Duplicate Items */
  const loadPage = useCallback(async () => {
    if (busy || !hasMore) return;
    setBusy(true);

    try {
      const url = cursor ? `/api/shots?cursor=${cursor}` : "/api/shots";
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error(`Failed to fetch shots: ${res.status}`);
      const data: Resp = await res.json();

      setItems((prev) => {
        const seen = new Set(prev.map((v) => v.id));
        const fresh = data.items.filter((v) => !seen.has(v.id));
        return [...prev, ...fresh];
      });

      setCursor(data.nextCursor);
      setHasMore(Boolean(data.nextCursor));
    } finally {
      setBusy(false);
    }
  }, [busy, hasMore, cursor]);

  /** First Load (without disabling deps rule) */
  useEffect(() => {
    if (didInit.current) return;
    didInit.current = true;
    void loadPage();
  }, [loadPage]);

  /** Infinite Scroll Load More */
  useEffect(() => {
    const sentinel = sentinelRef.current;
    const root = listRef.current;
    if (!sentinel || !root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          void loadPage();
        }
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
      (entries) => {
        for (const entry of entries) {
          const video = entry.target as HTMLVideoElement;
          const visible = entry.intersectionRatio > 0.8;

          if (visible) {
            if (active && active !== video) active.pause();
            active = video;
            active.play().catch(() => {});
          } else {
            if (video !== active) {
              video.pause();
            }
          }
        }
      },
      {
        root,
        threshold: [0, 0.5, 0.8, 1],
      }
    );

    videos.forEach((v) => observer.observe(v));
    return () => {
      observer.disconnect();
      if (active) active.pause();
    };
  }, [items.length]);

  /** Attach HLS or direct src to a <video> */
  const attachHls = useCallback(async (video: HTMLVideoElement, src: string) => {
    // Non-HLS: set src directly
    const isHls = src.toLowerCase().endsWith(".m3u8");
    if (!isHls) {
      // If an old MediaSource was attached, reset first
      try {
        video.removeAttribute("src");
        video.load();
      } catch {}
      video.src = src;
      return;
    }

    // Native HLS (Safari, iOS)
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      try {
        video.removeAttribute("src");
        video.load();
      } catch {}
      video.src = src;
      return;
    }

    // hls.js for other browsers
    const Hls = await loadHls();
    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(src);
      hls.attachMedia(video);

      // Best-effort cleanup on src change/unmount via one-off listeners
      const onEmptied = () => {
        hls.destroy();
        video.removeEventListener("emptied", onEmptied);
      };
      video.addEventListener("emptied", onEmptied);
    } else {
      // Fallback: try setting src anyway
      try {
        video.removeAttribute("src");
        video.load();
      } catch {}
      video.src = src;
    }
  }, []);

  return (
    <div className="w-full h-screen bg-gray-900 border-r border-gray-800">
      <div
        ref={listRef}
        className="
          h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth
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
  attachHls: (v: HTMLVideoElement, src: string) => void | Promise<void>;
}) {
  const vRef = useRef<HTMLVideoElement | null>(null);

  // Callback ref ensures node is mounted before we touch it (no non-null assertions)
  const setVideoRef = useCallback(
    (node: HTMLVideoElement | null) => {
      vRef.current = node;
      if (!node) return;

      node.muted = true;
      node.playsInline = true;
      node.preload = "metadata";

      // Attach source/HLS
      void attachHls(node, shot.src);
    },
    [attachHls, shot.src]
  );

  // Preload the *next* video's bytes to reduce buffering when snapping
  useEffect(() => {
    if (!nextSrc) return;

    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "video";
    link.href = nextSrc;
    document.head.appendChild(link);

    return () => {
      if (link.parentNode) link.parentNode.removeChild(link);
    };
  }, [nextSrc]);

  return (
    <video
      ref={setVideoRef}
      // Setting an empty string keeps TS/linters calm if they insist on a string; HLS will attach its MediaSource.
      src=""
      className="h-full w-full object-cover m-auto"
      loop
      muted
      playsInline
      // poster={shot.poster} // uncomment if you have posters
      onClick={(e) => {
        const v = e.currentTarget;
        if (v.paused) v.play().catch(() => {});
        else v.pause();
      }}
    />
  );
}
