const education = [
  {
    year: '2024',
    title: 'G.M. Vedak Institute of Technology',
    sub:   'Bachelor of Engineering in Computer Engineering — 7.18 CGPI',
  },
  {
    year: '2020',
    title: 'Dr. D. Y. Patil Polytechnic',
    sub:   'Diploma in Electronics Engineering — 81.53%',
  },
  {
    year: '2017',
    title: "St. Xavier's High School",
    sub:   'SSC — 70%',
  },
];

function Section4() {
  return (
    <section className="sm-section fade-up-4">

      <div className="sm-section-header">
        <p className="sm-eyebrow">Background</p>
        <h2 className="font-display" style={{ fontSize: '36px', fontWeight: 300, color: 'var(--color-text)', margin: 0 }}>
          Education
        </h2>
      </div>

      <div className="sm-timeline">
        {education.map(({ year, title, sub }) => (
          <div key={year} className="sm-timeline-item">
            <span className="sm-timeline-year">{year}</span>
            <div>
              <p className="sm-timeline-title">{title}</p>
              <p className="sm-timeline-sub">{sub}</p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Section4;
