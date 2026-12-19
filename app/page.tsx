import HeroFilm from './hero-film';
import DiscordCopy from './discord-copy';
import Repositories from './repositories';

export default function Home() {
  return (<>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="header" id="top"><div className="shell nav"><a className="brand" href="#top" aria-label="Abdallah Thyab home"><span className="brand-mark">AT<span>.</span></span><span className="brand-name">Abdallah Thyab</span></a><nav aria-label="Main navigation"><a href="#work">Work</a><a href="#skills">Skills</a><a href="#experience">Experience</a><a href="#about">About</a></nav><a className="nav-contact" href="mailto:1abdallahthyab@gmail.com">Contact <Arrow /></a></div></header>
    <main id="main">

      <section className="hero" aria-labelledby="hero-title">
        <HeroFilm />
        <div className="shell hero-content">
          <p className="kicker hero-kicker"><i className="signal"></i> SOFTWARE &amp; COMPUTER SYSTEMS ENGINEERING</p>
          <h1 id="hero-title">Abdallah<br />Thyab<span className="accent">.</span></h1>
          <p className="hero-role">Software Engineer<br /><span>Computer Systems Engineering student.</span></p>
          <p className="hero-description">I build mobile applications, backend services and AI-integrated software. My engineering studies shape how I approach problems, design systems and turn ideas into working applications.</p>
          <div className="hero-actions">
            <a className="button primary" href="#work">Explore my work <Arrow down /></a>
            <a className="button secondary" href="https://github.com/AbdallahThyab1">GitHub <Arrow /></a>
            <a className="simple-link" href="https://www.linkedin.com/in/abdallah-thyab-dev">LinkedIn <Arrow /></a>
          </div>
        </div>
      </section>
      <div className="shell">
      <div className="identity"><div className="identity-person"><div className="avatar" aria-hidden="true"><span>AT</span><div className="avatar-photo"></div></div><div><strong>Based in Palestine</strong><span>Arab American University · Since 2024</span></div></div><div className="identity-tags"><span><i></i> Mobile applications</span><span><i></i> Backend development</span><span><i></i> AI integration</span></div></div>

      <section className="section" id="work"><div className="section-head"><div><p className="kicker"><span>01</span> / PROJECTS</p><h2>Selected work<span className="accent">.</span></h2></div><p className="section-note">Applications, systems and experiments from my engineering journey.</p></div><div className="featured-grid">
        <article className="featured"><div className="project-visual mihnati"><div className="visual-header mono"><span>01 / MOBILE APPLICATION</span><span>CONCEPT DIAGRAM</span></div><div className="diagram mobile-diagram"><div className="diagram-node side-node"><span>AI</span><small>Gemini</small></div><div className="diagram-line"></div><div className="phone"><div className="phone-top"></div><div className="phone-screen"><span className="phone-name">mihnati<span>.</span></span><div className="search-visual">⌕ <span>Find local services</span></div><div className="map-visual"><div className="road r1"></div><div className="road r2"></div><div className="road r3"></div><i className="pin p1"></i><i className="pin p2"></i><i className="pin p3"></i></div><div className="phone-bars"><i></i><i></i></div></div></div><div className="diagram-line"></div><div className="diagram-node side-node"><span>DB</span><small>Supabase</small></div></div></div><div className="featured-content"><div className="project-meta"><span>LOCAL SERVICES</span><span className="state"><i></i> In development</span></div><h3>Mihnati</h3><p>Mobile discovery for local services in Palestine, combining natural-language AI search, service categories and an interactive provider map.</p><div className="tags"><span>React Native</span><span>Expo</span><span>TypeScript</span><span>Supabase</span><span>Gemini</span></div></div></article>

        <article className="featured"><div className="project-visual nextstep"><div className="visual-header mono"><span>02 / AI-POWERED PLATFORM</span><span>CONCEPT DIAGRAM</span></div><div className="roadmap-diagram"><div className="flow-node"><span className="flow-number">01</span><div><strong>Assessment</strong><small>Skills &amp; goals</small></div></div><div className="flow-line"></div><div className="flow-node central"><span className="flow-number">✳</span><div><strong>Gemini AI</strong><small>Personalized analysis</small></div></div><div className="flow-line"></div><div className="flow-node"><span className="flow-number">03</span><div><strong>Your roadmap</strong><small>Learn · practice · track</small></div></div></div></div><div className="featured-content"><div className="project-meta"><span>EDUCATION / AI</span><span className="state">Project</span></div><h3>NextStep</h3><p>A learning platform that assesses programming skills and generates personalized learning roadmaps, with progress tracking across different development tracks.</p><div className="tags"><span>JavaScript</span><span>Node.js</span><span>Express.js</span><span>Gemini</span></div></div></article>

      </div><div className="project-grid"><article className="project-card"><div className="project-meta"><span>03 / MOBILE DEVELOPMENT</span><span className="project-icon mobile" aria-hidden="true">▣</span></div><h3>NewsApp</h3><p>A React Native learning project with reusable components, local state, horizontally paged news cards and a structured codebase.</p><div className="tags"><span>React Native</span><span>Expo</span><span>JavaScript</span></div><div className="card-bottom"><span className="small-state">In development</span><div><a className="text-link" href="https://github.com/AbdallahThyab1/NewsApp">Source <span aria-hidden="true">↗</span></a></div></div></article>
          <article className="project-card"><div className="project-meta"><span>04 / DATABASE DESIGN</span><span className="project-icon database" aria-hidden="true">▤</span></div><h3>School Database</h3><p>Relational modeling for students, teachers, classes and exams, with SQL joins and analytical queries.</p><div className="tags"><span>MySQL</span><span>SQL</span><span>Relational design</span></div><div className="card-bottom"><span className="small-state">Project</span><div><a className="text-link" href="https://github.com/AbdallahThyab1/school-management-database">Source <span aria-hidden="true">↗</span></a></div></div></article>
          <article className="project-card"><div className="project-meta"><span>05 / EDUCATION</span><span className="project-icon education" aria-hidden="true">⌘</span></div><h3>Tawjihi Platform</h3><p>Arabic learning resources for Palestinian industrial secondary-school students, organized by subject and specialization.</p><div className="tags"><span>JavaScript</span><span>HTML</span><span>CSS</span><span>RTL</span></div><div className="card-bottom"><span className="small-state">Project</span><div><a className="text-link" href="https://github.com/AbdallahThyab1/tawjihi-platform">Source <span aria-hidden="true">↗</span></a><a className="text-link" href="https://abdallahthyab1.github.io/tawjihi-platform/">Demo <span aria-hidden="true">↗</span></a></div></div></article>
          <article className="project-card"><div className="project-meta"><span>06 / BUSINESS SOFTWARE</span><span className="project-icon store" aria-hidden="true">▥</span></div><h3>StoreMaster</h3><p>Inventory management, sales processing and profit analytics in a dependency-free dashboard.</p><div className="tags"><span>JavaScript</span><span>HTML</span><span>CSS</span></div><div className="card-bottom"><span className="small-state">Project</span><div><a className="text-link" href="https://github.com/AbdallahThyab1/store-management-system">Source <span aria-hidden="true">↗</span></a><a className="text-link" href="https://store-master-2026.netlify.app/">Demo <span aria-hidden="true">↗</span></a></div></div></article>
          <article className="project-card"><div className="project-meta"><span>07 / WEB DEVELOPMENT</span><span className="project-icon web" aria-hidden="true">&lt;/&gt;</span></div><h3>PLMS</h3><p>Responsive electronics store interface with categorized products.</p><div className="tags"><span>HTML</span><span>CSS</span></div><div className="card-bottom"><span className="small-state">Prototype</span><div><a className="text-link" href="https://github.com/AbdallahThyab1/plms-store">Source <span aria-hidden="true">↗</span></a><a className="text-link" href="https://plms-ps.netlify.app/">Demo <span aria-hidden="true">↗</span></a></div></div></article>
          <article className="project-card"><div className="project-meta"><span>08 / WEB DEVELOPMENT</span><span className="project-icon web" aria-hidden="true">&lt;/&gt;</span></div><h3>LaslesVPN</h3><p>Responsive implementation of a landing-page design.</p><div className="tags"><span>HTML</span><span>CSS</span></div><div className="card-bottom"><span className="small-state">Practice project</span><div><a className="text-link" href="https://github.com/AbdallahThyab1/laslesvpn-landing-page">Source <span aria-hidden="true">↗</span></a><a className="text-link" href="https://abdallahthyab1.github.io/laslesvpn-landing-page/">Demo <span aria-hidden="true">↗</span></a></div></div></article>
        </div><Repositories /></section>

      <section className="section" id="skills"><div className="section-head"><div><p className="kicker"><span>02</span> / CAPABILITIES</p><h2>Technical skills<span className="accent">.</span></h2></div><p className="section-note">Languages, frameworks and engineering practices I have studied or applied.</p></div><div className="skill-grid"><article className="skill-card"><span className="mono dim">/ 01</span><h3>Programming &amp; design</h3><div className="tags"><span>JavaScript</span><span>TypeScript</span><span>OOP</span><span>OOD</span><span>UML</span><span>Data Structures</span><span>Algorithms</span><span>System Design</span><span>Problem Solving</span></div></article>
        <article className="skill-card"><span className="mono dim">/ 02</span><h3>Backend &amp; APIs</h3><div className="tags"><span>Node.js</span><span>Express.js</span><span>RESTful APIs</span><span>AI API Integration</span></div></article>
        <article className="skill-card"><span className="mono dim">/ 03</span><h3>Mobile &amp; web</h3><div className="tags"><span>React Native</span><span>Expo</span><span>React</span><span>HTML5</span><span>CSS3</span><span>Responsive Design</span></div></article>
        <article className="skill-card"><span className="mono dim">/ 04</span><h3>Data &amp; storage</h3><div className="tags"><span>SQL</span><span>MySQL</span><span>MongoDB</span><span>Supabase</span></div></article>
        <article className="skill-card"><span className="mono dim">/ 05</span><h3>Development tools</h3><div className="tags"><span>Git</span><span>GitHub</span><span>Postman</span><span>Android Studio</span><span>VS Code</span><span>n8n</span><span>Trello</span></div></article>
        <article className="skill-card"><span className="mono dim">/ 06</span><h3>Collaboration</h3><div className="tags"><span>Teamwork</span><span>Leadership</span><span>Team Coordination</span><span>Project Planning</span><span>Task Management</span><span>Event Planning</span><span>Time Management</span></div></article>
      </div><div className="focus-strip"><div><p className="kicker"><i className="signal"></i> CURRENT FOCUS</p><h3>Software systems &amp; applied AI</h3></div><p>Deepening my understanding of backend engineering, software architecture, operating systems and AI-augmented engineering.</p></div></section>


      <section className="section" id="experience"><div className="section-head"><div><p className="kicker"><span>03</span> / EXPERIENCE</p><h2>Beyond the code<span className="accent">.</span></h2></div><p className="section-note">Technical communities, team coordination and hands-on training.</p></div><div className="experience-list"><article className="experience-item"><div className="time mono">Sep 2026 – Present</div><div><h3>KRRKN Palestine Branch</h3><p className="role">Co-Founder &amp; Vice Leader</p><p className="experience-desc">Helped launch the Palestine branch and coordinate its members and team activities.</p></div><span className="timeline-dot" aria-hidden="true"></span></article>
        <article className="experience-item"><div className="time mono">Aug 2026 – Present</div><div><h3>IEEE SIGHT</h3><p className="role">Project Management &amp; Event Team Member</p><p className="experience-desc">Contributed to event ideas, organization, task planning and timelines.</p></div><span className="timeline-dot" aria-hidden="true"></span></article>
        <article className="experience-item"><div className="time mono">Jul 2026 – Present</div><div><h3>IP-HSC Team AAUP</h3><p className="role">Technical Team Member</p><p className="experience-desc">Supported technical activities, competition questions and technical discussions.</p></div><span className="timeline-dot" aria-hidden="true"></span></article>
        <article className="experience-item"><div className="time mono">Jul 2026 – Present</div><div><h3>Gaza Sky Geeks</h3><p className="role">Market Ready Developer Training</p><p className="experience-desc">Studied OOP, system design, algorithms and web development; applied concepts in a collaborative project.</p></div><span className="timeline-dot" aria-hidden="true"></span></article>
      </div></section>


      <section className="section" id="about"><div className="section-head"><div><p className="kicker"><span>04</span> / BACKGROUND</p><h2>A little about me<span className="accent">.</span></h2></div></div><div className="about-grid"><div className="about-copy"><p className="large-copy">I’m interested in how software works as a system, not only how it looks on a screen.</p><p>I study Computer Systems Engineering at Arab American University and build practical applications using web, mobile, backend and AI technologies. I enjoy learning through projects, solving problems with others, and contributing to technology communities.</p><a className="text-link" href="https://www.linkedin.com/in/abdallah-thyab-dev">More on LinkedIn <span aria-hidden="true">↗</span></a></div><div className="education"><p className="kicker">EDUCATION</p><div><span className="mono dim">2024 — PRESENT</span><h3>Arab American University</h3><p>Bachelor’s in Computer Systems Engineering</p><p>Faculty of Engineering · Jenin, Palestine</p></div><div><span className="mono dim">2023 — 2024</span><h3>Silat adh Dhahr Industrial Secondary School</h3><p>Industrial Stream — Computer Maintenance</p><p>GPA: 95.9 / 100</p></div></div></div></section>


      <section className="contact" id="contact"><div><p className="kicker"><i className="signal"></i> GET IN TOUCH</p><h2>Let’s connect<span className="accent">.</span></h2><p>For engineering opportunities, collaboration or a conversation about software.</p></div>
        <div className="contact-links">
          <a className="button primary" href="mailto:1abdallahthyab@gmail.com">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="4" width="20" height="16" rx="3" />
              <path d="m3 6 9 7 9-7" />
            </svg>
            Email me
          </a>
          <a className="button secondary" href="https://wa.me/970598786853">
            <BrandIcon name="whatsapp" /> WhatsApp
          </a>
          <a className="button secondary" href="https://www.linkedin.com/in/abdallah-thyab-dev">
            <BrandIcon name="linkedin" /> LinkedIn
          </a>
          <a className="button secondary" href="https://github.com/AbdallahThyab1">
            <BrandIcon name="github" /> GitHub
          </a>
        </div>
      </section>
      </div>
    </main>
    <footer className="shell footer">
      <span>© 2026 Abdallah Thyab</span>
      <div className="socials">
        <a href="https://x.com/AbdallahThyab" aria-label="X (Twitter)">
          <BrandIcon name="x" />
        </a>
        <a href="https://www.instagram.com/abdallahthyab1/" aria-label="Instagram">
          <BrandIcon name="instagram" />
        </a>
        <DiscordCopy><BrandIcon name="discord" /></DiscordCopy>
      </div>
      <a href="#top">Back to top ↑</a>
    </footer>
  </>);
}

// Brand paths from Simple Icons 11.15.0 (CC0).
const marks = {
  discord: 'M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z',
  github: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  instagram: 'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077',
  linkedin: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  whatsapp: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z',
  x: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
};

function BrandIcon({ name }: { name: keyof typeof marks }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d={marks[name]} />
    </svg>
  );
}

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16" fill="none"
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={down ? 'M8 2v12m-5-5 5 5 5-5' : 'M3 13 13 3M4 3h9v9'} />
    </svg>
  );
}
