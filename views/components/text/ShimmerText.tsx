"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";
import tailwindConfig from "@/tailwind.config";
import { cn } from "@/views/lib/cn";

const STEP_MIN_MS = 18;
const STEP_MAX_MS = 24;
const SETTLE_MS = 220;
const LINE_HOLD_MS = 140;
const SHIMMER_STAGGER_MS = 16;
const SHIMMER_IN_MS = 220;

const ACCENTS = accentPalette();

type Word =
  | { kind: "space" }
  | { kind: "word"; glyphs: { char: string; index: number }[] };

type LineRange = { start: number; end: number };

type ShimmerTextProps = {
  lines: readonly string[];
  className?: string;
  lineClassName?: string;
  /** Element watched for enter and return. Defaults to this text. */
  viewportRef?: RefObject<HTMLElement | null>;
  /** Fires once, after the last letter fades to white. */
  onRevealComplete?: () => void;
};

function accentPalette() {
  const theme = tailwindConfig.theme;
  const colors =
    theme && typeof theme !== "function"
      ? (theme.extend?.colors as Record<string, string> | undefined)
      : undefined;

  return [
    colors?.["shimmer-teal"] ?? "#2EC4C6",
    colors?.["shimmer-yellow"] ?? "#FFC845",
    colors?.["shimmer-blue"] ?? "#8FD3F4",
    colors?.["shimmer-gold"] ?? "#C9A24A",
  ];
}

function pickAccent() {
  return ACCENTS[Math.floor(Math.random() * ACCENTS.length)] ?? "#ffffff";
}

function buildLines(lines: readonly string[]) {
  let index = 0;
  const model = lines.map((line) =>
    line
      .split(/(\s+)/)
      .filter((token) => token.length > 0)
      .map((token): Word => {
        if (/^\s+$/.test(token)) return { kind: "space" };
        const glyphs = Array.from(token).map((char) => ({
          char,
          index: index++,
        }));
        return { kind: "word", glyphs };
      })
  );
  const ranges: LineRange[] = model.map((tokens) => {
    const glyphs = tokens.flatMap((token) =>
      token.kind === "word" ? token.glyphs : []
    );
    if (glyphs.length === 0) return { start: index, end: index };
    return {
      start: glyphs[0].index,
      end: glyphs[glyphs.length - 1].index + 1,
    };
  });

  return { model, count: index, ranges };
}

