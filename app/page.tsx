import Image from 'next/image';
import Link from 'next/link';
import { ContactSection, SiteFooter, SiteHeader } from '@/components/site-chrome';
import { heroImage, projects } from '@/lib/portfolio';
import styles from './site.module.css';

// Layout, text, type and colours follow the HDS Wix home page (Quân chose this look on 2026-12-07);
// every photo is an HDS photo from the Portfolio HDS folder.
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
              src={aboutImage.src}
              alt={aboutImage.alt}
              width={aboutImage.width}
              height={aboutImage.height}
              sizes="(min-width: 56rem) 50vw, 100vw"
            />
          </div>
        </section>

        <div className={styles.band}>
          <Image src={bandImage.src} alt={bandImage.alt} width={bandImage.width} height={bandImage.height} sizes="100vw" />
        </div>

        <section id="projects" className={`${styles.wrap} ${styles.projects}`}>
          <h2 className={styles.display}>Our projects</h2>
          <ul className={styles.grid}>
            {projects.map((project) => {
              const cover = project.images[0];
              return (
                <li key={project.slug}>
                  <Link href={`/projects/${project.slug}`} className={styles.card}>
                    <Image
                      src={cover.src}
                      alt={cover.alt}
                      width={cover.width}
                      height={cover.height}
                      sizes="(min-width: 56rem) 50vw, 100vw"
                    />
                    <span className={styles.cardTitle}>{project.title}</span>
                    <span className={styles.cardMeta}>
                      {project.buildingType}, {project.suburb}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <ContactSection />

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
      <SiteFooter />
    </>
  );
}
