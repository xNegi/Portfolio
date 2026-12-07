const WORK_EXPERIENCE = [
  {
    date: '2024 — Present',
    role: 'Frontend Developer / Full Stack Devloper',
    place: 'Personal Projects & Open Source',
    description:
      'Designing and developing web applications using React, Next.js, Node.js, and MongoDB. Building projects like Penny Pilot and CryptoPulse while improving my skills in frontend development, backend integration, and API development.',
  },
  {
    // placeholderBadge: 'Add your experience',
    role: 'Open to Opportunities',
    // isPlaceholderRole: true,
    place: 'Currently Seeking · 2026',
    description:
      'Currently seeking entry-level opportunities and internships in frontend or full-stack development where I can apply my skills, gain practical experience, and grow as a developer.'
  }
];

const EDUCATION = [
  {
    // placeholderBadge: 'Add your education',
    role: 'Bachelor of Computer Applications (BCA)',
    // isPlaceholderRole: true,
    place: 'IITM Janakpuri / MDU · 2023-2026',
    description:
      'Built a strong foundation in computer applications, programming, database management, and software development. Applied my knowledge through hands-on projects using modern web technologies.',
  },
  {
    role: '10th & 12th standard',
    place: 'Delhi Public School , Dwarka · 2021 & 2023',
    description:
      'Completed secondary and senior secondary education with a focus on building a strong academic foundation.',
  },
  {
    date: 'Ongoing',
    role: 'Self-Taught Developer',
    place: 'The Internet · YouTube · Docs',
    description:
      'Currently strengthening my full-stack development skills, exploring TypeScript, building real-world projects, and looking for opportunities to grow as a developer',
  },
];

function TimelineColumn({ heading, items }) {
  return (
    <div>
      <div className="col-label fade">{heading}</div>
      <div className="timeline">
        {items.map((item) => (
          <div key={item.role} className="tl-item">
            <div className="tl-dot" />
            {item.date && <div className="tl-date">{item.date}</div>}
            {item.placeholderBadge && (
              <span className="placeholder-badge">{item.placeholderBadge}</span>
            )}
            <div
              className="tl-role"
              style={item.isPlaceholderRole ? { color: 'var(--muted)' } : undefined}
            >
              {item.role}
            </div>
            <div className="tl-place">{item.place}</div>
            <div className="tl-desc">{item.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Experience & Education two-column timeline section. */
export default function ExperienceEducationSection() {
  return (
    <div className="wrap">
      <section id="experience">
        <div className="sec-label fade">Journey</div>
        <h2 className="sec-title fade">
          Experience &amp; <span>Education</span>
        </h2>
        <div className="two-col">
          <TimelineColumn heading="Work Experience" items={WORK_EXPERIENCE} />
          <TimelineColumn heading="Education" items={EDUCATION} />
        </div>
      </section>
    </div>
  );
}
