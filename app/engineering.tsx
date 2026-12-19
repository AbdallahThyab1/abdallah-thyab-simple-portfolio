'use client';

import { useState } from 'react';

const layers = [
  {
    title: 'Mobile & web',
    label: 'UI',
    tools: 'React Native, Expo, React, Next.js, HTML, CSS',
    description:
      'A customer can start with a service request and explore nearby providers on a map. Mihnati brings a Leaflet map into the mobile interface through a WebView.',
    link: 'mihnati',
    example: 'Mihnati',
  },
  {
    title: 'Backend & APIs',
    label: 'API',
    tools: 'Node.js, Express.js, RESTful APIs, AI API integration',
    description:
      'NextStep passes assessment answers through an Express server to Gemini. The learner sees a sequence of tasks they can revisit as they progress.',
    link: 'nextstep',
    example: 'NextStep',
  },
  {
    title: 'Programming & design',
    label: 'LOGIC',
    tools:
      'JavaScript, TypeScript, OOP, OOD, UML, data structures, algorithms, system design, problem solving',
    description:
      'StoreMaster separates product records from sales. When a sale goes through, the program updates the quantity on hand and records the price at the time of sale.',
    link: 'store-management-system',
    example: 'StoreMaster',
  },
  {
    title: 'Data & storage',
    label: 'DATA',
    tools: 'SQL, MySQL, MongoDB, Supabase',
    description:
      'The school database connects students and exams through results. A join can retrieve marks for one student or summarize performance across an exam.',
    link: 'school-management-database',
    example: 'School Database System',
  },
  {
    title: 'Development tools',
    label: 'DEV',
    tools: 'Git, GitHub, Postman, Android Studio, VS Code, n8n',
    description:
      'The mobile development workflow brings together source control, API testing and Android tooling. Mihnati’s repository documents the Expo setup and Supabase integration.',
    link: 'mihnati',
    example: 'Mihnati',
  },
  {
    title: 'Collaboration',
    label: 'TEAM',
    tools: 'Teamwork, leadership, team coordination, project planning, task management, event planning',
    description:
      'At IEEE SIGHT, event ideas become a schedule of tasks and responsibilities. At KRRKN Palestine, my work includes coordinating members and branch activities.',
    link: '',
    example: 'Community experience',
  },
];

function Assembly({ active }: { active: number }) {
  return (
    <div className="assembly" aria-hidden="true">
      <div className="chassis">
        {layers.map((layer, i) => (
          <div
            key={layer.label}
            className={i === active ? 'board lit' : 'board'}
            style={{ transform: `translateZ(${(2.5 - i) * 2.25}em)` }}
          >
            <svg viewBox="0 0 200 200" fill="none" stroke="currentColor">
              {[0, 90, 180, 270].map((angle) => (
                <g key={angle} transform={`rotate(${angle} 100 100)`}>
                  <circle cx="13" cy="13" r="4" strokeWidth="2" />
                  {Array.from({ length: 9 }, (_, j) => (
                    <path key={j} d={`M${51 + j * 12} 8v22l${24 - j * 6} 22v23`} />
                  ))}
                  <path d="M4 36h24l19 19v24" strokeWidth="2" />
                </g>
              ))}
              <rect x="65" y="65" width="70" height="70" rx="6" fill="#121f22" strokeWidth="4" />
              <rect x="73" y="73" width="54" height="54" rx="3" fill="currentColor" fillOpacity=".3" />
            </svg>
            <span>{layer.label}</span>
            <i />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Engineering() {
  const [active, setActive] = useState(0);
  const layer = layers[active];
  return (
    <section className="section" id="expertise">
      <p className="kicker">02 / ENGINEERING EXPERTISE</p>
      <h2 id="skills">
        Technical skills<span className="accent">.</span>
      </h2>
      <div className="engineering">
        <div role="group" aria-label="Explore engineering disciplines">
          {layers.map((item, i) => (
            <button
              key={item.label}
              type="button"
              aria-pressed={i === active}
              aria-controls="discipline"
              onClick={() => setActive(i)}
            >
              <span className="mono">0{i + 1}</span>
              {item.title}
            </button>
          ))}
        </div>
        <Assembly active={active} />
        <div id="discipline" aria-live="polite" aria-atomic="true">
          <h3>{layer.title}</h3>
          <p>{layer.description}</p>
          <p className="tools">{layer.tools}</p>
          <a className="text-link" href={layer.link ? '/projects/' + layer.link : '#experience'}>
            {layer.example} →
          </a>
        </div>
      </div>
    </section>
  );
}
