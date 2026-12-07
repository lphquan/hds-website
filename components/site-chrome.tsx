import Link from 'next/link';
import { HdsLogo } from '@/components/hds-logo';
import { studio } from '@/lib/portfolio';
import styles from '@/app/site.module.css';

// Menu per SPEC.md section 3: Projects, Services, About, Contact. The logo goes home.
export function SiteHeader() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo} aria-label="Harry Design Studio, home">
        <HdsLogo className={styles.mark} />
        <span>Harry Design Studio</span>
      </Link>
      <nav className={styles.menu} aria-label="Main">
        <ul>
          <li>
            <Link href="/projects">Projects</Link>
          </li>
          <li>
            <Link href="/services">Services</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            <Link href="/contact">Contact</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}

// Short contact band for the foot of content pages; the form itself lives on /contact.
export function ContactBand() {
  return (
    <section className={styles.contact}>
      <div className={`${styles.wrap} ${styles.contactBand}`}>
        <div>
          <h2 className={styles.display}>Contact Us</h2>
          <h3 className={styles.display}>Let&apos;s Discuss Your Project</h3>
        </div>
        <Link className={styles.buttonLight} href="/contact">
          Send an enquiry
        </Link>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div>
        <p>{studio.name}</p>
        <p>
          ABN {studio.abn}. BDAA accredited no. {studio.bdaa}
        </p>
        <p>{studio.address}</p>
      </div>
      <div>
        <p>
          <a href={studio.phoneHref}>{studio.phoneDisplay}</a>
        </p>
        <p>
          <a href={`mailto:${studio.email}`}>{studio.email}</a>
        </p>
      </div>
      <div>
        <p>
          <a href={studio.linkedin}>LinkedIn</a>
        </p>
      </div>
    </footer>
  );
}
