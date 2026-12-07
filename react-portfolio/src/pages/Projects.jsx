
import { useState } from "react";
import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import projects from "../data";

function Projects() {
    const [filter, setFilter] = useState("All");

    // Fetch GitHub repositories
    const {
        data: repos,
        loading,
        error
    } = useFetch(
        "https://api.github.com/users/sushant0101n-gif/repos?sort=updated&per_page=100"
    );

    // Fetch featured projects from Node.js
    const {
        data: apiProjects,
        loading: apiLoading,
        error: apiError
    } = useFetch(
        "https://week14-2-node-server.onrender.com/projects"
    );

    if (loading || apiLoading) {
        return (
            <section className="projects-page">
                <h1>Loading Projects...</h1>
            </section>
        );
    }

    if (error) {
        return (
            <section className="projects-page">
                <h1>Error Loading GitHub Projects</h1>
                <p>{error}</p>
            </section>
        );
    }

    const languages = [
        "All",
        ...new Set(repos.map((repo) => repo.language).filter(Boolean))
    ];

    const filteredRepos = filter === "All"
        ? repos
        : repos.filter((repo) => repo.language === filter);

    return (
        <section className="projects-page" id="projects">
            <h1>My Projects</h1>
            <p>Explore my featured projects and GitHub repositories.</p>

            <h2>Featured Projects</h2>

            {apiError ? (
                <p>Unable to load featured projects from Node.js.</p>
            ) : (
                <div className="project-list">
                    {apiProjects && apiProjects.map((project) => (
                        <div className="project" key={project.id}>
                            <h2>{project.title}</h2>

                            <p>{project.description}</p>

                            <div className="project-tech">
                                {project.technologies.map((tech) => (
                                    <span key={tech}>{tech}</span>
                                ))}
                            </div>

                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn"
                            >
                                GitHub
                            </a>
                        </div>
                    ))}
                </div>
            )}

            <h2>My GitHub Repositories</h2>
            <p>Explore my repositories directly from GitHub.</p>

            <div className="project-filters">
                {languages.map((language) => (
                    <button
                        key={language}
                        className={filter === language ? "active-filter" : ""}
                        onClick={() => setFilter(language)}
                    >
                        {language}
                    </button>
                ))}
            </div>

            <p className="project-count">
                Showing <strong>{filteredRepos.length}</strong> repositories
            </p>

            <div className="project-list">
                {filteredRepos.map((repo) => {
                    const oldProject = projects.find(
                        (project) =>
                            project.github.endsWith(repo.name)
                    );

                    return (
                        <div className="project" key={repo.id}>
                            <h2>{repo.name}</h2>

                            <p>
                                {repo.description || "No description available."}
                            </p>

                            <div className="project-tech">
                                <span>{repo.language || "Other"}</span>
                                <span>Stars: {repo.stargazers_count}</span>
                                <span>Forks: {repo.forks_count}</span>
                            </div>

                            <Link
                                to={`/projects/${repo.name}`}
                                className="project-details-btn"
                            >
                                View Details
                            </Link>

                            {oldProject && oldProject.demo && (
                                <a
                                    href={oldProject.demo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn"
                                >
                                    Live Demo
                                </a>
                            )}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export default Projects;
