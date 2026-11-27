import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Nav from '@/components/Nav';
import { getSession } from '@/lib/auth';

const serif = Playfair_Display({ subsets: ['latin'], weight: ['400', '500'], style: ['normal', 'italic'], variable: '--font-serif' });
const sans = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-sans' });

export const metadata = { title: 'MUSEUM. Where Art Lives Beyond Time', description: 'A digital museum and art curation platform.' };
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default async function RootLayout({ children }) {
  const user = await getSession();
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <Nav user={user} />
        <main>{children}</main>
        <footer>
          <span>MUSEUM. Where art lives beyond time.</span>
          <span>Source and attribution are listed on every archive work.</span>
        </footer>
      </body>
    </html>
  );
}
