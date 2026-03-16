'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import FadeIn from '@/components/FadeIn';
import { Github, Linkedin, Twitter, Mail, MapPin, Download, ArrowRight } from 'lucide-react';

const roles = ['Senior Frontend Developer', 'AI Automation Specialist', 'Automation Engineer'];

const education = [
  { institution: 'National Open University of Nigeria', degree: 'B.Sc. Computer Science', year: '2019 – 2024', description: 'Formal computer science training with a focus on practical software development and problem solving.' },
  { institution: 'Yaba College of Technology', degree: 'OND, Science Laboratory Technology', year: 'Earlier Training', description: 'Built a strong technical foundation that later supported my transition into software and digital product development.' },
];

const certifications = [
  { name: 'Frontend Development Course', issuer: 'Girlcode Academy', year: '2017' },
  { name: 'Google Scholarship Frontend Course', issuer: 'Andela Learning Community, Google', year: '2018' },
  { name: 'Introducing Generative AI with AWS', issuer: 'Udacity', year: '2025' },
  { name: 'Agentic Global Bootcamp', issuer: 'UiPath, Hack2Skill', year: '2025' },
  { name: 'Make Foundation', issuer: 'Make', year: '2025' },
  { name: 'AI Automation', issuer: 'TS Academy', year: '2026' },
];

function TypewriterText() {
  const [idx, setIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[idx];
    let t: NodeJS.Timeout;
    if (!deleting && displayed.length < current.length) {
      t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      t = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed.length > 0) {
      t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else {
      setDeleting(false);
      setIdx(i => (i + 1) % roles.length);
    }
    return () => clearTimeout(t);
  }, [displayed, deleting, idx]);

  return (
    <span style={{ color: 'var(--pink)' }}>
      {displayed}
      <span className="animate-blink" style={{ color: 'var(--pink)' }}>|</span>
    </span>
  );
}

