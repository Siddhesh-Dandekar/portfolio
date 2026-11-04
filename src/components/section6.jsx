import ScrollReveal from './ScrollReveal';

const projects = [
  {
    title: 'YouTube-Inspired Video Platform',
    url:   'https://youtube-clone-steel-kappa-82.vercel.app/',
    source: 'https://github.com/Siddhesh-Dandekar/Youtube-clone',
    date: 'January 2025',
    img:   'screenshots/youtube-clone-premium.jpg',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    description: 'Video uploads, playback, search, subscriptions and personalized recommendations with JWT authentication.',
  },
  {
    title: 'Weather Application',
    url:   'https://siddhesh-dandekar.github.io/Weather-Forecast-Application/',
    source: 'https://github.com/Siddhesh-Dandekar/Weather-Forecast-Application',
    date: 'September 2024',
    img:   'screenshots/weather-app-premium.jpg',
    stack: ['JavaScript', 'OpenWeatherMap API', 'HTML', 'CSS'],
    description: 'Current-location weather and city search with hourly updates and seven-day forecasts.',
  },
  {
    title: 'Online Library',
    url:   'https://onlinelibrarysystem-react.netlify.app/',
    img:   'screenshots/online-library-premium.jpg',
    stack: ['React', 'Node.js', 'MongoDB'],
  },
  {
    title: 'Shoppy Globe Ecommerce',
    url:   'https://shoppyglobe-ecommerce.netlify.app/',
    source: 'https://github.com/Siddhesh-Dandekar/shoppyglobe-ecommerce',
    date: 'November 2024',
    img:   'screenshots/shoppy-globe-premium.jpg',
    stack: ['React', 'Redux', 'Node.js', 'Express', 'MongoDB'],
    description: 'Responsive product browsing, cart management and checkout with React Router and Redux.',
  },
  {
    title: 'Real-time School Bus Tracking System',
    url: 'https://github.com/Siddhesh-Dandekar/Bus-Tracking-System',
    date: 'June 2024',
    imageLabel: 'GPS Tracking',
    stack: ['C++', 'PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'XIAO ESP32'],
    description: 'Designed a GPS-based system to help parents and administrators monitor school bus locations.',
  },
  {
    title: 'Student Food Ordering Service',
    url: 'https://github.com/Siddhesh-Dandekar/Tiffen-Service-for-College-Student',
    date: 'June 2023',
    imageLabel: 'Digital Wallet',
    stack: ['PHP', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
    description: 'Campus food ordering with scheduled delivery and a digital wallet for cashless payments and fund management.',
  },
  {
    title: 'Rock Paper Scissors',
    url:   'https://siddhesh-dandekar.github.io/Rock-Paper-Scissors/',
    img:   'screenshots/rock-paper-scissors-premium.jpg',
    stack: ['JavaScript', 'HTML', 'CSS'],
  },
];

function Section6() {
  return (
    <section id="work" className="sm-section">

      <div className="sm-section-header">
        <p className="sm-eyebrow">Portfolio</p>
        <h2 className="font-display" style={{ fontSize: '36px', fontWeight: 300, color: 'var(--color-text)', margin: 0 }}>
          Projects
        </h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 460px), 1fr))', gap: '24px' }}>
        {projects.map(({ title, url, source, date, img, imageLabel, stack, description }, i) => (
          <ScrollReveal key={title} delay={i * 0.08}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="sm-project-screenshot"
            >
              {/* Number badge */}
              <span className="sm-project-screenshot-number">
                {String(i + 1).padStart(2, '0')}
              </span>

              {/* Screenshot */}
              <div className="sm-project-screenshot-img-wrap">
                {img ? <img
                  src={`${import.meta.env.BASE_URL}${img}`}
                  alt={title}
                  loading="lazy"
                  onError={(e) => {
                    // Fallback: show a placeholder if screenshot doesn't exist yet
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `
                      <div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-family:'Inter Tight',sans-serif;font-size:13px;color:#666666;flex-direction:column;gap:8px">
                        <span style="font-family:'Cormorant Garamond',serif;font-size:48px;font-weight:300;color:#d4ccc3">${String(i + 1).padStart(2, '0')}</span>
                        <span>Screenshot coming soon</span>
                      </div>
                    `;
                  }}
                /> : (
                  <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '12px' }}>
                    <span className="font-display" style={{ fontSize: '38px', fontWeight: 300, color: 'var(--color-accent)' }}>{imageLabel}</span>
                    <span className="sm-skill-label">Project source on GitHub</span>
                  </div>
                )}
              </div>

              {/* Card body */}
              <div className="sm-project-screenshot-body">
                <div>
                  <h3 className="sm-project-title">{title}</h3>
                  {date && <p style={{ fontSize: '11px', color: 'var(--color-subtle)', margin: '4px 0 8px' }}>{date}</p>}
                  {description && <p style={{ fontSize: '13px', color: 'var(--color-muted)', lineHeight: 1.6, margin: '8px 0' }}>{description}</p>}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
                    {stack.map(t => (
                      <span key={t} className="sm-pill" style={{ fontSize: '11px', padding: '2px 8px' }}>{t}</span>
                    ))}
                  </div>
                </div>
                <span className="sm-project-screenshot-visit">{img ? 'Visit' : 'Source'} ↗</span>
              </div>
            </a>
            {source && (
              <a href={source} target="_blank" rel="noopener noreferrer" className="sm-project-link" style={{ display: 'inline-block', marginTop: '10px' }}>
                View source on GitHub ↗
              </a>
            )}
          </ScrollReveal>
        ))}
      </div>

    </section>
  );
}

export default Section6;
