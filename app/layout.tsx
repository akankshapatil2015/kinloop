import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import { Toaster } from 'sonner';
import { site } from '@/lib/site';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  // Each step sets its own title, which Next.js reads out on navigation.
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <body className={poppins.variable}>
        <main className='app-shell'>{children}</main>
        {/* At the bottom, so a message never covers the heading of the next step. */}
        <Toaster theme='dark' richColors position='bottom-center' />
      </body>
    </html>
  );
}
