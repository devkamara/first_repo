import styles from './ProjectCard.module.css';

export default function ProjectCard({ project, onDelete }) {
  return (
    <article className={styles.card}>
      <button
        type="button"
        className={styles.deleteButton}
        onClick={onDelete}
        aria-label={`Delete ${project.title}`}
      >
        <span aria-hidden="true" />
      </button>
      <div className={styles.body}>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </article>
  );
}