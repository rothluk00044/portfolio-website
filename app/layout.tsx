import type { Metadata } from 'next';
import './style.css';

export const metadata: Metadata = {
  title: 'Luke Roth | Software Engineer',
  description: 'Software engineer building practical tools for complex systems, from enterprise automation to AI-powered applications.',
  openGraph: { title: 'Luke Roth | Software Engineer', description: 'Selected work in software engineering, automation, and applied AI.', type: 'website' },
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
