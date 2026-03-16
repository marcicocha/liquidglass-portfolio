 'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: 'Home' },
  { href: '/frontend', label: 'Frontend Engineer' },
  { href: '/automation', label: 'AI Automation Specialist' },
  { href: '/data-scientist', label: 'Data Scientist' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const navStyle: React.CSSProperties = {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
    transition: 'all 0.4s ease',
    background: scrolled ? 'rgba(0,0,0,0.8)' : 'transparent',
    backdropFilter: scrolled ? 'blur(24px)' : 'none',
    WebkitBackdropFilter: scrolled ? 'blur(24px)' : 'none',
    borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
  };

  return (
    <nav style={navStyle}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>

        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'var(--pink)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, color: '#fff',
            boxShadow: '0 0 16px var(--pink-glow)',
          }}>M</div>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, color: '#fff' }}>
            Marcia Cole
          </span>
        </Link>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }} className="hidden md:flex">
          {links.map(link => {
            const active = pathname === link.href;
            return (
              <Link key={link.href} href={link.href} style={{
                padding: '8px 16px', borderRadius: 8,
                fontFamily: 'var(--font-display)', fontSize: 13,
                fontWeight: active ? 600 : 400,
                color: active ? '#fff' : 'var(--grey-400)',
                background: active ? 'rgba(255,45,120,0.1)' : 'transparent',
                textDecoration: 'none', transition: 'all 0.25s',
                position: 'relative',
              }}>
                {link.label}
                {active && (
                  <span style={{
                    position: 'absolute', bottom: 2, left: '50%',
                    transform: 'translateX(-50%)',
                    width: 16, height: 2, borderRadius: 1,
                    background: 'var(--pink)',
                    boxShadow: '0 0 6px var(--pink)',
                  }} />
                )}
              </Link>
            );
          })}
        </div>

        {/* CTA */}
        <a href="mailto:alex@example.com" className="btn-pink hidden md:inline-flex" style={{ padding: '8px 20px', fontSize: 13 }}>
          Hire Me
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          style={{ background: 'none', border: 'none', cursor: 'none', display: 'flex', flexDirection: 'column', gap: 5, padding: 8 }}
          className="md:hidden"
        >
          {[0,1,2].map(i => (
            <span key={i} style={{
              display: 'block', width: 20, height: 1.5, background: '#fff', borderRadius: 1,
              transition: 'all 0.3s',
              transform: open ? (i === 0 ? 'rotate(45deg) translate(4px, 4px)' : i === 2 ? 'rotate(-45deg) translate(4px, -4px)' : 'scale(0)') : 'none',
              opacity: open && i === 1 ? 0 : 1,
            }} />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{
          background: 'rgba(0,0,0,0.95)', backdropFilter: 'blur(24px)',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          padding: '12px 24px 20px',
        }} className="md:hidden">
          {links.map(link => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)} style={{
              display: 'block', padding: '12px 16px', borderRadius: 8,
              fontFamily: 'var(--font-display)', fontSize: 14,
              color: pathname === link.href ? 'var(--pink)' : 'var(--grey-300)',
              background: pathname === link.href ? 'var(--pink-subtle)' : 'transparent',
              textDecoration: 'none', marginBottom: 4,
            }}>
              {link.label}
            </Link>
          ))}
          <a href="mailto:alex@example.com" className="btn-pink" style={{ marginTop: 8, width: '100%', justifyContent: 'center', fontSize: 13 }}>
            Hire Me
          </a>
        </div>
      )}
    </nav>
  );
}
