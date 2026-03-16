'use client';
import { useState } from 'react';
import FadeIn from '@/components/FadeIn';
import { ArrowLeft, BarChart2, TrendingUp, Database } from 'lucide-react';
import Link from 'next/link';

export default function DataPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">

      {/* Animated data point background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Floating data particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              background: i % 3 === 0 ? 'var(--pink)' : 'rgba(255,255,255,0.15)',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animation: `float-slow ${Math.random() * 6 + 8}s ease-in-out infinite`,
              animationDelay: `-${Math.random() * 8}s`,
            }}
          />
        ))}

        {/* Graph lines */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
          {[...Array(6)].map((_, i) => (
            <g key={i}>
              <line
                x1={`${i * 20}%`} y1="100%"
                x2={`${i * 20 + 10}%`} y2="40%"
                stroke="white" strokeWidth="1"
              />
              <line
                x1={`${i * 20 + 10}%`} y1="40%"
                x2={`${i * 20 + 20}%`} y2="65%"
                stroke="white" strokeWidth="1"
              />
            </g>
          ))}
        </svg>

        {/* Pink glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
          style={{
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle, rgba(255,45,120,0.08) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
      </div>

      <div className="container relative z-10 text-center max-w-2xl py-32">
        <FadeIn>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm mb-16 transition-colors"
            style={{ color: 'var(--grey-500)', fontFamily: 'var(--font-display)' }}
          >
            <ArrowLeft size={14} />
            Back to Home
          </Link>
        </FadeIn>

        {/* Icon cluster */}
        <FadeIn delay={100}>
          <div className="flex justify-center gap-4 mb-10">
            {[BarChart2, TrendingUp, Database].map((Icon, i) => (
              <div
                key={i}
                className="glass w-12 h-12 rounded-xl flex items-center justify-center"
                style={{
                  border: i === 1 ? '1px solid rgba(255,45,120,0.3)' : undefined,
                  color: i === 1 ? 'var(--pink)' : 'var(--grey-500)',
                  animationDelay: `${i * 0.2}s`,
                }}
              >
                <Icon size={20} />
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          <h1 className="heading-xl mb-6">
            <span style={{ color: 'var(--grey-300)' }}>Coming</span><br />
            <span className="text-pink">Soon</span>
          </h1>
        </FadeIn>

        <FadeIn delay={300}>
          <p className="text-lg mb-4" style={{ color: 'var(--grey-400)' }}>
            Data Analyst
          </p>
          <p className="mb-12" style={{ color: 'var(--grey-500)', fontSize: '15px' }}>
            My data science portfolio is currently in the works. I'm curating case studies,
            visualisations, and analysis projects that showcase my analytical thinking.
            Stay tuned.
          </p>
        </FadeIn>

        {/* Progress bar */}
        <FadeIn delay={400}>
          <div className="mb-12">
            <div className="flex justify-between text-xs mb-2" style={{ color: 'var(--grey-500)', fontFamily: 'var(--font-display)' }}>
              <span>Progress</span>
              <span style={{ color: 'var(--pink)' }}>68%</span>
            </div>
            <div
              className="w-full h-1 rounded-full overflow-hidden"
              style={{ background: 'var(--grey-800)' }}
            >
              <div
                className="h-full rounded-full relative overflow-hidden"
                style={{
                  width: '68%',
                  background: 'var(--pink)',
                  boxShadow: '0 0 12px var(--pink)',
                }}
              >
                {/* Shimmer */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
                    animation: 'shimmer 2s ease-in-out infinite',
                    backgroundSize: '200% 100%',
                  }}
                />
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Email subscribe */}
        <FadeIn delay={500}>
          {submitted ? (
            <div
              className="glass px-6 py-4 rounded-xl inline-flex items-center gap-2"
              style={{ border: '1px solid rgba(255,45,120,0.3)', color: 'var(--pink)' }}
            >
              <span className="text-sm" style={{ fontFamily: 'var(--font-display)' }}>
                ✓ You'll be the first to know!
              </span>
            </div>
          ) : (
            <div className="flex gap-3 max-w-sm mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 px-4 py-3 rounded-xl text-sm outline-none transition-all"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--white)',
                  fontFamily: 'var(--font-body)',
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--pink)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}
              />
              <button
                className="btn-pink px-4 py-3 text-sm whitespace-nowrap"
                onClick={() => email && setSubmitted(true)}
              >
                Notify Me
              </button>
            </div>
          )}
          <p className="text-xs mt-3" style={{ color: 'var(--grey-600)' }}>
            No spam, ever. Unsubscribe anytime.
          </p>
        </FadeIn>
      </div>
    </div>
  );
}