import Image from 'next/image';
import Link from 'next/link';
import { Enquire, SiteFooter, SiteHeader } from '@/components/site-chrome';
import { heroImage, projects, type DemoProject } from '@/lib/demo-projects';

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero" aria-label="Featured project">
          <Image
            className="hero__image"
            src={heroImage.src}
            alt={heroImage.alt}
            width={heroImage.width}
            height={heroImage.height}
            sizes="100vw"
            priority
          />
          <h1 className="hero__wordmark">Harry Design Studio</h1>
          <p className="hero__caption">Park View Summer Duet, Ryde</p>
        </section>

        <section className="statement" aria-label="About the studio">
          <p>Houses, duplexes and renovations across Sydney, designed and taken through council.</p>
        </section>

        <section className="work" id="projects" aria-labelledby="projects-title">
          <h2 id="projects-title" className="visually-hidden">
            Projects
          </h2>
          <ul className="work__grid">
            {projects.map((project) => (
              <li key={project.slug}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </section>

        <Enquire />
      </main>
      <SiteFooter />
    </>
  );
}

function ProjectCard({ project }: { project: DemoProject }) {
  const isDrawing = project.cover.kind === 'drawing';
  const body = (
    <>
      <div className={isDrawing ? 'card__frame card__frame--drawing' : 'card__frame'}>
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          width={project.cover.width}
          height={project.cover.height}
          sizes="(min-width: 48rem) 50vw, 100vw"
        />
        {isDrawing && <span className="tag">Concept drawing</span>}
      </div>
      <h3 className="card__title">{project.title}</h3>
      <p className="card__meta">
        {project.suburb}, {project.buildingType.toLowerCase()}
      </p>
    </>
  );

  return project.hasPage ? (
    <Link className="card" href={`/projects/${project.slug}`}>
      {body}
    </Link>
  ) : (
    <div className="card">{body}</div>
  );
}
