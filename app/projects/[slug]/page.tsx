import { notFound } from 'next/navigation';
import { Contact, Footer } from '../../contact';
import Navigation from '../../navigation';
import { projects, github } from '../../projects';
import { ProjectVisual, Stack } from '../../project-gallery';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

function findProject(slug: string) {
  return projects.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const item = findProject((await params).slug);
  const title = item.name + ' — Abdallah Thyab';
  const url = '/projects/' + item.slug;
  return {
    title,
    description: item.summary,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: item.summary,
      url,
      type: 'article',
      images: ['/hero/facility.webp'],
    },
  };
}

export default async function CaseStudy({ params }: Props) {
  const item = findProject((await params).slug);
  const next = projects[(projects.indexOf(item) + 1) % projects.length];
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navigation project />
      <div id="top" />
      <main className="shell study" id="main">
        <a className="text-link" href="/#projects">
          All projects
        </a>
        <div className="study-intro">
          <div>
            <p className="kicker">{item.discipline}</p>
            <h1>{item.name}</h1>
            <p>{item.summary}</p>
            <Stack item={item} />
          </div>
          <ProjectVisual item={item} />
        </div>
        <div className="study-body">
          <h2>The problem</h2>
          <p>{item.problem}</p>
          <h2>How it works</h2>
          <p>{item.approach}</p>
          <h2>Engineering choices</h2>
          <p>{item.decision}</p>
        </div>
        <div className="study-actions">
          <a className="button primary" href={github + '/' + item.repo}>
            Source on GitHub
          </a>
          {item.demo && (
            <a className="button secondary" href={item.demo}>
              Live demo
            </a>
          )}
          <a className="text-link" href={'/projects/' + next.slug}>
            Next project · {next.name}
          </a>
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
