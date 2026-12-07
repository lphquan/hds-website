import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Enquire, SiteFooter, SiteHeader } from '@/components/site-chrome';
import { getProject, projects, type DemoImage } from '@/lib/demo-projects';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.filter((p) => p.hasPage).map((p) => ({ slug: p.slug }));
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

  // Lay the gallery out as: one wide image, then a pair, repeating. Drawings always go full width.
  const rows: DemoImage[][] = [];
  let wideNext = true;
  for (let i = 0; i < project.gallery.length; ) {
    const img = project.gallery[i];
    const next = project.gallery[i + 1];
    if (wideNext || img.kind === 'drawing' || !next || next.kind === 'drawing') {
      rows.push([img]);
      i += 1;
    } else {
      rows.push([img, next]);
      i += 2;
    }
    wideNext = !wideNext;
  }

  return (
    <>
      <SiteHeader solid />
      <main>
        <header className="project-head">
          <h1>{project.title}</h1>
          <dl className="facts">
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

        <div className="project-cover">
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            width={project.cover.width}
            height={project.cover.height}
            sizes="100vw"
            priority
          />
        </div>

        {project.summary && (
          <section className="project-summary" aria-label="About this project">
            <p>{project.summary}</p>
          </section>
        )}

        <section className="gallery" aria-label="Photographs">
          {rows.map((row) =>
            row.length === 2 ? (
              <div className="gallery__pair" key={row[0].src}>
                {row.map((img) => (
                  <GalleryImage key={img.src} img={img} sizes="(min-width: 48rem) 50vw, 100vw" />
                ))}
              </div>
            ) : (
              <GalleryImage key={row[0].src} img={row[0]} sizes="100vw" />
            ),
          )}
        </section>

        <nav className="project-foot" aria-label="More projects">
          <Link href="/#projects">All projects</Link>
        </nav>

        <Enquire />
      </main>
      <SiteFooter />
    </>
  );
}

function GalleryImage({ img, sizes }: { img: DemoImage; sizes: string }) {
  const isDrawing = img.kind === 'drawing';
  return (
    <figure className={isDrawing ? 'is-drawing' : undefined}>
      <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes={sizes} />
      {isDrawing && <figcaption>Massing study</figcaption>}
    </figure>
  );
}
