import { useState, useEffect } from 'react';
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

  const stats = [
    { num: 'React', label: 'Frontend' },
    { num: 'Node.js', label: 'Backend' },
    { num: 'Monitoring', label: 'Operations' },
  ];

  return (
    <section id="about" style={{ borderBottom: '1px solid var(--color-border)' }}>

      {/* ── Two-column hero grid ── */}
      <div className="sm-hero-grid">

        {/* Left — text */}
        <div className="sm-hero-left fade-up-1">
          <p className="sm-eyebrow">Software Developer · Mumbai</p>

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
            Software Developer at Lumex Diamond Services Private Limited, building React,
            Next.js and Node.js applications for diamond and jewellery operations. My work
            spans storefronts, payments, inventory workflows, SEO and monitoring.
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
              href={`${import.meta.env.BASE_URL}siddhesh-dandekar-resume.pdf`}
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
            src={`${import.meta.env.BASE_URL}image.png`}
            alt="Siddhesh"
            style={{ maxWidth: '260px', width: '100%', display: 'block' }}
          />
        </div>
      </div>

      {/* ── Stats bar ── */}
      <div className="sm-stats-bar fade-up-3">
        <div className="sm-stats-row">
          {stats.map(({ num, label }) => (
            <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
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
