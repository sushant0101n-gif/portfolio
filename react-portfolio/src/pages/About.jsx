
import useFetch from "../hooks/useFetch";

function About() {
    const { data: user, loading, error } = useFetch(
        "https://api.github.com/users/sushant0101n-gif"
    );

    if (loading) {
        return (
            <section className="about-page">
                <h1>Loading GitHub Profile...</h1>
            </section>
        );
    }

    if (error || !user) {
        return (
            <section className="about-page">
                <h1>Unable to Load GitHub Profile</h1>
                <p>{error}</p>
            </section>
        );
    }

    return (
        <section className="about-page">
            <h1>About Me</h1>

            <div className="github-profile">
                <img
                    src={user.avatar_url}
                    alt="GitHub profile"
                    width="150"
                />

                <h2>{user.name || user.login}</h2>

                <p>{user.bio || "Computer Engineering Student"}</p>

                <div className="project-tech">
                    <span>Followers: {user.followers}</span>
                    <span>Following: {user.following}</span>
                    <span>Public Repositories: {user.public_repos}</span>
                </div>

                <a
                    href={user.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                >
                    Visit My GitHub
                </a>
            </div>

            <h2>My Background</h2>

            <p>
                I'm Sushant Neupane, a Computer Engineering student
                at Gachon University in South Korea.
            </p>

            <p>
                I enjoy learning new technologies, developing web
                applications, and solving programming problems.
                My goal is to become a skilled software developer
                and continue improving through practical projects.
            </p>

            <p>
                Through my university coursework and personal projects,
                I have been building practical experience with web
                development, APIs, and programming.
            </p>
<h2>My Technical Skills</h2>

<p>
    Through my coursework and personal projects, I have been
    developing skills in both frontend and backend development.
</p>

<div className="project-tech">
    <span>HTML</span>
    <span>CSS</span>
    <span>JavaScript</span>
    <span>React</span>
    <span>Node.js</span>
    <span>npm</span>
    <span>HTTP Server</span>
    <span>File System (fs)</span>
    <span>JSON</span>
    <span>Git & GitHub</span>
</div>

<h2>Backend Development</h2>

<p>
    I have started exploring backend development with Node.js.
    I learned how to create HTTP servers, handle different routes,
    work with environment variables using dotenv, and read and
    write JSON files using the File System module.
</p>
            <h2>My Resume</h2>

            <a
                href={`${import.meta.env.BASE_URL}Sushant_Neupane_CV.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
            >
                View My CV
            </a>
        </section>
    );
}

export default About;
