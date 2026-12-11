import { useEffect, useRef, useState } from 'react';
import { Tilt3D } from './Tilt3D';

interface SkillBarProps {
  name: string;
  category: string;
  context: string;
  pct: number;
  delay: number;
}

export function SkillBar({ name, category, context, pct, delay }: SkillBarProps) {
  const [width, setWidth] = useState(0);
  const rowRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;

    let revealTimer: ReturnType<typeof setTimeout> | undefined;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          revealTimer = setTimeout(() => setWidth(pct), delay);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    obs.observe(el);
    return () => {
      obs.disconnect();
      if (revealTimer) clearTimeout(revealTimer);
    };
  }, [pct, delay]);

  useEffect(() => {
    if (!fillRef.current) return;
    fillRef.current.style.setProperty('--bar-width', `${width}%`);
    fillRef.current.style.setProperty('--bar-delay', `${delay}ms`);
  }, [width, delay]);

  return (
    <Tilt3D className="skill-card-3d" intensity={6}>
      <div ref={rowRef} className="portfolio-skill-row">
        <div className="portfolio-skill-head">
          <div>
            <span className="portfolio-skill-cat">{category}</span>
            <h3 className="portfolio-skill-name">{name}</h3>
          </div>
          <span className="portfolio-skill-pct tabular-nums">{width}%</span>
        </div>
        <p className="portfolio-skill-context">{context}</p>
        <div className="portfolio-skill-track">
          <div ref={fillRef} className="portfolio-skill-fill" />
        </div>
      </div>
    </Tilt3D>
  );
}
