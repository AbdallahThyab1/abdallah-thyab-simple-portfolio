import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
export const metadata: Metadata = {
  metadataBase: new URL('https://abdallahthyab.netlify.app'),
  title: 'Abdallah Thyab — Software & Computer Systems Engineering',
  description: 'Abdallah Thyab, Computer Systems Engineering student at AAUP. Mobile applications, backend development, databases, AI integration and software projects.',
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: '/', title: 'Abdallah Thyab — Software & Computer Systems Engineering', description: 'Selected projects, technical skills and engineering experience.' },
};
export const viewport: Viewport = { colorScheme: 'dark', themeColor: '#0a0c10' };
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
