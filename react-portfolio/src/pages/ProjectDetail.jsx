
import { Link, useParams } from "react-router-dom";
import projects from "../data";

function ProjectDetail() {
    const { id } = useParams();

    const project = projects.find((item) => item.id === id);

    if (!project) {
        return (
            <section className="project-detail">
                <h1>Project Not Found</h1>
                <Link to="/projects">Back to Projects</Link>
            </section>
        );
    }

    return (
        <section className="project-detail">
            <h1>{project.title}</h1>

            <p>{project.description}</p>

            <h2>Technologies Used</h2>

            <div className="project-tech">
                {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                ))}
            </div>

            <div className="project-links">
                {project.github && (
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn"
                    >
                        GitHub Repository ↗
                    </a>
                )}

                <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                >
                    Live Demo ↗
                </a>
            </div>

            <Link to="/projects" className="back-link">
                ← Back to Projects
            </Link>
        </section>
    );
}

export default ProjectDetail;
