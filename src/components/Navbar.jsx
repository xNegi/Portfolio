'use client';

import { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

/** Fixed glassmorphic top navigation bar with active-section highlighting. */
export default function Navbar() {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav>
      <div className="nav-logo">
        <img src="/lunchbreak.jpg" alt="Logo" />
      </div>
      <ul className="nav-links">
        {NAV_ITEMS.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={activeId === item.id ? 'active' : undefined}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      <a href="#contact" className="nav-resume">
        Resume ↓
      </a>
    </nav>
  );
}
