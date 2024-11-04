import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { DashboardProvider } from '@/context/DashboardContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Metric Glance - Admin Dashboard',
  description: 'A minimal admin dashboard for tracking key business metrics at a glance',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <DashboardProvider>
          <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
            <Sidebar />
            <div className="lg:pl-64">
              <Header />
              <main className="p-6">
                {children}
              </main>
            </div>
          </div>
        </DashboardProvider>
      </body>
    </html>
  );
}
