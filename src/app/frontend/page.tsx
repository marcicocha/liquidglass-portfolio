'use client';
import FadeIn from '@/components/FadeIn';
import ProjectCard from '@/components/ProjectCard';
import { Briefcase, Calendar } from 'lucide-react';
import Link from 'next/link';

const skills = [
  'HTML', 'CSS', 'Sass', 'JavaScript', 'TypeScript', 'Vue.js',
  'Nuxt.js', 'React', 'Tailwind CSS', 'Git', 'pnpm', 'Agile/Scrum',
];

const experience = [
  {
    company: 'Vigipay, VGG',
    role: 'Senior Frontend Developer',
    period: 'February 2026 – Present',
    current: true,
    highlights: [
      'Leading frontend development for Zenzo, a remittance platform that helps users send and receive money across regions.',
      'Architecting scalable, high-performance frontend systems with Vue.js and Nuxt for secure financial transactions.',
      'Designing reusable component libraries and shared UI patterns to improve consistency and development speed.',
      'Working with backend engineers, compliance teams, and product managers to ship secure, regulatory-aware fintech features.',
    ],
  },
  {
    company: 'Leatherback, London',
    role: 'Senior Frontend Developer',
    period: 'February 2022 – Present',
    current: false,
    highlights: [
      'Contributed to a cross-border trade and payments platform used by individuals and businesses across multiple regions.',
      'Designed and implemented scalable frontend architecture using Vue.js and Nuxt.',
      'Built reusable components and maintained shared UI patterns for consistency and scalability.',
      'Collaborated with backend, compliance, and product teams to deliver secure, high-quality features.',
      'Participated in code reviews, testing, and frontend performance optimisation.',
    ],
  },
  {
    company: 'Longbridge Technologies, Lagos',
    role: 'Frontend Developer',
    period: 'December 2017 – January 2022',
    current: false,
    highlights: [
      'Worked on a core banking application used by major Nigerian banks.',
      'Developed reusable UI components and contributed to shared frontend libraries.',
      'Translated UI/UX designs into responsive, production-ready applications.',
      'Mentored junior developers and interns, supporting onboarding and code quality improvements.',
    ],
  },
  {
    company: 'Credpal, Lagos',
    role: 'Junior Frontend Developer',
    period: 'October 2017 – December 2017',
    current: false,
    highlights: [
      'Developed responsive user interfaces from design specifications.',
    ],
  },
];

const projects = [
  {
    title: 'Zenzo Remittance Platform',
    category: 'Remittance Application',
    description: 'Frontend development work for a remittance product focused on seamless money transfers and secure user experiences across regions.',
    highlights: [
      'Leading frontend development for Zenzo, a remittance platform enabling users to send and receive money seamlessly across regions.',
      'Architecting and implementing scalable, high-performance frontend systems using Vue.js and Nuxt, supporting secure and reliable financial transactions.',
      'Designing and developing reusable, modular component libraries and shared UI patterns, improving development speed and ensuring consistency across the product ecosystem.',
      'Working closely with backend engineers, compliance teams, and product managers to deliver secure, regulatory-compliant fintech features and smooth user experiences.',
      'Driving frontend performance optimization, code quality, and maintainability through code reviews, testing strategies, and architectural improvements.',
      'Contributing to engineering best practices and frontend standards across the evolving product ecosystem.',
    ],
    techStack: ['Vue.js', 'Nuxt', 'TypeScript', 'Tailwind CSS', 'Component Libraries'],
    demoUrl: '#',
  },
  {
    title: 'Velocity Transfer',
    category: 'Remittance Application',
    description: 'Frontend development work for a remittance product focused on seamless money transfers and secure user experiences across regions.',
    highlights: [
      'Built scalable product flows with Vue.js and Nuxt.',
      'Supported secure and reliable financial transaction experiences.',
      'Improved consistency through reusable components and shared design patterns.',
    ],
    techStack: ['Vue.js', 'Nuxt', 'TypeScript', 'Tailwind CSS', 'Component Libraries'],
    demoUrl: 'https://app.velocitytransfers.co.uk/auth/signin',
  },
  {
    title: 'Fusion',
    category: 'Cross-Border Payments Platform',
    description: 'Frontend engineering contribution to a trade and payments platform serving both businesses and individual users.',
    highlights: [
      'Implemented scalable frontend architecture in Vue.js and Nuxt.',
      'Built reusable UI patterns for long-term maintainability.',
      'Worked cross-functionally with product, backend, and compliance stakeholders.',
    ],
    techStack: ['Vue.js', 'Nuxt', 'JavaScript', 'TypeScript', 'Agile/Scrum'],
    demoUrl: 'https://access.leatherback.co/',
  },
  {
    title: 'Longbridge Core banking',
    category: 'Enterprise Banking',
    description: 'Frontend product work on a banking application environment where reliability, clarity, and reusable UI systems mattered deeply.',
    highlights: [
      'Delivered responsive interfaces for banking workflows.',
      'Contributed to shared frontend libraries and reusable components.',
      'Supported junior developers through mentoring and code quality improvements.',
    ],
    techStack: ['HTML', 'CSS', 'Sass', 'JavaScript', 'Frontend Libraries'],
    demoUrl: '#',
  },
];

