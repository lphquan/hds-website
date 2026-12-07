import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ContactSection, SiteFooter, SiteHeader } from '@/components/site-chrome';
import { getProject, projects, type ProjectImage } from '@/lib/portfolio';
import styles from '../../site.module.css';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: `${project.title} | Harry Design Studio`,
    description: `${project.buildingType} in ${project.suburb}, Sydney, by Harry Design Studio.`,
  };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const [cover, ...gallery] = project.images;
  const allRenders = project.images.every((i) => i.kind === 'render');

  return (
    <>
      <SiteHeader />
      <main>
        <header className={`${styles.wrap} ${styles.projectHead}`}>
          <h1 className={styles.display}>{project.title}</h1>
          <dl className={styles.facts}>
            <div>
              <dt>Suburb</dt>
              <dd>{project.suburb}</dd>
            </div>
            <div>
              <dt>Type</dt>
              <dd>{project.buildingType}</dd>
            </div>
            {project.year && (
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
            )}
          </dl>
        </header>

        <div className={styles.projectCover}>
          <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} sizes="100vw" priority />
        </div>

        {(project.summary || allRenders) && (
          <section className={`${styles.wrap} ${styles.projectSummary}`} aria-label="About this project">
            {project.summary && <p>{project.summary}</p>}
            {allRenders && <p className={styles.note}>Images on this page are design renders.</p>}
          </section>
        )}

        <section className={`${styles.wrap} ${styles.gallery}`} aria-label="Images">
          {gallery.map((image) => (
            <GalleryImage key={image.src} image={image} />
          ))}
        </section>

        <nav className={`${styles.wrap} ${styles.projectFoot}`} aria-label="More projects">
          <Link className={styles.button} href="/#projects">
            All projects
          </Link>
        </nav>

        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}

function GalleryImage({ image }: { image: ProjectImage }) {
  return (
    <figure>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="(min-width: 48rem) 50vw, 100vw"
      />
    </figure>
  );
}
