function ProjectCard({ title, description, image, demoLink, repoLink, tech }) {
  return (
    <div className="project-card">
      <img src={image} alt={title} className="project-image" />
      <h3>{title}</h3>
      <p>{description}</p>
      <p className="project-tech"><strong>Tecnologías:</strong> {tech}</p>
      <div className="project-links">
        <a href={demoLink} target="_blank" rel="noopener noreferrer" className="btn">
          Ver Demo
        </a>
        <a href={repoLink} target="_blank" rel="noopener noreferrer" className="btn">
          Ver Código
        </a>
      </div>
    </div>
  );
}

export default ProjectCard;