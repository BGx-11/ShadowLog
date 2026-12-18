'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Arrow, Eye } from './Marks';

const links = [
  ['Project notes', '/#notes'],
  ['Removal guide', '/#guide'],
  ['FAQ', '/#faq'],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const nav = useRef(null);
  const toggle = useRef(null);
  useEffect(() => {
    if (!open) return;
    function dismiss(e) {
      if (!nav.current?.contains(e.target)) setOpen(false);
    }
    function escape(e) {
      if (e.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    const desktop = matchMedia('(min-width: 761px)');
    function close() {
      setOpen(false);
    }
    desktop.addEventListener('change', close);
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);
  return (
    <header className="wrap site-head">
      {open && <div className="menu-shade" aria-hidden="true" />}
      <nav ref={nav} aria-label="Site navigation">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <Eye />
          ShadowLog
        </Link>
        <button
          className="toggle"
          ref={toggle}
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'} <span aria-hidden="true" />
        </button>
        <div className="links" id="nav-links" data-open={open}>
          {links.map(([label, href]) => (
            <Link href={href} key={label} onClick={() => setOpen(false)}>
              {label}
              <Arrow direction="down" />
            </Link>
          ))}
          <Link className="privacy-link" href="/privacy" onClick={() => setOpen(false)}>
            Privacy <Arrow />
          </Link>
        </div>
      </nav>
    </header>
  );
}
