import type { Metadata } from 'next';
import { Syne, DM_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import CustomCursor from '@/components/CustomCursor';
import AnimatedBackground from '@/components/AnimatedBackground';

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Marcia Cole — Developer Portfolio',
  description: 'Frontend Engineer, AI Automation Specialist & Data Analyst',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`}>
      <body style={{ background: '#000', color: '#fff', margin: 0, overflowX: 'hidden' }}>
        <CustomCursor />
        <AnimatedBackground />
        <Navbar />
        <main style={{ position: 'relative', zIndex: 10 }}>
          {children}
        </main>
      </body>
    </html>
  );
}