
import { useEffect, useState } from "react";

function GitHub() {
    const [user, setUser] = useState(null);
    const [repos, setRepos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function getGitHubData() {
            try {
                const userResponse = await fetch(
                    "https://api.github.com/users/sushant0101n-gif"
                );

                if (!userResponse.ok) {
                    throw new Error("Could not load GitHub profile.");
                }

                const userData = await userResponse.json();
                setUser(userData);

                const repoResponse = await fetch(
                    "https://api.github.com/users/sushant0101n-gif/repos?sort=updated&per_page=6"
                );

                if (!repoResponse.ok) {
                    throw new Error("Could not load repositories.");
                }

                const repoData = await repoResponse.json();
                setRepos(repoData);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        getGitHubData();
    }, []);

    if (loading) {
        return (
            <section id="github">
                <h2>Loading GitHub...</h2>
            </section>
        );
    }

    if (error) {
        return (
            <section id="github">
                <p>{error}</p>
            </section>
        );
    }

    return (
        <section id="github">
            <h2>My GitHub</h2>

            <p className="github-intro">
                Explore my GitHub profile and latest projects.
            </p>

            {user && (
                <div className="github-card">
                    <img
                        src={user.avatar_url}
                        alt="GitHub profile"
                        className="github-icon"
                    />

                    <h3 className="github-username">
                        {user.name || user.login}
                    </h3>

                    <p className="github-description">
                        {user.bio || "Computer Engineering Student"}
                    </p>

                    <div className="github-stats">
                        <div>
                            <strong>{user.public_repos}</strong>
                            <span>Repositories</span>
                        </div>

                        <div>
                            <strong>{user.followers}</strong>
                            <span>Followers</span>
                        </div>

                        <div>
                            <strong>{user.following}</strong>
                            <span>Following</span>
                        </div>
                    </div>

                    <a
                        href={user.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="github-button"
                    >
                        Visit GitHub Profile
                    </a>
                </div>
            )}

            <h3>Latest Repositories</h3>

            <div className="github-repo-list">
                {repos.map((repo) => (
                    <div className="github-repo" key={repo.id}>
                        <h3>{repo.name}</h3>

                        <p>
                            {repo.description || "No description available."}
                        </p>

                        <div className="repo-info">
                            <span>{repo.language || "Other"}</span>
                            <span>⭐ {repo.stargazers_count}</span>
                            <span>🍴 {repo.forks_count}</span>
                        </div>

                        <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noreferrer"
                        >
                            View Repository ↗
                        </a>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default GitHub;
