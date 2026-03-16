'use client';

interface ProjectCardProps {
  title: string;
  category: string;
  description: string;
  highlights: string[];
  techStack: string[];
  demoUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
  comingSoon?: boolean;
}

export default function ProjectCard({
  title, category, description, highlights,
  techStack, demoUrl, githubUrl, imageUrl, comingSoon,
}: ProjectCardProps) {
  return (
    <div className="liquid-glass overflow-hidden group">
      <div className="flex flex-col lg:flex-row">
        {/* Image side */}
        <div
          className="lg:w-[55%] relative overflow-hidden"
          style={{ minHeight: '280px' }}
        >
          {comingSoon ? (
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ background: 'var(--grey-900)' }}
            >
              {/* Animated particles */}
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    width: Math.random() * 4 + 2 + 'px',
                    height: Math.random() * 4 + 2 + 'px',
                    background: 'var(--pink)',
                    left: Math.random() * 100 + '%',
                    top: Math.random() * 100 + '%',
                    opacity: Math.random() * 0.6 + 0.2,
                    animation: `float-slow ${Math.random() * 4 + 6}s ease-in-out infinite`,
                    animationDelay: Math.random() * 5 + 's',
                  }}
                />
              ))}
              <span
                className="relative z-10 px-4 py-2 rounded-full text-sm font-semibold"
                style={{
                  background: 'var(--pink-subtle)',
                  border: '1px solid rgba(255,45,120,0.3)',
                  color: 'var(--pink)',
                  fontFamily: 'var(--font-display)',
                }}
              >
                Coming Soon
              </span>
            </div>
          ) : (
            <div className="absolute inset-0 overflow-hidden">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, var(--grey-900) 0%, var(--grey-800) 100%)',
                  }}
                >
                  <div
                    className="text-6xl font-bold opacity-10"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {title[0]}
                  </div>
                </div>
              )}
              {/* Pink overlay on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,45,120,0.2) 0%, transparent 60%)',
                }}
              />
            </div>
          )}

          {/* Pink glow behind */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            style={{
              background: 'radial-gradient(circle at center, var(--pink-glow) 0%, transparent 70%)',
            }}
          />
        </div>

        {/* Content side */}
        <div className="lg:w-[45%] p-8 flex flex-col justify-center gap-5">
          <div className="flex items-center gap-3">
            <span className="label">{category}</span>
          </div>

          <h3 className="heading-md" style={{ color: 'var(--white)' }}>{title}</h3>

          <p className="text-sm leading-relaxed" style={{ color: 'var(--grey-400)' }}>
            {description}
          </p>

          {highlights.length > 0 && (
            <ul className="flex flex-col gap-2">
              {highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--grey-300)' }}>
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: 'var(--pink)' }} />
                  {h}
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <span key={tech} className="skill-pill text-xs">{tech}</span>
            ))}
          </div>

          {!comingSoon && (
            <div className="flex gap-3 mt-2">
              {demoUrl && (
                <a href={demoUrl} target="_blank" rel="noopener noreferrer" className="btn-pink text-sm py-2.5">
                  Live Demo
                </a>
              )}
              {githubUrl && (
                <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost text-sm py-2.5">
                  View Code
                </a>
              )}
            </div>
          )}

          {comingSoon && (
            <button className="btn-pink text-sm py-2.5 w-fit">Notify Me</button>
          )}
        </div>
      </div>
    </div>
  );
}