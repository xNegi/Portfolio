'use client';

import { useEffect, useState } from 'react';
import GitHubIcon from './GitHubIcon';

const PHRASES = [
  'Full-Stack Developer',
  'Frontend Engineer',
  'Web Creator',
  'JavaScript Enthusiast',
  'UI/UX Explorer',
];

const STATS = [
  { num: '6+', label: 'Projects Built' },
  { num: '2+', label: 'Years Learning' },
  { num: '∞', label: 'Curiosity' },
];

/** Hero introduction section with animated typing roles, CTAs, and stats. */
export default function HeroSection() {
  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeoutId;

    const tick = () => {
      const current = PHRASES[phraseIndex];

      if (!deleting) {
        charIndex += 1;
        setTypedText(current.slice(0, charIndex));
        if (charIndex === current.length) {
          deleting = true;
          timeoutId = setTimeout(tick, 2200);
          return;
        }
      } else {
        charIndex -= 1;
        setTypedText(current.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % PHRASES.length;
        }
      }

      timeoutId = setTimeout(tick, deleting ? 45 : 85);
    };

    tick();
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <div className="wrap" style={{ position: 'relative' }}>
      <section id="hero">
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          Open to opportunities
        </div>
        <h1 className="hero-name">
          Hi, I&apos;m
          <br />
          <span className="grad">Aryan Negi</span>
        </h1>
        <p className="hero-role">
          <span id="typed-cursor">{typedText}</span>
        </p>
        <p className="hero-desc">
          Full-stack developer passionate about building modern, user-focused web applications and turning ideas into practical solutions.
        </p>
        <div className="hero-btns">
          <a href="#projects" className="btn btn-primary">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden="true"
            >
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
            View My Work
          </a>
          <a
            href="https://github.com/xNegi"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            <GitHubIcon size={15} />
            GitHub
          </a>
        </div>
        <div className="hero-stats">
          {STATS.map((stat) => (
            <div key={stat.label}>
              <div className="stat-num">{stat.num}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
        <div className="scroll-cue">
          scroll
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </section>
    </div>
  );
}