export function ShimmerText({
  lines,
  className,
  lineClassName,
  viewportRef,
  onRevealComplete,
}: ShimmerTextProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const onDoneRef = useRef(onRevealComplete);
  onDoneRef.current = onRevealComplete;

  const signature = lines.join("\n");
  const { model, count, ranges } = useMemo(
    () => buildLines(signature.split("\n")),
    [signature]
  );
  const rangesRef = useRef(ranges);
  rangesRef.current = ranges;

  const accentsRef = useRef<string[]>([]);
  const [shown, setShown] = useState(0);
  const [closing, setClosing] = useState(false);
  const [revealDone, setRevealDone] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [shimmer, setShimmer] = useState<string[] | null>(null);
  const [shimmerLine, setShimmerLine] = useState(-1);

  useEffect(() => {
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reducedRef = { current: reducedQuery.matches };
    const startedRef = { current: false };
    const doneRef = { current: false };
    const shimmeringRef = { current: false };
    const onScreenRef = { current: false };
    let stepTimer = 0;
    let settleTimer = 0;
    let shimmerTimer = 0;

    const clearTimers = () => {
      window.clearTimeout(stepTimer);
      window.clearTimeout(settleTimer);
      window.clearTimeout(shimmerTimer);
    };

    const finishReveal = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      setRevealDone(true);
      onDoneRef.current?.();
    };

    const runReveal = () => {
      if (reducedRef.current || count === 0) {
        finishReveal();
        return;
      }

      let next = 0;
      setShown(0);
      setClosing(false);
      const tick = () => {
        if (reducedRef.current) return;
        accentsRef.current[next] = pickAccent();
        next += 1;
        setShown(next);
        if (next >= count) {
          settleTimer = window.setTimeout(() => {
            setClosing(true);
            settleTimer = window.setTimeout(finishReveal, SETTLE_MS);
          }, LINE_HOLD_MS);
          return;
        }
        const atLineEnd = rangesRef.current.some((range) => range.end === next);
        const gap = atLineEnd
          ? LINE_HOLD_MS
          : STEP_MIN_MS + Math.random() * (STEP_MAX_MS - STEP_MIN_MS);
        stepTimer = window.setTimeout(tick, gap);
      };
      tick();
    };

    const runShimmer = () => {
      if (
        !doneRef.current ||
        shimmeringRef.current ||
        reducedRef.current ||
        !onScreenRef.current ||
        count === 0
      ) {
        return;
      }

      shimmeringRef.current = true;
      setShimmer(Array.from({ length: count }, () => pickAccent()));

      const playLine = (line: number) => {
        if (!shimmeringRef.current) return;
        if (line >= rangesRef.current.length) {
          setShimmerLine(line);
          shimmerTimer = window.setTimeout(() => {
            shimmeringRef.current = false;
            setShimmer(null);
            setShimmerLine(-1);
          }, SETTLE_MS);
          return;
        }

        setShimmerLine(line);
        const range = rangesRef.current[line];
        const length = Math.max(1, range.end - range.start);
        const reachEnd =
          (length - 1) * SHIMMER_STAGGER_MS + SHIMMER_IN_MS + LINE_HOLD_MS;
        shimmerTimer = window.setTimeout(() => playLine(line + 1), reachEnd);
      };

      playLine(0);
    };

    if (reducedRef.current) {
      setReduced(true);
      finishReveal();
    }

    const onMotionChange = () => {
      if (!reducedQuery.matches) return;
      reducedRef.current = true;
      setReduced(true);
      clearTimers();
      shimmeringRef.current = false;
      setShimmer(null);
      setShimmerLine(-1);
      finishReveal();
    };

    const target = viewportRef?.current ?? rootRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreenRef.current = Boolean(entry?.isIntersecting);
        if (!entry?.isIntersecting || startedRef.current || reducedRef.current) {
          return;
        }
        startedRef.current = true;
        runReveal();
      },
      { threshold: 0.35 }
    );

    if (target) observer.observe(target);

    const onFocus = () => runShimmer();
    const onVisibility = () => {
      if (document.visibilityState === "visible") runShimmer();
    };

    reducedQuery.addEventListener("change", onMotionChange);
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      reducedQuery.removeEventListener("change", onMotionChange);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisibility);
      clearTimers();
    };
  }, [count, viewportRef]);

  return (
    <span ref={rootRef} aria-hidden="true" className={className}>
        {model.map((tokens, lineIndex) => (
          <span key={lineIndex} className={cn("block", lineClassName)}>
            {tokens.map((token, tokenIndex) =>
              token.kind === "space" ? (
                <span key={`space-${tokenIndex}`}> </span>
              ) : (
                <span
                  key={`word-${tokenIndex}`}
                  className="inline-block whitespace-nowrap"
                >
                  {token.glyphs.map((glyph) => {
                    const isShown = reduced || glyph.index < shown;
                    const line = ranges[lineIndex];
                    const pastLine =
                      shown > line.end ||
                      (closing && lineIndex === ranges.length - 1);
                    const inShimmer = shimmer != null && shimmerLine >= 0 && !reduced;
                    const shimmerActive = inShimmer && lineIndex === shimmerLine;
                    const shimmerPast = inShimmer && lineIndex < shimmerLine;
                    const revealHold =
                      isShown && !reduced && !revealDone && !inShimmer && !pastLine;
                    const revealPast =
                      isShown && !reduced && !revealDone && !inShimmer && pastLine;
                    const accent = inShimmer
                      ? shimmer[glyph.index]
                      : accentsRef.current[glyph.index];
                    const shimmerDelay =
                      (glyph.index - line.start) * SHIMMER_STAGGER_MS;
                    const animation = shimmerActive
                      ? `letter-line-in ${SHIMMER_IN_MS}ms ease-out ${shimmerDelay}ms forwards`
                      : shimmerPast || revealPast
                        ? `letter-settle ${SETTLE_MS}ms ease-out forwards`
                        : undefined;

                    return (
                      <span
                        key={glyph.index}
                        className={cn(
                          "inline-block text-white motion-reduce:animate-none motion-reduce:opacity-100",
                          isShown ? "opacity-100" : "opacity-0",
                          (shimmerPast || revealPast) && "animate-letter-settle",
                          shimmerActive && "animate-letter-line-in"
                        )}
                        style={
                          animation
                            ? ({
                                "--letter-accent": accent,
                                animation,
                              } as CSSProperties)
                            : revealHold
                              ? { color: accent }
                              : undefined
                        }
                      >
                        {glyph.char}
                      </span>
                    );
                  })}
                </span>
              )
            )}
          </span>
        ))}
    </span>
  );
}

export default ShimmerText;
