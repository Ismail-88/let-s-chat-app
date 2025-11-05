import { NextResponse } from "next/server";

type Shot = { id: string; src: string; poster?: string; caption?: string };

const ALL: Shot[] = Array.from({ length: 50 }).map((_, i) => ({
  id: `shot_${i + 1}`, // unique across the whole dataset
  src:
    i % 2
      ? "https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
      : "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
  poster: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200",
  caption: `Shot #${i + 1}`,
}));

const PAGE = 6;

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const cursor = searchParams.get("cursor"); // last id from previous page

  const startIndex = cursor
    ? Math.max(0, ALL.findIndex(s => s.id === cursor) + 1)
    : 0;

  const items = ALL.slice(startIndex, startIndex + PAGE);
  const nextCursor =
    startIndex + PAGE < ALL.length ? items[items.length - 1]?.id ?? null : null;

  return NextResponse.json({ items, nextCursor });
}
