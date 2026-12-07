import type { Metadata } from 'next';
import { ContactBand, SiteFooter, SiteHeader } from '@/components/site-chrome';
import styles from '../site.module.css';

export const metadata: Metadata = {
  title: 'Services | Harry Design Studio',
  description: 'Residential design and building permit applications (DA/CC) across Sydney.',
};

// Text moved word for word from the Quick Links section of the HDS Wix home page.
export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className={`${styles.wrap} ${styles.quick}`}>
          <h1 className={`${styles.display} ${styles.pageTitle}`}>Services</h1>
          <div className={styles.cols}>
            <div>
              <h2 className={styles.display}>Institutional Projects</h2>
              <h3>Functional &amp; Purposeful Designs</h3>
              <p>
                Our institutional projects are meticulously crafted to fulfill user needs, ensuring functionality and
                purpose in every architectural element.
              </p>
            </div>
            <div>
              <h2 className={styles.display}>Portfolio</h2>
              <h3>Residential Designs</h3>
              <p>
                Experience modern living concepts harmonizing with the environment, focusing on comfort and style in our
                residential projects.
              </p>
            </div>
            <div>
              <h2 className={styles.display}>Building permit application</h2>
              <h3>(DA/CC) in the Greenfield area, Sydney, Australia</h3>
              <p>
                We specialize in modern architectural and interior design, particularly building permit applications
                (DA/CC) in Sydney, Australia, to meet the needs of homeowners who want to renovate their living spaces
                legally and aesthetically with the goal of not just creating drawings but transforming dreams of perfect,
                cost-optimized living spaces into reality.
              </p>
            </div>
          </div>
        </section>
        <ContactBand />
      </main>
      <SiteFooter />
    </>
  );
}
