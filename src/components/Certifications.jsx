const icons = {
  react: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="2" />
      <ellipse cx="12" cy="12" rx="10" ry="4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
    </svg>
  ),
  node: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2l9 5.25v9.5L12 22l-9-5.25v-9.5L12 2z" />
      <path d="M12 8v8M8 10c0 2 1.5 3 4 3s4-1 4-3" />
    </svg>
  ),
  dsa: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="4" r="2" />
      <circle cx="5" cy="14" r="2" />
      <circle cx="19" cy="14" r="2" />
      <circle cx="9" cy="20" r="1.5" />
      <circle cx="15" cy="20" r="1.5" />
      <path d="M12 6l-6 6M12 6l6 6M5 16l3 3M19 16l-3 3" />
    </svg>
  ),
  js: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 8v6a2 2 0 01-4 0M14 8h4a1 1 0 011 1v1a1 1 0 01-1 1h-3a1 1 0 00-1 1v1a1 1 0 001 1h4" />
    </svg>
  ),
  git: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="2" />
      <circle cx="6" cy="18" r="2" />
      <circle cx="18" cy="12" r="2" />
      <path d="M6 8v8M6 12h8a4 4 0 004-4" />
    </svg>
  ),
  html: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="8 6 2 12 8 18" />
      <polyline points="16 6 22 12 16 18" />
      <line x1="13" y1="4" x2="11" y2="20" />
    </svg>
  ),
  sdlc: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12a9 9 0 11-3-6.7L21 8" />
      <polyline points="21 3 21 8 16 8" />
    </svg>
  ),
  python: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2c-3 0-5 1-5 3v3h5M12 2c3 0 5 1 5 3v6a3 3 0 01-3 3h-4a3 3 0 00-3 3v3c0 2 2 3 5 3" />
      <circle cx="9" cy="5" r="0.5" fill="currentColor" />
      <circle cx="15" cy="19" r="0.5" fill="currentColor" />
    </svg>
  ),
  video: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="20" height="14" rx="3" />
      <polygon points="10 9 15 12 10 15" fill="currentColor" stroke="none" />
    </svg>
  ),
};

const issuerLogos = {
  'Internshala Trainings': (
    <span className="sm-issuer-logo" style={{ background: '#00a5ec' }}>i</span>
  ),
  'Udemy': (
    <span className="sm-issuer-logo" style={{ background: '#a435f0' }}>U</span>
  ),
};

const certifications = [
  {
    title: 'Build Your Own Capstone Project',
    issuer: 'Internshala Trainings',
    date: 'Feb 2025',
    credentialId: 'emvb1mz8mvy',
    skills: ['YouTube'],
    icon: 'video',
  },
  {
    title: 'Mastering Node.js, Express.js and MongoDB',
    issuer: 'Internshala Trainings',
    date: 'Jan 2025',
    credentialId: 'gcasbkvj4ay',
    skills: ['Node.js', 'Express.js', 'MongoDB'],
    icon: 'node',
  },
  {
    title: 'Building Modern Web Applications Using React',
    issuer: 'Internshala Trainings',
    date: 'Dec 2024',
    credentialId: '4w420yrredi',
    skills: ['React.js'],
    icon: 'react',
  },
  {
    title: 'Data Structures and Algorithms in JavaScript — II',
    issuer: 'Internshala Trainings',
    date: 'Nov 2024',
    credentialId: '8k6zhh2e7j9',
    skills: ['Recursion', 'Linked List', 'Trees'],
    icon: 'dsa',
  },
  {
    title: 'Data Structures and Algorithms in JavaScript',
    issuer: 'Internshala Trainings',
    date: 'Oct 2024',
    skills: ['Data Structures', 'Array', 'Algorithms'],
    icon: 'dsa',
  },
  {
    title: 'Developing Interactive Websites with JavaScript',
    issuer: 'Internshala Trainings',
    date: 'Sep 2024',
    skills: ['JavaScript', 'Node.js'],
    icon: 'js',
  },
  {
    title: 'Git and GitHub — Mastering Version Control',
    issuer: 'Internshala Trainings',
    date: 'Jul 2024',
    skills: ['Git', 'GitHub', 'Version Control'],
    icon: 'git',
  },
  {
    title: 'Designing Web Pages Using HTML and CSS',
    issuer: 'Internshala Trainings',
    date: 'Jul 2024',
    skills: ['HTML5', 'CSS', 'Responsive Design'],
    icon: 'html',
  },
  {
    title: 'The Software Development Process',
    issuer: 'Udemy',
    date: 'Oct 2022',
    skills: ['SDLC', 'Agile'],
    icon: 'sdlc',
  },
  {
    title: 'Python Developer Bootcamp',
    issuer: 'Udemy',
    date: 'Jul 2022',
    skills: ['Python'],
    icon: 'python',
  },
];

function Certifications() {
  return (
    <section id="certifications" className="sm-section">

      <div className="sm-section-header">
        <p className="sm-eyebrow">Credentials</p>
        <h2 className="font-display" style={{ fontSize: '36px', fontWeight: 300, color: 'var(--color-text)', margin: 0 }}>
          Licenses &amp; Certifications
        </h2>
      </div>

      <div className="sm-cert-grid">
        {certifications.map((cert) => (
          <div key={cert.title + cert.date} className="sm-cert-card">
            <span className="sm-cert-icon" aria-hidden="true">
              {icons[cert.icon]}
            </span>

            <div className="sm-cert-body">
              <h3 className="sm-cert-title">{cert.title}</h3>
              <p className="sm-cert-issuer">
                {issuerLogos[cert.issuer]}
                <span>{cert.issuer}</span>
                <span className="sm-cert-date">· {cert.date}</span>
              </p>

              <div className="sm-cert-skills">
                {cert.skills.map(skill => (
                  <span key={skill} className="sm-pill" style={{ fontSize: '11px', padding: '2px 8px' }}>
                    {skill}
                  </span>
                ))}
              </div>

              {cert.credentialId && (
                <p className="sm-cert-id">
                  ID: <span style={{ fontFamily: 'monospace', color: 'var(--color-muted)' }}>{cert.credentialId}</span>
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Certifications;
