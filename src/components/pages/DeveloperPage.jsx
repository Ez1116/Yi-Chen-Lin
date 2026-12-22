import { projects } from '../../data/projects';
import ProjectRow from '../developer/ProjectRow';
import Footer from '../layout/Footer';
import styles from './DeveloperPage.module.css';

export default function DeveloperPage({ isActive, isSlidingOut }) {
  return (
    <div
      className={[
        styles.page,
        isActive ? styles.active : '',
        isSlidingOut ? styles.slidingOut : '',
      ].join(' ')}
    >
      <div className={styles.projectsContainer}>
        <h1 className={styles.pageTitle}>Resources</h1>
        <p className={styles.pageSubtitle}>Open tools and knowledge resources</p>
        {projects.map((project) => (
          <ProjectRow key={project.id} project={project} />
        ))}
      </div>
      <Footer />
    </div>
  );
}
