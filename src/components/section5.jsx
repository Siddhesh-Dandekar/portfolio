const experience = [
  {
    year: '2026',
    title: 'Software Developer',
    sub:   'Lumex Diamond Services · Full-time · Mumbai',
    points: [
      'Building and maintaining in-house software systems for diamond and jewelry operations.',
      'Working across the full stack with modern JavaScript tooling, from UI to backend services.',
      'Collaborating with cross-functional teams to ship features on a production timeline.',
    ],
  },
  {
    year: '2024',
    title: 'Full Stack Developer',
    sub:   'Renan · Internship',
    points: [
      'Implemented monitoring and logging for production using Grafana and Prometheus, ensuring high reliability and quick issue resolution.',
      'Deployed and configured Metabase for business intelligence analytics and OpenSign for document management.',
      'Redesigned and revamped the FridayAI web application with React.js, delivering a fully responsive, modern experience.',
      'Developed chart alert and notification functionalities to keep users informed of important metric changes automatically.',
      'Created and maintained 50+ SEO-friendly pages for the Renan website using Next.js.',
    ],
  },
  {
    year: '2023',
    title: 'Fundamentals of Machine Learning with Python',
    sub:   'YBI Foundation · Internship',
    points: [
      'Created and implemented machine learning models in cloud-based environments, covering algorithm selection and model fine-tuning.',
      'Adapted existing algorithms to suit specific business needs by modifying models to address unique challenges.',
      'Preprocessed and cleaned datasets to remove noise, handle missing values, and ensure data quality for accurate model training.',
    ],
  },
  {
    year: '2020',
    title: 'Frontend Developer',
    sub:   'Natural Eye Media · Trainee',
    points: [
      'Developed and customized WordPress websites using Bricksbuilder, ensuring responsive layouts and seamless widget integration.',
      'Designed and built webpages in Webflow with animations, transitions, and interactions while ensuring cross-browser compatibility.',
      'Utilized the GSAP animation library for smooth transitions, parallax effects, and scroll-triggered animations.',
    ],
  },
];

function Section5() {
  return (
    <section className="sm-section fade-up-5">

      <div className="sm-section-header">
        <p className="sm-eyebrow">Career</p>
        <h2 className="font-display" style={{ fontSize: '36px', fontWeight: 300, color: 'var(--color-text)', margin: 0 }}>
          Work Experience
        </h2>
      </div>

      <div className="sm-timeline">
        {experience.map(({ year, title, sub, points }) => (
          <div key={year + title} className="sm-timeline-item">
            <span className="sm-timeline-year">{year}</span>
            <div>
              <p className="sm-timeline-title">{title}</p>
              <p className="sm-timeline-sub">{sub}</p>
              <ul className="sm-timeline-body">
                {points.map((p, i) => <li key={i}>{p}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Section5;
