"use client";

import { useEffect, useRef, useState } from "react";

export function Arcs({ startOnView = false }: { startOnView?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [entered, setEntered] = useState(!startOnView);

  useEffect(() => {
    const specimen = ref.current?.parentElement;
    if (!startOnView || entered || !specimen) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < .2) return;
      setEntered(true);
      observer.disconnect();
    }, { threshold: .2 });
    observer.observe(specimen);
    return () => observer.disconnect();
  }, [startOnView, entered]);

  useEffect(() => {
    const element = ref.current;
    const hero = element?.parentElement;
    if (!element || !hero || !entered) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let current = 0;
    let target = 0;
    let previousTime = 0;

    const animate = (time: number) => {
      const elapsed = previousTime ? Math.min(time - previousTime, 64) : 16;
      previousTime = time;
      current += (target - current) * (1 - Math.exp(-elapsed / 100));
      if (Math.abs(target - current) < 0.0005) current = target;
      element.style.setProperty("--arc-progress", current.toFixed(5));
      if (current !== target) {
        frame = requestAnimationFrame(animate);
      } else {
        frame = 0;
        previousTime = 0;
      }
    };

    const update = () => {
      if (reducedMotion.matches) return;
      const rect = hero.getBoundingClientRect();
      target = Math.min(1, Math.max(0, window.scrollY / (rect.height + hero.offsetTop)));
      if (!frame) frame = requestAnimationFrame(animate);
    };

    const configure = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      previousTime = 0;
      current = 0;
      element.style.setProperty("--arc-progress", "0");
      update();
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    reducedMotion.addEventListener("change", configure);
    configure();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      reducedMotion.removeEventListener("change", configure);
    };
  }, [entered]);

  return <div ref={ref} className={`arcs animated-arcs${entered ? "" : " arcs-waiting"}`} aria-hidden="true"><i /><i /><i /><i /></div>;
}
