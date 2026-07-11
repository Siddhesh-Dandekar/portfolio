import ScrollReveal from './ScrollReveal';

const projects = [
  {
    title: 'Youtube Clone',
    url:   'https://youtube-clone-steel-kappa-82.vercel.app/',
    img:   'screenshots/youtube-clone-premium.jpg',
    stack: ['React', 'Tailwind CSS', 'YouTube API'],
  },
  {
    title: 'Weather Application',
    url:   'https://siddhesh-dandekar.github.io/Weather-Forecast-Application/',
    img:   'screenshots/weather-app-premium.jpg',
    stack: ['JavaScript', 'OpenWeather API', 'CSS'],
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
    img:   'screenshots/shoppy-globe-premium.jpg',
    stack: ['React', 'Redux', 'Node.js'],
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
        {projects.map(({ title, url, img, stack }, i) => (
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
                <img
                  src={img}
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
                />
              </div>

              {/* Card body */}
              <div className="sm-project-screenshot-body">
                <div>
                  <h3 className="sm-project-title">{title}</h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
                    {stack.map(t => (
                      <span key={t} className="sm-pill" style={{ fontSize: '11px', padding: '2px 8px' }}>{t}</span>
                    ))}
                  </div>
                </div>
                <span className="sm-project-screenshot-visit">Visit ↗</span>
              </div>
            </a>
          </ScrollReveal>
        ))}
      </div>

    </section>
  );
}

export default Section6;
