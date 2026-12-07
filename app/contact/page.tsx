import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact-form';
import { SiteFooter, SiteHeader } from '@/components/site-chrome';
import { studio } from '@/lib/portfolio';
import styles from '../site.module.css';

export const metadata: Metadata = {
  title: 'Contact | Harry Design Studio',
  description: 'Contact Harry Design Studio, Maroubra, Sydney.',
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className={styles.contact}>
          <div className={`${styles.wrap} ${styles.contactInner}`}>
            <div>
              <h1 className={styles.display}>Contact Us</h1>
              <h2 className={styles.display}>Let&apos;s Discuss Your Project</h2>
              <p className={styles.contactDetails}>
                <a href={studio.phoneHref}>{studio.phoneDisplay}</a>
                <br />
                <a href={`mailto:${studio.email}`}>{studio.email}</a>
                <br />
                {studio.address}
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
