import GitHubIcon from "./GitHubIcon";

/** Contact section with social links, location, and message/resume actions. */
export default function ContactSection() {
  return (
    <div className="wrap">
      <section id="contact">
        <div className="sec-label fade">Let&apos;s connect</div>
        <h2 className="sec-title fade">
          Get in <span>Touch</span>
        </h2>
        <div className="glass fade" style={{ maxWidth: "680px" }}>
          <p
            style={{
              color: "var(--muted)",
              lineHeight: 1.85,
              marginBottom: "1.8rem",
              fontSize: ".95rem",
            }}
          >
            Have a project in mind or want to collaborate? I&apos;m always open
            to new opportunities and interesting conversations. Let&apos;s build
            something great together!
          </p>
          <div className="contact-wrap">
            <div className="contact-item">
              <div className="c-icon">
                <GitHubIcon size={20} fill="#a89cf9" />
              </div>
              <div>
                <div className="c-label">GitHub</div>
                <a
                  href="https://github.com/xNegi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="c-val"
                >
                  github.com/xNegi
                </a>
              </div>
            </div>

            <div className="contact-item">
              <div className="c-icon">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#a89cf9"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div>
                <div className="c-label">Email</div>
                <a href="mailto:aryannegi526@gmail.com" className="c-val">
                  aryannegi526@gmail.com ✏️
                </a>
              </div>
            </div>

            <div className="contact-item">
              <div className="c-icon">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="#a89cf9"
                  aria-hidden="true"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </div>
              <div>
                <div className="c-label">LinkedIn</div>
                <a
                  href="https://www.linkedin.com/in/aryan-negi-69934328b/"
                  className="c-val"
                >
                  Aryan Negi ✏️
                </a>
              </div>
            </div>

            <div className="contact-item">
              <div className="c-icon">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#a89cf9"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <div className="c-label">Location</div>
                <span className="c-val">Delhi, India</span>
              </div>
            </div>
          </div>

          <div className="contact-cta">
            <a href="mailto:aryannegi526@gmail.com" className="btn btn-primary">
              Send a Message
            </a>
            <a
              href="/AryanNegi_Resume (V1).pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn  btn-ghost"
            >
              View Resume
            </a>
            {/* <a
              href="/AryanNegi_Resume (V1).pdf"
              className="btn btn-ghost"
              download
            >
              Download Resume
            </a> */}
          </div>
        </div>
      </section>
    </div>
  );
}
