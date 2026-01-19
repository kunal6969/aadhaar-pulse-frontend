import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SimulationProvider } from '@/contexts/SimulationContext';
import { QueryProvider } from '@/contexts/QueryProvider';
import { ToastProvider } from '@/components/ui/Toast';
import { Sidebar } from '@/components/Sidebar';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'Aadhaar Pulse Simulator',
  description: 'Time-traveling analytics platform for India\'s Aadhaar enrollment data',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-[#030712] text-slate-100 antialiased">
        <QueryProvider>
          <SimulationProvider>
            <ToastProvider>
              <div className="flex min-h-screen">
                <Sidebar />
                <main className="flex-1 lg:pl-0">
                  {children}
                </main>
              </div>
            </ToastProvider>
          </SimulationProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
