import styles from './ProjectRow.module.css';

export default function ProjectRow({ project }) {
  return (
    <article className={styles.row}>
      <img src={project.image} alt={project.imageAlt} className={styles.image} />
      <div>
        <h2 className={styles.title}>{project.title}</h2>
        <p className={styles.subtitle}>{project.subtitle}</p>
        <p className={styles.description}>{project.description}</p>
        <a href={project.link} target="_blank" rel="noopener noreferrer" className={styles.link}>
          {project.linkText}
        </a>
      </div>
    </article>
  );
}
