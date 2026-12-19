import { doctoralPublications, mastersPublications } from '../../data/publications';
import PublicationCard from '../publications/PublicationCard';
import Footer from '../layout/Footer';
import styles from './PublicationsPage.module.css';

const sections = [
  { heading: 'Doctoral Research', items: doctoralPublications },
  { heading: "Master's Research", items: mastersPublications },
];

export default function PublicationsPage({ isActive, isSlidingOut }) {
  let index = 0;

  return (
    <div
      className={[
        styles.page,
        isActive ? styles.active : '',
        isSlidingOut ? styles.slidingOut : '',
      ].join(' ')}
    >
      <div className={styles.contentContainer}>
        <h1 className={styles.pageTitle}>Publications</h1>
        <p className={styles.pageSubtitle}>
          Peer-reviewed research in science and environmental education
        </p>
        {sections.map(({ heading, items }) => (
          <section key={heading} className={styles.section}>
            <h2 className={styles.sectionHeading}>{heading}</h2>
            {items.map((pub) => (
              <PublicationCard key={pub.id} pub={pub} index={index++} />
            ))}
          </section>
        ))}
      </div>
      <Footer />
    </div>
  );
}
