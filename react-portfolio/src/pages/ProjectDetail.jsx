
import { Link, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";

function ProjectDetail() {
    const { id } = useParams();

    const { data: repo, loading, error } = useFetch(
        `https://api.github.com/repos/sushant0101n-gif/${id}`
    );

    const { data: commits, loading: commitsLoading } = useFetch(
        `https://api.github.com/repos/sushant0101n-gif/${id}/commits?per_page=3`
    );

    if (loading) {
        return (
            <section className="project-detail">
                <h1>Loading Repository...</h1>
            </section>
        );
    }

    if (error || !repo) {
        return (
            <section className="project-detail">
                <h1>Project Not Found</h1>
                <Link to="/projects">Back to Projects</Link>
            </section>
        );
    }

    return (
        <section className="project-detail">
            <h1>{repo.name}</h1>

            <p>
                {repo.description || "No description available."}
            </p>

            <h2>Repository Information</h2>

            <div className="project-tech">
                <span>Language: {repo.language || "Other"}</span>
                <span>Stars: {repo.stargazers_count}</span>
                <span>Forks: {repo.forks_count}</span>
                <span>Open Issues: {repo.open_issues_count}</span>
            </div>

            <div className="project-links">
                <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                >
                    View GitHub Repository
                </a>
            </div>

            <h2>Latest 3 Commits</h2>

            {commitsLoading ? (
                <p>Loading commits...</p>
            ) : commits && commits.length > 0 ? (
                <div className="project-list">
                    {commits.map((commit) => (
                        <div className="project" key={commit.sha}>
                            <h3>
                                {commit.commit.message.split("\n")[0]}
                            </h3>

                            <p>
                                Author:{" "}
                                {commit.commit.author?.name || "Unknown"}
                            </p>

                            <p>
                                Date:{" "}
                                {new Date(
                                    commit.commit.author?.date
                                ).toLocaleDateString()}
                            </p>

                            <a
                                href={commit.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                View Commit
                            </a>
                        </div>
                    ))}
                </div>
            ) : (
                <p>No commits found.</p>
            )}

            <Link to="/projects" className="back-link">
                Back to Projects
            </Link>
        </section>
    );
}

export default ProjectDetail;
