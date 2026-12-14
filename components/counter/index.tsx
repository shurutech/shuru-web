"use client";
import "./index.css";
import { useEffect, useRef, useState } from "react";
import { Users, MapPin, Globe, Layers, Handshake } from "lucide-react";

const ICONS = { Users, MapPin, Globe, Layers, Handshake } as const;

type Props = {
  initial: number;
  final: number;
  suffix?: string;
  title: string;
  dark?: boolean;
  icon?: keyof typeof ICONS;
};

export default function AnimatedCounter({
  initial,
  final,
  suffix,
  title,
  dark = false,
  icon,
}: Props) {
  const Icon = icon ? ICONS[icon] : null;
  const [count, setCount] = useState(initial);
  const [hasAnimated, setHasAnimated] = useState(false);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  // Intersection Observer logic
  useEffect(() => {
    if (!boxRef.current) return;
    const node = boxRef.current;
    const observer = new window.IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(node);

    // Immediately check if already in view
    const rect = node.getBoundingClientRect();
    const inView =
      rect.top < window.innerHeight &&
      rect.bottom > 0 &&
      rect.left < window.innerWidth &&
      rect.right > 0;
    if (inView && !hasAnimated) {
      setHasAnimated(true);
    }
    return () => observer.disconnect();
  }, [hasAnimated]);

  // Animation logic
  useEffect(() => {
    if (!hasAnimated) return;
    let start: number | null = null;
    const duration = 2500; // ms
    const animate = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const value = Math.floor(initial + (final - initial) * progress);
      setCount(value);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setCount(final);
      }
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [hasAnimated, initial, final]);

  return (
    <div className="counter-box" ref={boxRef}>
      <span className="counter-value" style={{ color: dark ? "#ffffff" : "" }}>
        {count}
        {suffix && suffix.length > 0 ? suffix : null}
      </span>
      <div className="counter-title-row">
        {Icon ? (
          <span className="counter-icon">
            <Icon size={18} />
          </span>
        ) : null}
        <div className="counter-title" style={{ color: dark ? "#ffffff" : "" }}>
          {title}
        </div>
      </div>
    </div>
  );
}
