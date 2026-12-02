import localFont from 'next/font/local';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Motion from '../components/Motion';
import './globals.css';

const gilda = localFont({
  src: '../public/fonts/gilda-display.woff2',
  display: 'swap',
  weight: '400',
  style: 'normal',
  variable: '--font-gilda',
  preload: true,
});

export const metadata = {
  metadataBase: new URL('https://latribubali.id'),
  title: { default: 'La Tribu Bali | The art of movement', template: '%s | La Tribu Bali' },
  description: 'Yoga, dance, movement, workshops and teacher training in Uluwatu, Bali.',
  openGraph: {
    title: 'La Tribu Bali | The art of movement',
    description: 'A playground for movement, creativity and community in Uluwatu.',
    type: 'website',
    locale: 'en_US',
    siteName: 'La Tribu Bali',
    images: [{ url: '/images/yoga-class-1600.webp', width: 1600, height: 1145, alt: 'Yoga practice inside La Tribu’s arched shala' }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={gilda.variable}>
      <body>
        <a className="skip-link" href="#content">Skip to content</a>
        <Header />
        <main id="content">{children}</main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
