import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Sidebar from '@/components/layout/Sidebar';
import TopBar from '@/components/layout/TopBar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Shopping Behavior Insights | Analytics Dashboard',
  description:
    'Interactive analytics dashboard for customer shopping behavior — Revenue, Segments, Trends & Insights built with Next.js and Recharts.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#080d1a] text-slate-100 antialiased`}>
        <div className="flex h-screen overflow-hidden">
          {/* Persistent Sidebar */}
          <Sidebar />

          {/* Main Area */}
          <div className="flex flex-1 flex-col overflow-hidden">
            <TopBar />
            <main className="flex-1 overflow-y-auto p-4 sm:p-6">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
