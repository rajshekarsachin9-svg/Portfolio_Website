import { useEffect, useState } from 'react';

interface TypewriterProps {
  texts: string[];
}

export function Typewriter({ texts }: TypewriterProps) {
  const [display, setDisplay] = useState('');
  const [ti, setTi] = useState(0);
  const [ci, setCi] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const cur = texts[ti] ?? '';
    const delay = deleting ? 40 : 80;
    let pauseTimer: ReturnType<typeof setTimeout> | undefined;

    const timer = setTimeout(() => {
      if (!deleting) {
        setDisplay(cur.slice(0, ci + 1));
        if (ci + 1 >= cur.length) {
          pauseTimer = setTimeout(() => setDeleting(true), 1800);
        } else {
          setCi(ci + 1);
        }
      } else {
        setDisplay(cur.slice(0, Math.max(0, ci - 1)));
        if (ci - 1 <= 0) {
          setDeleting(false);
          setTi((ti + 1) % texts.length);
          setCi(0);
        } else {
          setCi(ci - 1);
        }
      }
    }, delay);

    return () => {
      clearTimeout(timer);
      if (pauseTimer) clearTimeout(pauseTimer);
    };
  }, [ci, deleting, texts, ti]);

  return (
    <span className="portfolio-typewriter">
      {display}
      <span className="portfolio-cursor" aria-hidden="true">
        |
      </span>
    </span>
  );
}
