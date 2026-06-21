import { useState, useEffect } from 'react';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const navLinks = [
    { label: 'Work',     href: '#work' },
    { label: 'About',    href: '#about' },
    { label: 'Certs',    href: '#certifications' },
    { label: 'Contact',  href: '#contact' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/siddhesh-dandekar/', external: true },
    { label: 'Resume',   href: 'https://drive.google.com/file/d/1-FI7S0JL05gazTyoDf2DoL9Nc5glim7C/view?usp=sharing', external: true },
  ];

  return (
    <header className="sm-sticky-header">
      <div className="sm-header-inner" style={{ padding: '20px 36px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <span className="font-display" style={{ fontSize: '20px', fontWeight: 300, letterSpacing: '2px', color: 'var(--color-text)' }}>
          GreedySpace
        </span>

        {/* Desktop nav */}
        <nav className="sm-desktop-nav">
          {navLinks.map(({ label, href, external }) => (
            <a
              key={label}
              href={href}
              className="sm-nav-link"
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Right */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <a
            href="https://wa.me/918879388571"
            target="_blank"
            rel="noopener noreferrer"
            className="sm-btn-ghost sm-desktop-only"
          >
            Let&apos;s Chat
          </a>

          {/* Animated hamburger button */}
          <button
            className="sm-hamburger"
            onClick={() => setMenuOpen(p => !p)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span className={`sm-hamburger-line ${menuOpen ? 'open' : ''}`} />
            <span className={`sm-hamburger-line ${menuOpen ? 'open' : ''}`} />
            <span className={`sm-hamburger-line ${menuOpen ? 'open' : ''}`} />
          </button>
        </div>
      </div>

      {/* Hairline divider */}
      <div style={{ borderBottom: '1px solid var(--color-border)' }} />

      {/* Mobile overlay backdrop */}
      <div
        className={`sm-mobile-backdrop ${menuOpen ? 'visible' : ''}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile dropdown */}
      <div className={`sm-mobile-menu ${menuOpen ? 'open' : ''}`}>
        {[...navLinks, { label: "Let's Chat", href: 'https://wa.me/918879388571', external: true }].map(({ label, href, external }, i) => (
          <a
            key={label}
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            onClick={() => setMenuOpen(false)}
            className="sm-mobile-menu-link"
            style={{ transitionDelay: menuOpen ? `${i * 0.04}s` : '0s' }}
          >
            {label}
          </a>
        ))}
      </div>
    </header>
  );
}

export default Header;
