'use client';

import { useEffect, useRef, useState } from 'react';
import { animateCounter } from '@/lib/animations';

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  label?: string;
}

export default function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
  duration = 2,
  label,
}: AnimatedCounterProps) {
  const counterRef = useRef<HTMLDivElement>(null);
  const [isAnimated, setIsAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isAnimated) {
          setIsAnimated(true);
          animateCounter(counterRef.current, value, duration, suffix);
        }
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, [value, duration, suffix, isAnimated]);

  return (
    <div className="text-center">
      <div className="flex items-baseline justify-center gap-1">
        {prefix && <span className="text-lg">{prefix}</span>}
        <div
          ref={counterRef}
          className="text-4xl md:text-5xl font-bold text-accent"
        >
          0
        </div>
      </div>
      {label && <p className="text-foreground/70 mt-2 text-sm font-medium">{label}</p>}
    </div>
  );
}
