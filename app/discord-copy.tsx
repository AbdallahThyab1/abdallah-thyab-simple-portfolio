'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

const username = 'abdallahthyab';

export default function DiscordCopy({ children }: { children: ReactNode }) {
  const [feedback, setFeedback] = useState('');
  const timer = useRef<number | undefined>(undefined);
  const handle = useRef<HTMLSpanElement>(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(username);
      setFeedback('Copied!');
    } catch {
      const selection = window.getSelection();
      if (selection && handle.current) {
        selection.selectAllChildren(handle.current);
      }
      setFeedback('Copy manually');
    }
    timer.current = window.setTimeout(() => setFeedback(''), 3000);
  }

  return (
    <div className="discord">
      <button type="button" onClick={copy} aria-label={`Copy Discord username ${username}`}>
        {children}
        <span ref={handle}>{username}</span>
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="8" y="8" width="13" height="13" rx="2" />
          <path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2" />
        </svg>
      </button>
      <span role="status">{feedback}</span>
    </div>
  );
}
