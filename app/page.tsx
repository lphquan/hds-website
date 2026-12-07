import Image from 'next/image';
import Link from 'next/link';
import { ProjectGrid } from '@/components/project-grid';
import { ContactBand, SiteFooter, SiteHeader } from '@/components/site-chrome';
import { heroImage, projects } from '@/lib/portfolio';
import styles from './site.module.css';

// Layout, text, type and colours follow the HDS Wix home page (Quân chose this look on 2026-12-07).
// To keep the home page under 120 words (SPEC.md, ĐK2), the long About text, the Quick Links and the
// contact form moved to /about, /services and /contact, word for word (Quân, 2026-12-07).
const aboutImage = projects[2].images[0]; // East Hill Twins frontage
const bandImage = projects[1].images[1]; // La Casa Rose Bay, harbour view

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className={styles.hero}>
          <Image
            className={styles.heroBg}
            src={heroImage.src}
            alt=""
            width={heroImage.width}
            height={heroImage.height}
            sizes="100vw"
            priority
          />
          <div className={styles.heroPanel}>
            <h1 className={styles.display}>
              Elevating Living Spaces through creative, sustainable, and budget-optimized Design
            </h1>
            <hr />
            <p>Blending Eastern Values with Western Aesthetics</p>
            <a className={styles.button} href="#projects">
              Explore Our Portfolio
            </a>
          </div>
        </section>

        <section id="projects" className={`${styles.wrap} ${styles.projects}`}>
          <h2 className={styles.display}>Our projects</h2>
          <ProjectGrid />
        </section>

        <div className={styles.band}>
          <Image src={bandImage.src} alt={bandImage.alt} width={bandImage.width} height={bandImage.height} sizes="100vw" />
        </div>

        <section className={`${styles.wrap} ${styles.about}`}>
          <div>
            <h2 className={styles.display}>About Us</h2>
            <h3 className={styles.display}>Our Approach to Architectural Design</h3>
            <Link className={styles.button} href="/about">
              Read more
            </Link>
          </div>
          <div className={styles.framed}>
            <Image
              src={aboutImage.src}
              alt={aboutImage.alt}
              width={aboutImage.width}
              height={aboutImage.height}
              sizes="(min-width: 56rem) 50vw, 100vw"
            />
          </div>
        </section>

        <ContactBand />
      </main>
      <SiteFooter />
    </>
  );
}
