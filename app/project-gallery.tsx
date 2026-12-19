import { projects } from './projects';

type Props = { item: (typeof projects)[number] };

export function Stack({ item }: Props) {
  return (
    <div className="tags">
      {item.stack.map((tool) => (
        <span key={tool}>{tool}</span>
      ))}
    </div>
  );
}

export function ProjectVisual({ item }: Props) {
  if (item.slug === 'mihnati')
    return (
      <div className="project-visual mihnati">
        <div className="visual-header mono">
          <span>01 / MOBILE APPLICATION</span>
          <span>CONCEPT DIAGRAM</span>
        </div>
        <div className="diagram mobile-diagram">
          <div className="diagram-node side-node">
            <span>AI</span>
            <small>Gemini</small>
          </div>
          <div className="diagram-line"></div>
          <div className="phone">
            <div className="phone-top"></div>
            <div className="phone-screen">
              <span className="phone-name">
                mihnati<span>.</span>
              </span>
              <div className="search-visual">
                <span>Find local services</span>
              </div>
              <div className="map-visual">
                <div className="road r1"></div>
                <div className="road r2"></div>
                <div className="road r3"></div>
                <i className="pin p1"></i>
                <i className="pin p2"></i>
                <i className="pin p3"></i>
              </div>
              <div className="phone-bars">
                <i></i>
                <i></i>
              </div>
            </div>
          </div>
          <div className="diagram-line"></div>
          <div className="diagram-node side-node">
            <span>DB</span>
            <small>Supabase</small>
          </div>
        </div>
      </div>
    );
  if (item.slug === 'school-management-database')
    return (
      <div className="project-visual schema">
        <div className="visual-header mono">MYSQL / TABLE RELATIONSHIPS</div>
        <div className="entities">
          <span>
            Students<small>id</small>
          </span>
          <span>
            Results
            <small>
              studentId
              <br />
              examcode
            </small>
          </span>
          <span>
            Exams<small>code</small>
          </span>
        </div>
      </div>
    );
  return (
    <figure className="project-visual capture">
      <img
        loading="lazy"
        width="1280"
        height="815"
        src={'/projects/' + item.repo + '.webp'}
        alt={
          item.slug === 'nextstep'
            ? 'NextStep’s Arabic landing page and programming path preview'
            : 'StoreMaster product, sales and reporting controls'
        }
      />
      <figcaption>
        {item.slug === 'nextstep' ? 'NextStep · Arabic home page' : 'StoreMaster · Demo data'}
      </figcaption>
    </figure>
  );
}

export default function ProjectGallery() {
  return (
    <div className="featured-grid">
      {projects.map((item, index) => (
        <article className="featured" key={item.slug}>
          <div aria-hidden="true">
            <ProjectVisual item={item} />
          </div>
          <div className="featured-content">
            <p className="kicker">
              0{index + 1} / {item.discipline}
              {item.slug === 'mihnati' && ' · In development'}
            </p>
            <h3>{item.name}</h3>
            <p>{item.summary}</p>
            <Stack item={item} />
            <a className="text-link" href={'/projects/' + item.slug}>
              Read case study <span className="sr-only">for {item.name}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