export default function FrontendPage() {
  return (
    <div className="page-shell">
      <section className="container">
        <div className="page-hero">
          <div className="page-hero-inner">
            <FadeIn>
              <nav className="page-breadcrumb">
                <Link href="/" className="transition-colors hover:text-white">Home</Link>
                <span>/</span>
                <span style={{ color: 'var(--pink)' }}>Frontend</span>
              </nav>
            </FadeIn>

            <FadeIn delay={100} className="mb-4">
              <span className="label block">Specialisation</span>
            </FadeIn>

            <FadeIn delay={200} className="mb-6">
              <h1 className="heading-xl">
                Frontend<br />
                <span className="text-pink">Engineer</span>
              </h1>
            </FadeIn>

            <FadeIn delay={300}>
              <p className="page-intro">
                I build scalable, secure, and user-centric interfaces for fintech and digital products,
                with strong experience in Vue, Nuxt, React, and component-driven frontend architecture.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section className="section-sm">
        <div className="container">
          <FadeIn className="mb-8">
            <span className="label block">Tech Stack</span>
          </FadeIn>
          <div className="glass rounded-[28px] p-6 md:p-8">
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, i) => (
                <FadeIn key={skill} delay={i * 30}>
                  <span className="skill-pill">{skill}</span>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section className="section">
        <div className="container">
          <FadeIn className="mb-12">
            <span className="label block mb-4">Experience</span>
            <h2 className="heading-lg">
              Work <span className="text-pink">History</span>
            </h2>
          </FadeIn>

          <div className="flex flex-col gap-6">
            {experience.map((job, i) => (
              <FadeIn key={i} delay={i * 100}>
                <div className="liquid-glass p-8 group">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center"
                          style={{ background: 'var(--pink-subtle)', border: '1px solid rgba(255,45,120,0.2)' }}
                        >
                          <Briefcase size={14} style={{ color: 'var(--pink)' }} />
                        </div>
                        <h3 className="heading-sm" style={{ color: 'var(--white)' }}>{job.role}</h3>
                        {job.current && (
                          <span
                            className="text-xs px-2.5 py-1 rounded-full"
                            style={{
                              background: 'var(--pink-subtle)',
                              color: 'var(--pink)',
                              border: '1px solid rgba(255,45,120,0.2)',
                              fontFamily: 'var(--font-display)',
                              fontWeight: 600,
                            }}
                          >
                            Current
                          </span>
                        )}
                      </div>
                      <div className="text-sm" style={{ color: 'var(--pink-light)' }}>{job.company}</div>
                    </div>
                    <div className="flex items-center gap-2 text-sm shrink-0" style={{ color: 'var(--grey-500)' }}>
                      <Calendar size={12} />
                      {job.period}
                    </div>
                  </div>
                  <ul className="flex flex-col gap-2">
                    {job.highlights.map((h, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm" style={{ color: 'var(--grey-400)' }}>
                        <span className="mt-2 w-1 h-1 rounded-full shrink-0" style={{ background: 'var(--pink)' }} />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section className="section">
        <div className="container">
          <FadeIn className="mb-12">
            <span className="label block mb-4">Work</span>
            <h2 className="heading-lg">
              Featured <span className="text-pink">Projects</span>
            </h2>
          </FadeIn>

          <div className="surface-grid">
            {projects.map((project, i) => (
              <FadeIn key={i} delay={i * 100}>
                <ProjectCard {...project} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
