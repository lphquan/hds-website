import type { Metadata } from 'next';
import { ProjectGrid } from '@/components/project-grid';
import { ContactBand, SiteFooter, SiteHeader } from '@/components/site-chrome';
import styles from '../site.module.css';

export const metadata: Metadata = {
  title: 'Projects | Harry Design Studio',
  description: 'Duplexes, new houses and alterations and additions designed by Harry Design Studio across Sydney.',
};

// Draft: all projects, no filter yet. The filter by building type is task T6.
export default function ProjectsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className={`${styles.wrap} ${styles.projects}`}>
          <h1 className={`${styles.display} ${styles.pageTitle}`}>Our projects</h1>
          <ProjectGrid />
        </section>
        <ContactBand />
      </main>
      <SiteFooter />
    </>
  );
}
