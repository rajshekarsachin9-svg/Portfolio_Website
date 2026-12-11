import { useRef, useState, type PointerEvent } from 'react';
import { computeTiltAngles, type ColorWorld } from '../utils/themeEngine';

interface HeroOrb3DProps {
  activeWorld: ColorWorld;
  projectCount: number;
  onPulseVibe: () => void;
}

export function HeroOrb3D({ activeWorld, projectCount, onPulseVibe }: HeroOrb3DProps) {
  const stageRef = useRef<HTMLButtonElement>(null);
  const [boosted, setBoosted] = useState(false);

  const handleMove = (e: PointerEvent<HTMLButtonElement>) => {
    const el = stageRef.current;
    if (!el || e.pointerType === 'touch') return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const { rx, ry, mx, my } = computeTiltAngles(px, py, 20);
    el.style.setProperty('--orb-rx', `${rx}deg`);
    el.style.setProperty('--orb-ry', `${ry}deg`);
    el.style.setProperty('--mx', `${mx}%`);
    el.style.setProperty('--my', `${my}%`);
  };

  const handleLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--orb-rx', '0deg');
    el.style.setProperty('--orb-ry', '0deg');
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '50%');
  };

  const handleClick = () => {
    setBoosted(true);
    onPulseVibe();
    setTimeout(() => setBoosted(false), 750);
  };

  return (
    <button
      ref={stageRef}
      type="button"
      className={`hero-orb-stage ${boosted ? 'is-boosted' : ''}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={handleClick}
      aria-label={`Interactive 3D spatial sculpture showing ${activeWorld.name} palette. Click to cycle vibrant theme.`}
    >
      <div className="hero-orb-backdrop" aria-hidden="true" />
      <div className="hero-orb-grid" aria-hidden="true" />
      <div className="hero-orb-assembly" aria-hidden="true">
        <div className="hero-orb-ring hero-orb-ring-1">
          <span className="hero-orb-node" />
        </div>
        <div className="hero-orb-ring hero-orb-ring-2">
          <span className="hero-orb-node hero-orb-node-alt" />
        </div>
        <div className="hero-orb-ring hero-orb-ring-3" />

        <div className="hero-cube">
          <div className="hero-cube-inner">
            <span className="hero-inner-face hero-inner-f" />
            <span className="hero-inner-face hero-inner-b" />
            <span className="hero-inner-face hero-inner-r" />
            <span className="hero-inner-face hero-inner-l" />
          </div>
          <span className="hero-cube-face hero-cube-front">AI</span>
          <span className="hero-cube-face hero-cube-back">3D</span>
          <span className="hero-cube-face hero-cube-right">ML</span>
          <span className="hero-cube-face hero-cube-left">C</span>
          <span className="hero-cube-face hero-cube-top">GDG</span>
          <span className="hero-cube-face hero-cube-bottom">TS</span>
        </div>

        <div className="hero-orb-satellite hero-orb-sat-a">
          <span>{projectCount} Builds</span>
        </div>
        <div className="hero-orb-satellite hero-orb-sat-b">
          <span>GDG PR · REVA</span>
        </div>
      </div>

      <span className="hero-orb-caption">
        {activeWorld.name} · Click 3D core to shift color world
      </span>
    </button>
  );
}
