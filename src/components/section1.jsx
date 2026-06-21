import { useState, useEffect, useRef } from 'react';
import DevQuotes from './DevQuotes';

/* ── Typewriter hook ──────────────────────────────────────────────────── */
function useTypewriter(text, speed = 100, delay = 600) {
  const [displayed, setDisplayed] = useState('');
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let i = 0;
    const startTimeout = setTimeout(() => {
      const interval = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          // Blink cursor a few times then hide
          setTimeout(() => setShowCursor(false), 2000);
        }
      }, speed);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(startTimeout);
  }, [text, speed, delay]);

  return { displayed, showCursor };
}

/* ── Counter hook (triggers on scroll into view) ──────────────────────── */
function useCountUp(target, duration = 1200) {
  const [count, setCount] = useState(0);
  const [hasRun, setHasRun] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun) {
          setHasRun(true);
          const start = performance.now();
          const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            // ease-out curve
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration, hasRun]);

  return { count, ref };
}

/* ── Dynamic greeting ────────────────────────────────────────────────── */
function getGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'Good morning';
  if (hour >= 12 && hour < 17) return 'Good afternoon';
  if (hour >= 17 && hour < 21) return 'Good evening';
  return "It's late, you're up late";
}

/* ── Component ────────────────────────────────────────────────────────── */
function Section1() {
  const { displayed, showCursor } = useTypewriter('Siddhesh.', 110, 800);
  const greeting = getGreeting();

  const stat1 = useCountUp(12, 1000);
  const stat2 = useCountUp(3, 800);

  const stats = [
    { num: stat1.count + '+', label: 'Projects Shipped', ref: stat1.ref },
    { num: stat2.count,       label: 'Years Experience', ref: stat2.ref },
    { num: '∞',               label: 'Dedication',       ref: null      },
  ];

  return (
    <section id="about" style={{ borderBottom: '1px solid var(--color-border)' }}>

      {/* ── Two-column hero grid ── */}
      <div className="sm-hero-grid">

        {/* Left — text */}
        <div className="sm-hero-left fade-up-1">
          <p className="sm-eyebrow">Full Stack Developer</p>

          <h1
            className="font-display"
            style={{ fontSize: '52px', fontWeight: 300, lineHeight: 1.15, color: 'var(--color-text)', margin: 0 }}
          >
            {greeting}, I&apos;m{' '}
            <em className="sm-name-gradient" style={{ fontStyle: 'italic' }}>
              {displayed}
              {showCursor && (
                <span className="typewriter-cursor" style={{ color: 'var(--color-accent)' }}>|</span>
              )}
            </em>
          </h1>

          <p style={{ fontSize: '14px', fontWeight: 300, color: 'var(--color-muted)', lineHeight: 1.85, margin: 0, maxWidth: '400px' }}>
            Full-stack developer building production React and Node apps. I ship real features
            like auth, payments, streaming, and search, with a focus on what happens after deploy:
            monitoring, performance, and reliability.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
            <a
              href="https://wa.me/918879388571"
              target="_blank"
              rel="noopener noreferrer"
              className="sm-btn-filled"
            >
              Let&apos;s Connect
            </a>
            <a
              href="https://drive.google.com/file/d/1-FI7S0JL05gazTyoDf2DoL9Nc5glim7C/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="sm-btn-ghost"
            >
              View Resume →
            </a>
          </div>
        </div>

        {/* Right — profile photo */}
        <div className="sm-hero-right fade-up-2">
          <img
            src="image.png"
            alt="Siddhesh"
            style={{ maxWidth: '260px', width: '100%', display: 'block' }}
          />
        </div>
      </div>

      {/* ── Stats bar ── */}
      <div className="sm-stats-bar fade-up-3">
        <div className="sm-stats-row">
          {stats.map(({ num, label, ref }) => (
            <div key={label} ref={ref} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span className="font-display" style={{ fontSize: '28px', fontWeight: 300, color: 'var(--color-text)', lineHeight: 1 }}>
                {num}
              </span>
              <span style={{ fontSize: '10px', fontWeight: 400, textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--color-subtle)' }}>
                {label}
              </span>
            </div>
          ))}
        </div>
        <DevQuotes />
      </div>

    </section>
  );
}

export default Section1;
