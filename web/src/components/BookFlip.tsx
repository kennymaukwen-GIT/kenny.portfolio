"use client";

import {
  useRef,
  useState,
  useEffect,
  forwardRef,
  type ReactElement,
} from "react";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
import HTMLFlipBook from "react-pageflip";

const Page = forwardRef<HTMLDivElement, { src: string; idx: number }>(
  ({ src, idx }, ref) => (
    <div className="bk-page" ref={ref}>
      <img src={src} alt={`Page ${idx + 1}`} draggable={false} />
    </div>
  )
);
Page.displayName = "BookPage";

export default function BookFlip({
  folder,
  pages,
}: {
  folder: string;
  pages: number;
}) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const book = useRef<any>(null);
  const [mounted, setMounted] = useState(false);
  const [page, setPage] = useState(0);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") book.current?.pageFlip()?.flipNext();
      if (e.key === "ArrowLeft") book.current?.pageFlip()?.flipPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const srcs = Array.from(
    { length: pages },
    (_, i) => `/book/${folder}/p${String(i + 1).padStart(3, "0")}.jpg`
  );

  if (!mounted) return <div className="bookflip" />;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Flip = HTMLFlipBook as any;

  return (
    <div className="bookflip">
      <Flip
        width={1100}
        height={777}
        size="stretch"
        minWidth={315}
        maxWidth={1300}
        minHeight={222}
        maxHeight={918}
        drawShadow
        maxShadowOpacity={0.5}
        showCover={false}
        usePortrait
        mobileScrollSupport
        flippingTime={700}
        className="bk"
        ref={book}
        onFlip={(e: { data: number }) => setPage(e.data)}
      >
        {srcs.map((src, i): ReactElement => (
          <Page key={i} src={src} idx={i} />
        ))}
      </Flip>

      <div className="bk-nav">
        <button
          type="button"
          onClick={() => book.current?.pageFlip()?.flipPrev()}
          disabled={page <= 0}
        >
          ← PREV
        </button>
        <span className="bk-count">
          {page + 1} / {pages}
        </span>
        <button
          type="button"
          onClick={() => book.current?.pageFlip()?.flipNext()}
          disabled={page >= pages - 1}
        >
          NEXT PAGE →
        </button>
      </div>
    </div>
  );
}
