import localFont from 'next/font/local';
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

const title = 'ShadowLog is discontinued';
const description =
  'Development has ended. Learn about the former Windows and Android project, what it recorded and where to find device removal help.';

export const metadata = {
  metadataBase: new URL('https://shadowlog.iambgx.in'),
  title: { default: title, template: '%s · ShadowLog' },
  description,
  authors: [{ name: 'Devansh Agarwal', url: 'https://iambgx.in' }],
  openGraph: { type: 'website', title, description, siteName: 'ShadowLog' },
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
