import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';

export const metadata = {
  metadataBase: new URL('https://www.divportfolio.com'),
  title: 'Daniel Ivanov | Video Editor & Editing Director',
  description: 'Portfolio of Daniel Ivanov, video editor and editing director with over 15 years in film, TV, commercials and VFX.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="bg-[#050505] text-neutral-200">
      <body className="bg-[#050505] text-neutral-200 antialiased selection:bg-neutral-800 selection:text-white">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}