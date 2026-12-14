import ProjectCard from './ProjectCard';

function ProjectList({ projects, searchQuery, onDeleteProject }) {
  if (projects.length === 0) {
    return <p className="empty-state">No projects found matching "{searchQuery}".</p>;
  }

  return (
    <section className="project-grid" aria-label="Portfolio Projects">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onDelete={() => onDeleteProject(project.id)}
        />
      ))}
    </section>
  );
}

export default ProjectList;