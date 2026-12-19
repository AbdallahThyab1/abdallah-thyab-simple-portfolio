import Navigation from './navigation';
import ProjectGallery from './project-gallery';

import HeroFilm from './hero-film';
import { Contact, Footer } from './contact';
import Engineering from './engineering';
import Archive from './archive';

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        <div id="top" />

        <section className="hero" id="home" aria-labelledby="hero-title">
          <HeroFilm />
          <div className="shell hero-content">
            <p className="kicker hero-kicker">
              <i className="signal"></i> SOFTWARE &amp; COMPUTER SYSTEMS ENGINEERING
            </p>
            <h1 id="hero-title">
              Abdallah
              <br />
              Thyab<span className="accent">.</span>
            </h1>
            <p className="hero-role">
              Software Engineer
              <br />
              <span>Computer Systems Engineering student.</span>
            </p>
            <p className="hero-description">
              I build mobile applications, backend services and AI-integrated software. My engineering
              studies shape how I approach problems, design systems and turn ideas into working
              applications.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                Explore projects <Arrow down />
              </a>
              <a className="button secondary" href="https://github.com/AbdallahThyab1">
                GitHub <Arrow />
              </a>
              <a className="simple-link" href="https://www.linkedin.com/in/abdallah-thyab-dev">
                LinkedIn <Arrow />
              </a>
            </div>
          </div>
        </section>
        <div className="shell">
          <section className="section" id="about">
            <div className="section-head">
              <div>
                <p className="kicker">
                  <span>01</span> / BACKGROUND
                </p>
                <h2>
                  Engineering profile<span className="accent">.</span>
                </h2>
              </div>
            </div>
            <div className="about-grid">
              <div className="about-copy">
                <p className="large-copy">
                  I’m a software developer based in Palestine. I like following a request from the screen
                  to the database and back.
                </p>
                <p>
                  I study Computer Systems Engineering at Arab American University and build practical
                  applications using web, mobile, backend and AI technologies. My current focus is
                  backend engineering, operating systems and applied AI.
                </p>
                <a className="text-link" href="https://www.linkedin.com/in/abdallah-thyab-dev">
                  More on LinkedIn <Arrow />
                </a>
              </div>
              <div className="education">
                <p className="kicker">EDUCATION</p>
                <div>
                  <span className="mono dim">2024 — PRESENT</span>
                  <h3>Arab American University</h3>
                  <p>Bachelor’s in Computer Systems Engineering</p>
                  <p>Faculty of Engineering · Jenin, Palestine</p>
                </div>
                <div>
                  <span className="mono dim">2023 — 2024</span>
                  <h3>Silat adh Dhahr Industrial Secondary School</h3>
                  <p>Industrial Stream — Computer Maintenance</p>
                  <p>GPA: 95.9 / 100</p>
                </div>
              </div>
            </div>
          </section>
          <Engineering />{' '}
          <section className="section" id="projects">
            <div className="section-head" id="work">
              <div>
                <p className="kicker">
                  <span>03</span> / PROJECTS
                </p>
                <h2>
                  Selected projects<span className="accent">.</span>
                </h2>
              </div>
              <p className="section-note">
                From finding a local service to designing a relational model for school records.
              </p>
            </div>
            <ProjectGallery />
            <Archive />
          </section>
          <section className="section" id="experience">
            <div className="section-head">
              <div>
                <p className="kicker">
                  <span>04</span> / EXPERIENCE
                </p>
                <h2>
                  Experience<span className="accent">.</span>
                </h2>
              </div>
              <p className="section-note">
                Technical communities, team coordination and hands-on training.
              </p>
            </div>
            <div className="experience-list">
              <article className="experience-item">
                <div className="time mono">Sep 2026 – Present</div>
                <div>
                  <h3>KRRKN Palestine Branch</h3>
                  <p className="role">Co-Founder &amp; Vice Leader</p>
                  <p className="experience-desc">
                    Helped launch the Palestine branch and coordinate its members and team activities.
                  </p>
                </div>
                <span className="timeline-dot" aria-hidden="true"></span>
              </article>
              <article className="experience-item">
                <div className="time mono">Aug 2026 – Present</div>
                <div>
                  <h3>IEEE SIGHT</h3>
                  <p className="role">Project Management &amp; Event Team Member</p>
                  <p className="experience-desc">
                    Contributed to event ideas, organization, task planning and timelines.
                  </p>
                </div>
                <span className="timeline-dot" aria-hidden="true"></span>
              </article>
              <article className="experience-item">
                <div className="time mono">Jul 2026 – Present</div>
                <div>
                  <h3>IP-HSC Team AAUP</h3>
                  <p className="role">Technical Team Member</p>
                  <p className="experience-desc">
                    Supported technical activities, competition questions and technical discussions.
                  </p>
                </div>
                <span className="timeline-dot" aria-hidden="true"></span>
              </article>
              <article className="experience-item">
                <div className="time mono">Jul 2026 – Present</div>
                <div>
                  <h3>Gaza Sky Geeks</h3>
                  <p className="role">Market Ready Developer Training</p>
                  <p className="experience-desc">
                    Studied OOP, system design, algorithms and web development; applied concepts in a
                    collaborative project.
                  </p>
                </div>
                <span className="timeline-dot" aria-hidden="true"></span>
              </article>
            </div>
          </section>
          <section className="section" id="notes">
            <div className="section-head">
              <div>
                <p className="kicker">
                  <span>05</span> / ENGINEERING NOTES
                </p>
                <h2>
                  The Systems Engineer<span className="accent">.</span>
                </h2>
              </div>
              <p className="section-note">
                My engineering notebook brings together technical documentation, project exercises and
                reflections on learning with AI.
              </p>
            </div>
            <div className="study-actions">
              <a
                className="button secondary"
                href="https://abdallahthyab1.github.io/the-systems-engineer/"
              >
                Read notes
              </a>
              <a className="text-link" href="https://github.com/AbdallahThyab1/the-systems-engineer">
                Notes on GitHub
              </a>
            </div>
          </section>
          <Contact />
        </div>
      </main>
      <Footer />{' '}
    </>
  );
}

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={down ? 'M8 2v12m-5-5 5 5 5-5' : 'M3 13 13 3M4 3h9v9'} />
    </svg>
  );
}
