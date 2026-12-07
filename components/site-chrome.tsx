import Link from 'next/link';
import { studio } from '@/lib/demo-projects';

// Draft: only links to pages that exist. Services and About come in later slices.
export function SiteHeader({ solid = false }: { solid?: boolean }) {
  return (
    <header className={solid ? 'site-header site-header--solid' : 'site-header'}>
      <Link href="/" className="site-header__home" aria-label="Harry Design Studio, home">
        HDS
      </Link>
      <nav aria-label="Main">
        <ul>
          <li>
            <Link href="/#projects">Projects</Link>
          </li>
          <li>
            <Link href="/#contact">Contact</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export function Enquire() {
  return (
    <section className="enquire" id="contact" aria-label="Contact">
      <p>
        Planning a home? Call <a href={studio.phoneHref}>{studio.phoneDisplay}</a> or email{' '}
        <a href={`mailto:${studio.email}`}>{studio.email}</a>
      </p>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>
        {studio.name}, {studio.suburb}
      </p>
      <p>
        ABN {studio.abn}. BDAA accredited no. {studio.bdaa}
      </p>
      <p>
        <a href={studio.linkedin}>LinkedIn</a>
      </p>
    </footer>
  );
}
