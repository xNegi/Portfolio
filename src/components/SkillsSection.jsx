const SKILL_CATEGORIES = [
  {
    label: 'Frontend',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'React.js',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Responsive Design',
    ],
  },
  {
    label: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB' , 'MySQL'],
  },
  {
    label: 'Tools & Others',
    skills: ['Git', 'GitHub', 'Vercel', 'Figma', 'Render'],
  },
];

/** Skills & Technologies section displaying categorized glassmorphic cards. */
export default function SkillsSection() {
  return (
    <div className="wrap">
      <section id="skills">
        <div className="sec-label fade">Expertise</div>
        <h2 className="sec-title fade">
          Skills &amp; <span>Technologies</span>
        </h2>
        <div className="skills-grid">
          {SKILL_CATEGORIES.map((category) => (
            <div key={category.label} className="glass fade">
              <div className="cat-label">{category.label}</div>
              <div className="tags">
                {category.skills.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