export default function HomePage() {
  return (
    <div>
      <div className="fixed top-0 left-0 w-full h-2 bg-red-600 z-[9999]"></div>
      {/* HERO */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative' }}>
        <div className="container" style={{ paddingTop: 96, paddingBottom: 64 }}>
          <FadeIn delay={100}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--pink)', boxShadow: '0 0 8px var(--pink)' }} />
              <span className="label">Available for work</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--grey-400)' }}>
                <MapPin size={12} /> Lagos, Nigeria
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <h1 className="heading-xl" style={{ marginBottom: 16 }}>
              I Build Things<br />
              That <span style={{ color: 'var(--pink)' }}>Think</span> &amp;<br />
              <span style={{ WebkitTextStroke: '1px rgba(255,255,255,0.25)', WebkitTextFillColor: 'transparent', color: 'transparent' }}>Scale.</span>
            </h1>
          </FadeIn>

          <FadeIn delay={340}>
            <div style={{ fontSize: 20, marginBottom: 40, fontFamily: 'var(--font-display)', color: 'var(--grey-400)' }}>
              <TypewriterText />
            </div>
          </FadeIn>

          <FadeIn delay={440}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link href="/frontend" className="btn-pink" style={{ gap: 8 }}>
                View My Work <ArrowRight size={15} />
              </Link>
              <button className="btn-ghost" style={{ gap: 8 }}>
                <Download size={15} /> Download CV
              </button>
            </div>
          </FadeIn>

          {/* Scroll indicator */}
          <div className="animate-scroll" style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--grey-500)', fontFamily: 'var(--font-display)' }}>SCROLL</span>
            <div style={{ width: 1, height: 48, background: 'linear-gradient(to bottom, var(--grey-600), transparent)' }} />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section">
        <div className="container">
          <FadeIn><span className="label" style={{ display: 'block', marginBottom: 48 }}>About Me</span></FadeIn>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 64, alignItems: 'center' }}>
            {/* Image */}
            <FadeIn direction="left">
              <div style={{ position: 'relative', maxWidth: 360, margin: '0 auto' }}>
                <div className="liquid-glass" style={{ borderRadius: 24, overflow: 'hidden', aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80, fontWeight: 800, fontFamily: 'var(--font-display)', color: 'rgba(255,255,255,0.04)', background: 'linear-gradient(135deg, #111, #1a1a1a)' }}>
                  MC
                </div>
                <div className="glass" style={{ position: 'absolute', bottom: -16, right: -16, padding: '12px 16px', border: '1px solid rgba(255,45,120,0.2)', borderRadius: 16 }}>
                  <div style={{ fontSize: 22, fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--pink)' }}>7+</div>
                  <div style={{ fontSize: 11, color: 'var(--grey-400)' }}>Years Exp.</div>
                </div>
              </div>
            </FadeIn>

            {/* Text */}
            <FadeIn direction="right" delay={150}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <h2 className="heading-lg">
                  Marcia Cole —<br />
                  <span style={{ color: 'var(--pink)' }}>Senior Frontend Developer</span><br />
                  &amp; AI Automation Specialist
                </h2>
                <p style={{ color: 'var(--grey-400)', fontSize: 15, lineHeight: 1.7 }}>
                  Senior Frontend Developer with 7+ years of professional experience building scalable,
                  secure, and user-centric web applications, primarily within fintech and digital platforms.
                  I work deeply with Vue, Nuxt, and React, with a strong focus on component-driven architecture.
                </p>
                <p style={{ color: 'var(--grey-400)', fontSize: 15, lineHeight: 1.7 }}>
                  I have also expanded into automation engineering, designing reliable workflows that integrate APIs,
                  streamline operations, and reduce manual overhead while collaborating effectively across product,
                  backend, compliance, and international teams.
                </p>
                {/* Stats */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 8 }}>
                  {[{ v: '7+', l: 'Years' }, { v: '4', l: 'Core Roles' }, { v: '2', l: 'Specialties' }].map((s, i) => (
                    <FadeIn key={s.l} delay={i * 80}>
                      <div className="glass" style={{ padding: '14px 12px', textAlign: 'center', borderRadius: 12 }}>
                        <div style={{ fontSize: 22, fontWeight: 700, fontFamily: 'var(--font-display)', color: 'var(--pink)', marginBottom: 2 }}>{s.v}</div>
                        <div style={{ fontSize: 11, color: 'var(--grey-400)' }}>{s.l}</div>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="section">
        <div className="container">
          <FadeIn>
            <span className="label" style={{ display: 'block', marginBottom: 12 }}>Education</span>
            <h2 className="heading-lg" style={{ marginBottom: 56 }}>My Learning <span style={{ color: 'var(--pink)' }}>Journey</span></h2>
          </FadeIn>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {education.map((item, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div className="liquid-glass" style={{ padding: '28px 32px', borderLeft: '2px solid var(--pink)' }}>
                  <div className="label" style={{ marginBottom: 8 }}>{item.year}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 16, color: '#fff', marginBottom: 4 }}>{item.degree}</div>
                  <div style={{ fontSize: 13, color: 'var(--pink-light)', marginBottom: 10 }}>{item.institution}</div>
                  <p style={{ fontSize: 13, color: 'var(--grey-400)', lineHeight: 1.6 }}>{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="section">
        <div className="container">
          <FadeIn>
            <span className="label" style={{ display: 'block', marginBottom: 12 }}>Credentials</span>
            <h2 className="heading-lg" style={{ marginBottom: 48 }}>Certifications &amp; <span style={{ color: 'var(--pink)' }}>Awards</span></h2>
          </FadeIn>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
            {certifications.map((cert, i) => (
              <FadeIn key={i} delay={i * 70}>
                <div className="liquid-glass" style={{ padding: '24px', height: '100%' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--pink-subtle)', border: '1px solid rgba(255,45,120,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--pink)', fontSize: 16, marginBottom: 16 }}>
                    {cert.name[0]}
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, color: '#fff', marginBottom: 6 }}>{cert.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--grey-400)', marginBottom: 8 }}>{cert.issuer}</div>
                  <div className="label" style={{ fontSize: 10 }}>{cert.year}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section">
        <div className="container">
          <FadeIn>
            <div className="liquid-glass" style={{ padding: '64px 48px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 300, height: 150, background: 'radial-gradient(ellipse, rgba(255,45,120,0.18) 0%, transparent 70%)', filter: 'blur(20px)', pointerEvents: 'none' }} />
              <span className="label" style={{ display: 'block', marginBottom: 20 }}>Get In Touch</span>
              <h2 className="heading-lg" style={{ marginBottom: 16, position: 'relative' }}>
                Let's Build Something<br /><span style={{ color: 'var(--pink)' }}>Together</span>
              </h2>
              <p style={{ color: 'var(--grey-400)', marginBottom: 40, maxWidth: 480, margin: '0 auto 40px' }}>
                Open to frontend engineering, automation, and product-focused collaboration opportunities.
              </p>
              <form style={{ maxWidth: 480, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 12, textAlign: 'left', position: 'relative' }}>
                {['Name', 'Email'].map(f => (
                  <input key={f} type={f === 'Email' ? 'email' : 'text'} placeholder={f}
                    style={{ width: '100%', padding: '14px 16px', borderRadius: 12, fontSize: 14, outline: 'none', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#fff', fontFamily: 'var(--font-body)', transition: 'border-color 0.2s' }}
                    onFocus={e => e.target.style.borderColor = 'var(--pink)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                  />
                ))}
                <textarea placeholder="Message" rows={4}
                  style={{ width: '100%', padding: '14px 16px', borderRadius: 12, fontSize: 14, outline: 'none', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#fff', fontFamily: 'var(--font-body)', resize: 'none', transition: 'border-color 0.2s' }}
                  onFocus={e => e.target.style.borderColor = 'var(--pink)'}
                  onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                />
                <button type="submit" className="btn-pink" style={{ justifyContent: 'center', gap: 8 }}>
                  Send Message <ArrowRight size={15} />
                </button>
              </form>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 36 }}>
                {[{ icon: <Github size={17} />, href: 'https://github.com/marcicocha' }, { icon: <Linkedin size={17} />, href: 'https://www.linkedin.com/in/marciacole28/' }, { icon: <Twitter size={17} />, href: 'https://twitter.com/marcicocha' }, { icon: <Mail size={17} />, href: 'mailto:marcigeoca28@gmail.com' }].map((s, i) => (
                  <a key={i} href={s.href} className="glass" style={{ width: 40, height: 40, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--grey-400)', transition: 'all 0.25s', textDecoration: 'none' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--pink)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,45,120,0.3)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--grey-400)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)'; }}
                  >{s.icon}</a>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <footer style={{ padding: '28px 0', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 13, color: 'var(--grey-500)' }}>© 2025 Marcia Cole. Built with Next.js.</span>
          <span style={{ fontSize: 13, color: 'var(--grey-600)' }}>Lagos, Nigeria • marcigeoca28@gmail.com</span>
        </div>
      </footer>
    </div>
  );
}
