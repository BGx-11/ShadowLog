import Link from 'next/link';
import Image from 'next/image';
import { Arrow } from './Marks';

export default function Footer() {
  return (
    <footer className="wrap footer">
      <p className="footer-notice">
        ShadowLog and this guide come as is, without support or warranty. You’re responsible for
        your actions. The developer disclaims liability to the fullest extent permitted by law.{' '}
        <Link href="/terms#liability">Read the liability notice</Link>.
      </p>
      <div className="footer-inner">
        <a className="author" href="https://iambgx.in">
          <Image src="/bgx.svg" width="36" height="36" alt="" loading="eager" unoptimized />
          Devansh Agarwal
          <Arrow />
        </a>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <a href="#top">
          Back to top <Arrow direction="up" />
        </a>
      </div>
    </footer>
  );
}
