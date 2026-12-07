import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/lib/portfolio';
import styles from '@/app/site.module.css';

export function ProjectGrid() {
  return (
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
  );
}
