import localFont from 'next/font/local';
import { site } from './site';
import './globals.css';

const archivo = localFont({
  src: '../public/fonts/archivo-variable.woff2',
  variable: '--sans',
  weight: '100 900',
  display: 'swap',
});
const instrument = localFont({
  src: '../public/fonts/serif-italic.woff2',
  variable: '--serif',
  style: 'italic',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(site),
  authors: [{ name: 'Devansh Agarwal', url: 'https://iambgx.in/' }],
  icons: { icon: { url: '/eye.svg', type: 'image/svg+xml' } },
};

export const viewport = { themeColor: '#f7f6ef', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={archivo.variable + ' ' + instrument.variable}
    >
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
