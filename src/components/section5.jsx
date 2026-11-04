const experience = [
  {
    year: '2026',
    title: 'Software Developer',
    sub:   'Lumex Diamond Services Private Limited · 12 January 2026 – Present · Mumbai, India',
    points: [
      'Built jewellery storefront and admin workflows with Next.js, React, TypeScript, Node.js, Express and MongoDB, covering configurable products, pricing, inventory, orders and invoicing.',
      'Integrated Razorpay checkout, verified webhooks, idempotent payments and refunds; implemented inventory reservations and order fulfilment workflows.',
      'Automated supplier inventory ingestion through API/FTP, built responsive AWS S3 media processing, and delivered custom jewellery request, quotation and order-tracking workflows.',
      'Implemented storefront SEO, Google Merchant catalogue synchronization and consent-aware Meta conversion tracking; built monitoring with Docker, Prometheus, Grafana, Alloy and Alertmanager.',
    ],
  },
  {
    year: '2025',
    title: 'Full Stack Developer — Paid Intern',
    sub:   'Renan Partners · March 2025 – September 2025 · Bangalore, India',
    points: [
      'Implemented application monitoring using Grafana and Prometheus to track errors, throughput and system health.',
      'Deployed and configured Metabase for business intelligence analytics and OpenSign for document management.',
      'Redesigned and revamped the FridayAI web application with React.js, delivering a fully responsive, modern experience.',
      'Developed chart alert and notification functionalities to keep users informed of important metric changes automatically.',
      'Created and maintained 50+ SEO-friendly pages for the Renan website using Next.js.',
    ],
  },
  {
    year: '2024',
    title: 'Frontend Developer — Trainee',
    sub:   'Natural Eye Media · May 2024 – June 2024 · Remote, India',
    points: [
      'Developed and customized WordPress websites using Bricksbuilder, ensuring responsive layouts and seamless widget integration.',
      'Designed and built webpages in Webflow with animations, transitions, and interactions while ensuring cross-browser compatibility.',
      'Utilized the GSAP animation library for smooth transitions, parallax effects, and scroll-triggered animations.',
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
    year: '2019',
    title: 'PLC Programming Engineer — Intern',
    sub:   'SMEC Labs · May 2019 – November 2019 · Thane, India',
    points: [
      'Developed PLC control systems using ladder logic and structured text; supported PLC setup design and integration for industrial automation.',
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
