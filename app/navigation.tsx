'use client';

import { useEffect, useState } from 'react';

const links = ['Home', 'About', 'Expertise', 'Projects', 'Skills', 'Experience', 'Notes'];

export default function Navigation({ project = false }: { project?: boolean }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(project ? 'projects' : 'home');
  useEffect(() => {
    if (project) return;
    const sections = [...document.querySelectorAll('main section[id]')];
    function update() {
      const active = sections.filter((s) => s.getBoundingClientRect().top <= 130).pop();
      setCurrent(
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
          ? 'contact'
          : (active?.id ?? 'home'),
      );
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [project]);

  return (
    <header
      className="header"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          document.getElementById('menu-toggle')?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div
        className="shell nav"
        onClick={(event) => {
          if ((event.target as Element).closest('a')) setOpen(false);
        }}
      >
        <a className="brand" href="/#home" aria-label="Abdallah Thyab home">
          <span className="brand-mark">
            AT<span>.</span>
          </span>
          <span className="brand-name">Abdallah Thyab</span>
        </a>
        <button
          id="menu-toggle"
          type="button"
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="navigation" aria-label="Main navigation" className={open ? 'expanded' : ''}>
          {links.map((label) => {
            const id = label.toLowerCase();
            return (
              <a key={id} href={`/#${id}`} aria-current={current === id ? 'location' : undefined}>
                {label}
              </a>
            );
          })}
        </nav>
        <a
          className="nav-contact"
          href="/#contact"
          aria-current={current === 'contact' ? 'location' : undefined}
        >
          Contact
        </a>
      </div>
    </header>
  );
}
