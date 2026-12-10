'use client';
import { useState } from 'react';
import { links } from '../lib/data';
export default function Nav() {
  const [open, setOpen] = useState(false);
  return <header className="nav"><a className="nav-name" href="#top">Luke Roth</a><button className="menu-toggle" aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'} <span>{open ? '×' : '+'}</span></button><nav id="navigation" className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">{[['About','#about'],['Experience','#experience'],['Projects','#projects'],['Skills','#skills'],['Contact','#contact']].map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a className="nav-resume" href={links.resume} target="_blank" rel="noreferrer">Resume ↗</a></nav></header>;
}
