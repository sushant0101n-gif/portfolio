
import { useState } from "react";
import projects from "../data";

function Projects() {
    const [filter, setFilter] = useState("All");
    const [selectedProject, setSelectedProject] = useState(null);

    const filters = ["All", "JavaScript", "API", "HTML"];

    const filteredProjects =
        filter === "All"
            ? projects
            : projects.filter((project) =>
                project.technologies.includes(filter)
            );

    return (
        <section className="projects-page" id="projects">
            <h1>My Projects</h1>

            <p>Here are some of the projects I have worked on.</p>

            <div className="project-filters">
                {filters.map((item) => (
                    <button
                        key={item}
                        className={filter === item ? "active-filter" : ""}
                        onClick={() => setFilter(item)}
                    >
                        {item}
                    </button>
                ))}
            </div>

            <p className="project-count">
                Showing <strong>{filteredProjects.length}</strong> projects
            </p>

            <div className="project-list">
                {filteredProjects.map((project) => (
                    <div className="project" key={project.id}>
                        <h2>{project.title}</h2>

                        <p>{project.description}</p>

                        <div className="project-tech">
                            {project.technologies.map((tech) => (
                                <span key={tech}>{tech}</span>
                            ))}
                        </div>

                        <button
                            className="project-details-btn"
                            onClick={() => setSelectedProject(project)}
                        >
                            View Details
                        </button>
                    </div>
                ))}
            </div>

            {selectedProject && (
                <div
                    className="project-modal-overlay"
                    onClick={() => setSelectedProject(null)}
                >
                    <div
                        className="project-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="modal-close"
                            onClick={() => setSelectedProject(null)}
                        >
                            ×
                        </button>

                        <h2>{selectedProject.title}</h2>

                        <p>{selectedProject.description}</p>

                        <h3>Technologies Used</h3>

                        <div className="project-tech">
                            {selectedProject.technologies.map((tech) => (
                                <span key={tech}>{tech}</span>
                            ))}
                        </div>

                        <div className="modal-buttons">
                            {selectedProject.github && (
                                <a
                                    href={selectedProject.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    GitHub Repository ↗
                                </a>
                            )}

                            <a
                                href={selectedProject.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Live Demo ↗
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

export default Projects;
