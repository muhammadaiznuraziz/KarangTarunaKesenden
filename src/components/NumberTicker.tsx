import { useEffect, useState, useRef } from "react";

interface NumberTickerProps {
  value: number;
  suffix?: string;
  duration?: number; // duration in ms
}

export default function NumberTicker({ value, suffix = "", duration = 1500 }: NumberTickerProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTimestamp: number | null = null;
          
          const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            
            // Easing: easeOutCubic for standard luxurious deceleration
            const progressCubic = 1 - Math.pow(1 - progress, 3);
            
            setCount(Math.floor(progressCubic * value));
            
            if (progress < 1) {
              window.requestAnimationFrame(step);
            } else {
              setCount(value);
            }
          };
          
          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [value, duration]);

  return (
    <span ref={elementRef} className="tabular-nums">
      {count.toLocaleString("id-ID")}{suffix}
    </span>
  );
}
