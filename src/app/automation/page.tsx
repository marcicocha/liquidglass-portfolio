'use client';
import FadeIn from '@/components/FadeIn';
import ProjectCard from '@/components/ProjectCard';
import { Calendar, Zap } from 'lucide-react';
import Link from 'next/link';

const skills = [
  'n8n', 'Zapier', 'Make', 'Voiceflow', 'Vapi', 'Chatbase', 'REST APIs', 'Webhooks',
  'AI Agents', 'RAG Pipeline', 'Workflow Design', 'Error Handling',
  'Scalability', 'OpenAI', 'Git', 'Agile/Scrum',
];

const experience = [
  {
    company: 'Independent Automation Practice',
    role: 'AI Automation Specialist',
    period: 'Recent Focus',
    current: true,
    highlights: [
      'Design and implementation of workflow automations using n8n, Zapier, and Make.',
      'Integration of APIs, webhooks, and third-party services to streamline business operations.',
      'Automation of content pipelines and payment-related workflows.',
      'Strong focus on reliability, error handling, and scalability.',
    ],
  },
//   {
//     company: 'Frontend & Product Teams',
//     role: 'Automation-minded Developer',
//     period: 'Alongside product roles',
//     current: false,
//     highlights: [
//       'Brought an automation mindset into frontend and product work to reduce manual overhead.',
//       'Supported process improvement by connecting tools and improving team workflows.',
//       'Applied structured thinking to scalable systems, operational efficiency, and maintainable delivery.',
//     ],
//   },
];

const projects = [
  {
    title: 'Workflow Automation Systems',
    category: 'AI Automation',
    description: 'Automation systems built to reduce repetitive work, connect tools, and keep business operations moving with less manual effort.',
    highlights: [
      'Built with n8n, Zapier, and Make.',
      'Connected REST APIs, webhooks, and third-party tools.',
      'Focused on robustness, maintainability, and operational efficiency.',
    ],
    techStack: ['n8n', 'Zapier', 'Make', 'REST APIs', 'Webhooks'],
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'Content Pipeline Automation',
    category: 'Digital Operations',
    description: 'Workflow design for content-related processes where automation improves consistency, turnaround time, and operational efficiency.',
    highlights: [
      'Reduced repetitive manual steps in recurring workflows.',
      'Connected tools through APIs and event-based automation.',
      'Designed for practical business use and long-term reliability.',
    ],
    techStack: ['Make', 'Zapier', 'Webhooks', 'Third-Party Services'],
    demoUrl: '#',
    githubUrl: '#',
  },
  {
    title: 'AI-Enhanced Automation Flows',
    category: 'AI Agent',
    description: 'Automation flows that incorporate AI agents and retrieval-based patterns where intelligent decision support adds value to business processes.',
    highlights: [
      'Applied AI agents and RAG pipeline concepts to workflow design.',
      'Used automation to support smarter routing and system coordination.',
      'Balanced innovation with practical reliability and clear process control.',
    ],
    techStack: ['AI Agents', 'RAG Pipeline', 'REST APIs', 'Workflow Design'],
    demoUrl: '#',
    githubUrl: '#',
  },
];

export default function AutomationPage() {
  return (
    <div className="page-shell">
      <section className="container">
        <div className="page-hero">
          <div className="page-hero-inner">
            <FadeIn>
              <nav className="page-breadcrumb">
                <Link href="/" className="transition-colors hover:text-white">Home</Link>
                <span>/</span>
                <span style={{ color: 'var(--pink)' }}>Automation</span>
              </nav>
            </FadeIn>

            <FadeIn delay={100} className="mb-4">
              <span className="label block">Specialisation</span>
            </FadeIn>

            <FadeIn delay={200} className="mb-6">
              <h1 className="heading-xl">
                AI Automation<br />
                <span className="text-pink">Specialist</span>
              </h1>
            </FadeIn>

            <FadeIn delay={300}>
              <p className="page-intro">
                I design workflow automations that integrate APIs, streamline operations,
                reduce manual overhead, and bring reliability to day-to-day business processes.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section className="section-sm">
        <div className="container">
          <FadeIn className="mb-8">
            <span className="label block">Tools & Technologies</span>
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
                <div className="liquid-glass p-8">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center"
                          style={{ background: 'var(--pink-subtle)', border: '1px solid rgba(255,45,120,0.2)' }}
                        >
                          <Zap size={14} style={{ color: 'var(--pink)' }} />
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
