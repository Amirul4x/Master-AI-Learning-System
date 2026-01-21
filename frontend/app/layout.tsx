import type { Metadata } from 'next';
import { Poppins, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingAIButton from '@/components/FloatingAIButton';
import { Providers } from './providers';

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Mandarin Master - Learn Chinese with AI',
  description:
    'Master Chinese (Mandarin) with AI-powered lessons, interactive practice, and personalized learning. HSK 1-4 curriculum for international students.',
  keywords: [
    'Chinese learning',
    'Mandarin',
    'HSK',
    'AI tutor',
    'language learning',
    'Chinese for beginners',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-white flex flex-col font-sans antialiased">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingAIButton />
        </Providers>
      </body>
    </html>
  );
}
