import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ContactBand, SiteFooter, SiteHeader } from '@/components/site-chrome';
import { projects } from '@/lib/portfolio';
import styles from '../site.module.css';

export const metadata: Metadata = {
  title: 'About | Harry Design Studio',
  description: 'Harry Design Studio, a residential design studio in Maroubra, Sydney.',
};

const image = projects[2].images[0]; // East Hill Twins frontage

// Text moved word for word from the About Us section of the HDS Wix home page.
export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className={`${styles.wrap} ${styles.about}`}>
          <div>
            <h1 className={`${styles.display} ${styles.pageTitle}`}>About Us</h1>
            <h2 className={styles.display}>Our Approach to Architectural Design</h2>
            <p>
              Harry Design Studio is a leading architectural agency based in Sydney, dedicated to elevating the living
              spaces of Australian homeowners through quality, efficient, and cost-effective architectural and interior
              design solutions. With a rich history of collaboration with renowned design studios in Russia, Japan, and
              Australia, our agency represents a fusion of talented architects and designers who seamlessly blend
              Eastern values with Western aesthetics. We are committed to creating comprehensive creative solutions that
              reflect the owner&apos;s personality, making beautiful and quality living spaces accessible to everyone.
            </p>
            <Link className={styles.button} href="/projects">
              Our projects
            </Link>
          </div>
          <div className={styles.framed}>
            <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width: 56rem) 50vw, 100vw" priority />
          </div>
        </section>
        <ContactBand />
      </main>
      <SiteFooter />
    </>
  );
}
