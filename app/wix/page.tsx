import type { Metadata } from 'next';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import { WixContactForm } from '@/components/wix-contact-form';
import { studio } from '@/lib/demo-projects';
import styles from './wix.module.css';

// Same layout, text, type and colours as the Wix home page; every photo replaced with a real HDS photo.
// Futura (used on Wix) is not free to self-host, so Jost stands in as the closest geometric sans.
const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '500'],
  variable: '--font-wix-display',
  display: 'swap',
});
const body = Jost({ subsets: ['latin'], weight: ['400'], variable: '--font-wix-body', display: 'swap' });

export const metadata: Metadata = {
  title: 'Home | Harry Design Studio',
  robots: { index: false, follow: false },
};

const grid = [
  { src: '/demo/la-casa-5.jpg', w: 1308, h: 872, title: 'La Casa Rose Bay', alt: 'Pool and rear terrace of a Coastal Spanish house' },
  { src: '/demo/east-hill-2.jpg', w: 1908, h: 1272, title: 'East Hill Twins', alt: 'Covered alfresco with outdoor kitchen, looking over pool and garden' },
  { src: '/demo/barley-2.jpg', w: 1416, h: 944, title: 'Barley Twist House', alt: 'Brick verandah with a barley twist column and arched opening' },
  { src: '/demo/park-view-2.jpg', w: 1974, h: 1310, title: 'Park View Summer Duet', alt: 'Double-height living room with linear fireplace' },
  { src: '/demo/la-casa-6.jpg', w: 872, h: 872, title: 'La Casa Rose Bay', alt: 'White kitchen with marble benchtops' },
  { src: '/demo/barley-1.jpg', w: 1416, h: 944, title: 'Barley Twist House', alt: 'Brick bungalow behind terraced lawns' },
];

export default function WixRecreationPage() {
  return (
    <div className={`${styles.page} ${display.variable} ${body.variable}`}>
      <header className={styles.header}>
        <Link href="/wix" className={styles.logo} aria-label="Harry Design Studio, home">
          HDS
        </Link>
        <nav className={styles.menu} aria-label="Main">
          <ul>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#projects">Projects</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        <section className={styles.hero}>
          <Image
            className={styles.heroBg}
            src="/demo/east-hill-1.jpg"
            alt=""
            width={1308}
            height={872}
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

        <section id="about" className={`${styles.wrap} ${styles.about}`}>
          <div>
            <h2 className={styles.display}>About Us</h2>
            <h3 className={styles.display}>Our Approach to Architectural Design</h3>
            <p>
              Harry Design Studio is a leading architectural agency based in Sydney, dedicated to elevating the living
              spaces of Australian homeowners through quality, efficient, and cost-effective architectural and interior
              design solutions. With a rich history of collaboration with renowned design studios in Russia, Japan, and
              Australia, our agency represents a fusion of talented architects and designers who seamlessly blend
              Eastern values with Western aesthetics. We are committed to creating comprehensive creative solutions that
              reflect the owner&apos;s personality, making beautiful and quality living spaces accessible to everyone.
            </p>
            <a className={styles.button} href="#projects">
              Our projects
            </a>
          </div>
          <div className={styles.framed}>
            <Image
              src="/demo/park-view-1.jpg"
              alt="Two-storey white rendered duplex at dusk, Ryde"
              width={2400}
              height={1602}
              sizes="(min-width: 56rem) 50vw, 100vw"
            />
          </div>
        </section>

        <div className={styles.band}>
          <Image
            src="/demo/la-casa-3.jpg"
            alt="View across Rose Bay to the Sydney Harbour Bridge"
            width={1308}
            height={872}
            sizes="100vw"
          />
        </div>

        <section id="projects" className={`${styles.wrap} ${styles.projects}`}>
          <h2 className={styles.display}>Our projects</h2>
          <ul className={styles.grid}>
            {grid.map((item) => (
              <li key={item.src}>
                <figure>
                  <Image src={item.src} alt={item.alt} width={item.w} height={item.h} sizes="(min-width: 56rem) 33vw, 100vw" />
                  <figcaption>{item.title}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className={styles.contact}>
          <div className={`${styles.wrap} ${styles.contactInner}`}>
            <div>
              <h2 className={styles.display}>Contact Us</h2>
              <h3 className={styles.display}>Let&apos;s Discuss Your Project</h3>
            </div>
            <WixContactForm />
          </div>
        </section>

        <section className={`${styles.wrap} ${styles.quick}`}>
          <h2 className={styles.display}>Quick Links</h2>
          <div className={styles.cols}>
            <div>
              <h3 className={styles.display}>Institutional Projects</h3>
              <h4>Functional &amp; Purposeful Designs</h4>
              <p>
                Our institutional projects are meticulously crafted to fulfill user needs, ensuring functionality and
                purpose in every architectural element.
              </p>
            </div>
            <div>
              <h3 className={styles.display}>Portfolio</h3>
              <h4>Residential Designs</h4>
              <p>
                Experience modern living concepts harmonizing with the environment, focusing on comfort and style in our
                residential projects.
              </p>
            </div>
            <div>
              <h3 className={styles.display}>Building permit application</h3>
              <h4>(DA/CC) in the Greenfield area, Sydney, Australia</h4>
              <p>
                We specialize in modern architectural and interior design, particularly building permit applications
                (DA/CC) in Sydney, Australia, to meet the needs of homeowners who want to renovate their living spaces
                legally and aesthetically with the goal of not just creating drawings but transforming dreams of perfect,
                cost-optimized living spaces into reality.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div>
          <p>{studio.name}</p>
          <p>
            ABN {studio.abn}. BDAA accredited no. {studio.bdaa}
          </p>
          <p>2 Chichester St, Maroubra NSW 2035</p>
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
    </div>
  );
}
