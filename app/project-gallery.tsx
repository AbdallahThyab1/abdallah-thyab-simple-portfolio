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
  if (item.slug === 'nextstep')
    return (
      <div className="project-visual nextstep">
        <div className="visual-header mono">
          <span>02 / AI-POWERED PLATFORM</span>
          <span>CONCEPT DIAGRAM</span>
        </div>
        <div className="roadmap-diagram">
          <div className="flow-node">
            <span className="flow-number">01</span>
            <div>
              <strong>Assessment</strong>
              <small>Skills &amp; goals</small>
            </div>
          </div>
          <div className="flow-line"></div>
          <div className="flow-node central">
            <span className="flow-number">02</span>
            <div>
              <strong>Gemini AI</strong>
              <small>Personalized analysis</small>
            </div>
          </div>
          <div className="flow-line"></div>
          <div className="flow-node">
            <span className="flow-number">03</span>
            <div>
              <strong>Your roadmap</strong>
              <small>Learn · practice · track</small>
            </div>
          </div>
        </div>
      </div>
    );
  const store = item.slug === 'store-management-system';
  return (
    <div className={'project-visual ' + (store ? 'sales' : 'schema')}>
      <div className="visual-header mono">
        <span>{store ? '03 / STOREMASTER' : '04 / MYSQL'}</span>
        <span>{store ? 'ILLUSTRATIVE DATA' : 'RELATIONSHIPS'}</span>
      </div>
      {store ? (
        <div className="ledger">
          <div className="project-meta">
            <span>SALE / 01</span>
            <span>2 units</span>
          </div>
          <strong>$48.00</strong>
          <div className="ledger-bar" />
          <div className="project-meta">
            <span>Cost · $30</span>
            <span>Profit · $18</span>
          </div>
        </div>
      ) : (
        <div className="entities">
          <span>
            Students<small>student_id</small>
          </span>
          <span>
            Results
            <small>
              student_id
              <br />
              exam_id
              <br />
              mark
            </small>
          </span>
          <span>
            Exams<small>exam_id</small>
          </span>
        </div>
      )}
    </div>
  );
}

export default function ProjectGallery() {
  return (
    <div className="featured-grid">
      {projects.map((item) => (
        <article className="featured" key={item.slug}>
          <div aria-hidden="true">
            <ProjectVisual item={item} />
          </div>
          <div className="featured-content">
            <p className="kicker">
              {item.discipline}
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
