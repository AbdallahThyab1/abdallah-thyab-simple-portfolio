'use client';
import { useEffect, useState, useRef } from 'react';
type Repository = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  fork: boolean;
  archived: boolean;
  pushed_at: string;
};
import { github as profile } from './projects';
export default function Repositories() {
  const feed = useRef<HTMLDivElement>(null);
  const [repos, setRepos] = useState<Repository[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading');
  useEffect(() => {
    const archive = feed.current?.closest('details');
    const controller = new AbortController();
    let timer: number;
    function start() {
      if (archive && !archive.open) return;
      archive?.removeEventListener('toggle', start);
      timer = window.setTimeout(() => controller.abort(), 8000);
      fetch(
        'https://api.github.com/users/AbdallahThyab1/repos?sort=pushed&direction=desc&per_page=100',
        { signal: controller.signal, headers: { Accept: 'application/vnd.github+json' } },
      )
        .then((r) => {
          if (!r.ok) throw new Error('GitHub unavailable');
          return r.json();
        })
        .then((data: Repository[]) => {
          if (!Array.isArray(data)) throw new Error('Invalid response');
          setRepos(
            data
              .filter(
                (r) =>
                  typeof r?.name === 'string' &&
                  r.html_url === profile + '/' + r.name &&
                  Number.isFinite(Date.parse(r.pushed_at)) &&
                  !r.fork &&
                  !r.archived &&
                  r.name.toLowerCase() !== 'abdallah-thyab-simple-portfolio' &&
                  r.name.toLowerCase() !== 'abdallahthyab1',
              )
              .slice(0, 6),
          );
          setStatus('ready');
        })
        .catch(() => setStatus('unavailable'))
        .finally(() => window.clearTimeout(timer));
    }
    archive?.addEventListener('toggle', start);
    start();
    return () => {
      archive?.removeEventListener('toggle', start);
      controller.abort();
      window.clearTimeout(timer);
    };
  }, []);
  return (
    <div ref={feed} className="repo-feed">
      <div className="feed-top">
        <div>
          <span className="mono dim">PUBLIC REPOSITORIES</span>
          <h3>Recently updated</h3>
        </div>
        <a className="text-link" href={`${profile}?tab=repositories`}>
          View GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
      {status === 'loading' && (
        <p className="feed-state" role="status">
          Loading public repositories…
        </p>
      )}
      {status === 'unavailable' && (
        <p className="feed-state" role="status">
          The live feed is unavailable right now.{' '}
          <a href={`${profile}?tab=repositories`}>Browse repositories on GitHub →</a>
        </p>
      )}
      {status === 'ready' &&
        (repos.length ? (
          <div className="repo-grid">
            {repos.map((r) => (
              <a className="repo" key={r.id} href={r.html_url}>
                <strong>
                  {r.name} <span aria-hidden="true">↗</span>
                </strong>
                <p>{r.description || 'View the repository and its source code.'}</p>
                <span className="mono dim">
                  {r.language || 'Repository'} · Updated{' '}
                  {new Date(r.pushed_at).toISOString().slice(0, 10)}
                </span>
              </a>
            ))}
          </div>
        ) : (
          <p className="feed-state">No public repositories to display.</p>
        ))}
    </div>
  );
}
