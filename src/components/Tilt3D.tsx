import { useRef, type ElementType, type HTMLAttributes, type PointerEvent, type ReactNode } from 'react';
import { computeTiltAngles } from '../utils/themeEngine';

interface Tilt3DProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  className?: string;
  intensity?: number;
  children: ReactNode;
}

export function Tilt3D({
  as: Tag = 'div',
  className = '',
  intensity = 8,
  children,
  onPointerMove,
  onPointerLeave,
  ...rest
}: Tilt3DProps) {
  const ref = useRef<HTMLElement>(null);

  const handleMove = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (el && e.pointerType !== 'touch') {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const { rx, ry, mx, my } = computeTiltAngles(px, py, intensity);
        el.style.setProperty('--rx', `${rx}deg`);
        el.style.setProperty('--ry', `${ry}deg`);
        el.style.setProperty('--mx', `${mx}%`);
        el.style.setProperty('--my', `${my}%`);
      }
    }
    onPointerMove?.(e);
  };

  const handleLeave = (e: PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (el) {
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
      el.style.setProperty('--mx', '50%');
      el.style.setProperty('--my', '50%');
    }
    onPointerLeave?.(e);
  };

  return (
    <Tag
      ref={ref}
      className={`tilt-3d ${className}`.trim()}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      {...rest}
    >
      {children}
    </Tag>
  );
}
