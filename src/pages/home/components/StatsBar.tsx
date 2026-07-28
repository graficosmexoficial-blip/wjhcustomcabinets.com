import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";

interface StatItem {
  value: number;
  suffix: string;
  label: string;
  description: string;
}

const statValues = [
  { value: 20, suffix: "+" },
  { value: 500, suffix: "+" },
  { value: 100, suffix: "%" },
  { value: 4, suffix: ".9" },
];

function useCountUp(target: number, duration = 2000, isActive = false) {
  const [count, setCount] = useState(0);
  const startTimeRef = useRef<number | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!isActive) {
      setCount(0);
      return;
    }
    startTimeRef.current = null;
    const step = (timestamp: number) => {
      if (startTimeRef.current === null) startTimeRef.current = timestamp;
      const progress = Math.min((timestamp - startTimeRef.current) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [target, duration, isActive]);

  return count;
}

function StatCard({ stat, isActive }: { stat: StatItem; isActive: boolean }) {
  const count = useCountUp(stat.value, 2200, isActive);
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center px-6 py-8">
      <p className="text-4xl md:text-5xl font-extrabold text-foreground-950 mb-1">
        {count}<span className="text-primary-500">{stat.suffix}</span>
      </p>
      <p className="text-primary-500 font-semibold text-sm mt-1">{stat.label}</p>
      <p className="text-foreground-700/50 text-xs mt-1 leading-snug max-w-[160px]">{stat.description}</p>
    </div>
  );
}

export default function StatsBar() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { t } = useLanguage();

  const stats: StatItem[] = t.stats.map((s, i) => ({
    value: statValues[i].value,
    suffix: statValues[i].suffix,
    label: s.label,
    description: s.description,
  }));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.3, rootMargin: "0px 0px -50px 0px" }
    );
    const el = sectionRef.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, []);

  return (
    <div ref={sectionRef} className="w-full bg-background-100 border-t-4 border-primary-500">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-foreground-400/10">
        {stats.map((stat, idx) => (
          <StatCard key={idx} stat={stat} isActive={isVisible} />
        ))}
      </div>
    </div>
  );
}