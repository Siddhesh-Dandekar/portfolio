import { MongoDBIcon, PostgreSQLIcon, MySQLIcon, DockerIcon, AWSIcon, VercelIcon, RenderIcon, GitIcon, GrafanaIcon, PrometheusIcon, RestAPIIcon, NginxIcon, LinuxIcon } from './TechIcons';

const techGroups = [
  {
    label: 'Frontend',
    skills: [
      { name: 'JavaScript', icon: 'js.webp' },
      { name: 'TypeScript', icon: 'ts.webp' },
      { name: 'React',      icon: 'https://img.icons8.com/officel/40/react.png' },
      { name: 'Next.js',    icon: 'next.webp' },
      { name: 'Redux',      icon: 'redux.webp' },
      { name: 'Tailwind',   icon: 'tailwind.webp' },
    ],
  },
  {
    label: 'Backend',
    skills: [
      { name: 'Node.js',    icon: 'node.webp' },
      { name: 'Express.js', icon: 'express.webp' },
    ],
  },
  {
    label: 'Database',
    skills: [
      { name: 'MongoDB',    svgIcon: MongoDBIcon },
      { name: 'PostgreSQL', svgIcon: PostgreSQLIcon },
      { name: 'MySQL',      svgIcon: MySQLIcon },
    ],
  },
  {
    label: 'DevOps & Cloud',
    skills: [
      { name: 'Docker',  svgIcon: DockerIcon },
      { name: 'AWS',     svgIcon: AWSIcon },
      { name: 'Vercel',  svgIcon: VercelIcon },
      { name: 'Render',  svgIcon: RenderIcon },
    ],
  },
  {
    label: 'Tools & Monitoring',
    skills: [
      { name: 'Git',        svgIcon: GitIcon },
      { name: 'Grafana',    svgIcon: GrafanaIcon },
      { name: 'Prometheus', svgIcon: PrometheusIcon },
      { name: 'REST APIs',  svgIcon: RestAPIIcon },
      { name: 'Nginx',      svgIcon: NginxIcon },
      { name: 'Linux',      svgIcon: LinuxIcon },
    ],
  },
];

// Flatten all skills for the scrolling strip
const allSkills = techGroups.flatMap(g => g.skills);

function SkillIcon({ skill }) {
  if (skill.icon) {
    return <img src={skill.icon} alt={skill.name} width="16" height="16" style={{ display: 'block', flexShrink: 0 }} />;
  }
  if (skill.svgIcon) {
    const Icon = skill.svgIcon;
    return <Icon size={16} />;
  }
  return null;
}

function StripIcon({ skill, size = 22 }) {
  if (skill.icon) {
    return <img src={skill.icon} alt={skill.name} width={size} height={size} style={{ objectFit: 'contain', flexShrink: 0 }} />;
  }
  if (skill.svgIcon) {
    const Icon = skill.svgIcon;
    return <Icon size={size} />;
  }
  return null;
}

function Section2() {
  return (
    <section id="skills" className="sm-section">

      <div className="sm-section-header">
        <p className="sm-eyebrow">Skills</p>
        <h2 className="font-display" style={{ fontSize: '36px', fontWeight: 300, color: 'var(--color-text)', margin: 0 }}>
          Tech Stack
        </h2>
      </div>

      {/* ── Skill groups (static) ── */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {techGroups.map(({ label, skills }, i) => (
          <div
            key={label}
            className="sm-skill-group"
            style={{
              padding: '28px 0',
              borderBottom: i < techGroups.length - 1 ? '1px solid var(--color-border)' : 'none',
            }}
          >
            <span className="sm-skill-label" style={{ paddingTop: '6px' }}>{label}</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
              {skills.map((skill) => (
                <span key={skill.name} className="sm-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                  <SkillIcon skill={skill} />
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* ── Auto-scrolling logo strip ── */}
      <div className="sm-logo-strip-wrapper">
        <div className="sm-logo-strip">
          {/* Render the list twice so the loop is seamless */}
          {[...allSkills, ...allSkills].map((skill, i) => (
            <span key={`${skill.name}-${i}`} className="sm-logo-strip-item">
              <StripIcon skill={skill} />
              {skill.name}
            </span>
          ))}
        </div>
      </div>

    </section>
  );
}

export default Section2;
