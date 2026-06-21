import { useEffect, useState } from 'react';

function CustomCursor() {
  const [pos, setPos] = useState({ x: -40, y: -40 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only show on devices with a pointer (not touch)
    const mql = window.matchMedia('(pointer: fine)');
    if (!mql.matches) return;

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [visible]);

  // Don't render on touch devices
  if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) {
    return null;
  }

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        background: 'var(--color-accent)',
        pointerEvents: 'none',
        zIndex: 9999,
        opacity: visible ? 0.7 : 0,
        transform: `translate(${pos.x - 4}px, ${pos.y - 4}px)`,
        transition: 'transform 0.15s ease-out, opacity 0.3s ease',
        mixBlendMode: 'multiply',
      }}
    />
  );
}

export default CustomCursor;
