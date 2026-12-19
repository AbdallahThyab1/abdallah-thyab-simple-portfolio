import Repositories from './repositories';

export default function Archive() {
  return (
    <details className="archive">
      <summary>More projects &amp; GitHub activity</summary>
      <div className="archive-list">
        <article>
          <h3>NewsApp</h3>
          <p>
            A React Native learning project with reusable components, local state, horizontally paged
            news cards and a structured codebase.
          </p>
          <div>
            <a
              aria-label="NewsApp source"
              className="text-link"
              href="https://github.com/AbdallahThyab1/NewsApp"
            >
              Source
            </a>
          </div>
        </article>
        <article>
          <h3>Tawjihi Platform</h3>
          <p>
            Arabic learning resources for Palestinian industrial secondary-school students, organized by
            subject and specialization.
          </p>
          <div>
            <a
              aria-label="Tawjihi Platform source"
              className="text-link"
              href="https://github.com/AbdallahThyab1/tawjihi-platform"
            >
              Source
            </a>
            <a
              aria-label="Tawjihi Platform demo"
              className="text-link"
              href="https://abdallahthyab1.github.io/tawjihi-platform/"
            >
              Demo
            </a>
          </div>
        </article>
        <article>
          <h3>PLMS</h3>
          <p>Responsive electronics store interface with categorized products.</p>
          <div>
            <a
              aria-label="PLMS source"
              className="text-link"
              href="https://github.com/AbdallahThyab1/plms-store"
            >
              Source
            </a>
            <a aria-label="PLMS demo" className="text-link" href="https://plms-ps.netlify.app/">
              Demo
            </a>
          </div>
        </article>
        <article>
          <h3>LaslesVPN</h3>
          <p>Responsive implementation of a landing-page design.</p>
          <div>
            <a
              aria-label="LaslesVPN source"
              className="text-link"
              href="https://github.com/AbdallahThyab1/laslesvpn-landing-page"
            >
              Source
            </a>
            <a
              aria-label="LaslesVPN demo"
              className="text-link"
              href="https://abdallahthyab1.github.io/laslesvpn-landing-page/"
            >
              Demo
            </a>
          </div>
        </article>
      </div>
      <Repositories />
    </details>
  );
}
