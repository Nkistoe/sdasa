import './globals.css';
import Link from 'next/link';
import { SITE } from '../lib/content';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'SDASA TOC', template: '%s | SDASA TOC' },
  description: 'SDASA TOC connects students, professionals, businesses and thought leaders through four clusters: Student, Professionals, Business and Think Tank.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-ZA">
      <body>
        <nav className="nav">
          <div className="wrap nav-row">
            <Link className="brand" href="/">
              <span className="mark">S</span>
              SDASA TOC
            </Link>
            <div className="links">
              <Link href="/#about">About</Link>
              <Link href="/#clusters">Clusters</Link>
              <Link href="/#how">How to join</Link>
              <Link href="/#contact">Talk to us</Link>
            </div>
            <a className="btn small" href={SITE.joinUrl}>Join</a>
          </div>
        </nav>
        {children}
        <footer className="footer">
          <div className="wrap footer-row">
            <span>© 2026 SDASA TOC</span>
            <a href={SITE.privacyUrl}>Privacy policy</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
