const { useState, useEffect } = React;


// ==============================
// 1. SKILLS COMPONENT
// ==============================

function SkillsApp() {
    const skills = [
        "HTML",
        "CSS",
        "JavaScript",
        "Python",
        "Git",
        "GitHub",
        "React"
    ];

    return (
        <div className="react-skills-container">

            <div className="skill-progress">
                <div
                    className="skill-progress-bar"
                    style={{ width: "100%" }}
                ></div>
            </div>

            <p>{skills.length} Skills</p>

            <div className="skill-list">
                {skills.map((skill) => (
                    <div className="react-skill" key={skill}>
                        <span>{skill}</span>
                        <span className="skill-status">✓</span>
                    </div>
                ))}
            </div>

        </div>
    );
}


// ==============================
// 2. PROJECT CARD COMPONENT
// ==============================

function ProjectCard({ title, description, demo, source, technologies }) {
    const [showDetails, setShowDetails] = useState(false);

    return (
        <>
            <div className="project">

                <h3>{title}</h3>

                <p>{description}</p>

                <div className="project-tech">
                    {technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                    ))}
                </div>

                <button
                    className="project-details-btn"
                    onClick={() => setShowDetails(true)}
                >
                    View Project Details →
                </button>

            </div>

            {showDetails && (
                <div
                    className="project-modal-overlay"
                    onClick={() => setShowDetails(false)}
                >
                    <div
                        className="project-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="project-modal-title"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <button
                            className="modal-close"
                            onClick={() => setShowDetails(false)}
                            aria-label="Close project details"
                        >
                            ×
                        </button>

                        <h2 id="project-modal-title">{title}</h2>

                        <p>{description}</p>

                        <h3>Technologies Used</h3>

                        <div className="project-tech">
                            {technologies.map((tech) => (
                                <span key={tech}>{tech}</span>
                            ))}
                        </div>

                        <div className="modal-buttons">

                            <a
                                href={demo}
                                target="_blank"
                                rel="noreferrer"
                            >
                                Live Demo ↗
                            </a>

                            {source && (
                                <a
                                    href={source}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    GitHub Source ↗
                                </a>
                            )}

                        </div>

                    </div>
                </div>
            )}
        </>
    );
}


// ==============================
// 3. PROJECTS COMPONENT
// ==============================

function ProjectsApp() {

    const [filter, setFilter] = useState("All");

    const projects = [
        {
            title: "Student Budget Tracker",
            description: "A simple application to manage student income and expenses.",
            demo: "https://sushant0101n-gif.github.io/team-4-project/",
            source: "https://github.com/sushant0101n-gif/team-4-project",
            technologies: ["HTML", "CSS", "JavaScript"]
        },
        {
            title: "Book Search App",
            description: "Search and explore books using the Open Library API.",
            demo: "https://sushant0101n-gif.github.io/web-programming-202537254-/week7/book%20search.html",
            source: "",
            technologies: ["HTML", "CSS", "JavaScript", "API"]
        },
        {
            title: "Pokémon Explorer",
            description: "Explore Pokémon information using an API.",
            demo: "https://sushant0101n-gif.github.io/web-programming-202537254-/Week_6/pokemon%20explorer.html",
            source: "",
            technologies: ["JavaScript", "API", "CSS"]
        }
    ];

    const filters = [
        "All",
        "JavaScript",
        "API",
        "HTML"
    ];

    const filteredProjects = filter === "All"
        ? projects
        : projects.filter((project) =>
            project.technologies.includes(filter)
        );

    return (
        <div>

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
                Showing <strong>{filteredProjects.length}</strong> of{" "}
                <strong>{projects.length}</strong> projects
            </p>

            <div className="project-list">

                {filteredProjects.map((project) => (
                    <ProjectCard
                        key={project.title}
                        {...project}
                    />
                ))}

            </div>

            {filteredProjects.length === 0 && (
                <p>No projects found.</p>
            )}

        </div>
    );
}


// ==============================
// 4. CONTACT COMPONENT
// ==============================

function ContactApp() {

    const [name, setName] = useState("");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();

        if (!name.trim() || !message.trim()) {
            return;
        }

        setSubmitted(true);
    }

    return (
        <div className="react-contact-form">

            <h3>Send Me a Message</h3>

            {submitted ? (

                <div>

                    <p>
                        Thank you, {name}! Your message is ready.
                    </p>

                    <button
                        onClick={() => {
                            setName("");
                            setMessage("");
                            setSubmitted(false);
                        }}
                    >
                        Send Another Message
                    </button>

                </div>

            ) : (

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <textarea
                        placeholder="Your Message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                    ></textarea>

                    <button type="submit">
                        Send Message
                    </button>

                </form>

            )}

        </div>
    );
}


// ==============================
// 5. JOURNEY COMPONENT
// ==============================

function JourneyApp() {

    const milestones = [
        {
            year: "2025",
            title: "Started University",
            description: "Began my Computer Engineering journey at Gachon University in South Korea.",
            icon: "🎓"
        },
        {
            year: "2025",
            title: "Web Development Begins",
            description: "Started learning HTML, CSS and JavaScript and building my first web pages.",
            icon: "💻"
        },
        {
            year: "2026",
            title: "Exploring APIs",
            description: "Built interactive projects including a Book Search App and Pokémon Explorer.",
            icon: "🚀"
        },
        {
            year: "2026",
            title: "Team Project",
            description: "Collaborated on a Student Budget Tracker using HTML, CSS and JavaScript.",
            icon: "🤝"
        },
        {
            year: "2030",
            title: "Expected Graduation",
            description: "Looking forward to completing my Computer Engineering degree.",
            icon: "🏆"
        }
    ];

    return (
        <div className="journey-timeline">

            {milestones.map((item, index) => (

                <div className="journey-item" key={index}>

                    <div className="journey-icon">
                        {item.icon}
                    </div>

                    <div className="journey-card">

                        <span className="journey-year">
                            {item.year}
                        </span>

                        <h3>{item.title}</h3>

                        <p>{item.description}</p>

                    </div>

                </div>

            ))}

        </div>
    );
}
// ==============================
// 6. GITHUB COMPONENT
// ==============================



function GitHubApp() {

    const username = "sushant0101n-gif";

    const [profile, setProfile] = useState(null);
    const [repos, setRepos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        Promise.all([
            fetch(`https://api.github.com/users/${username}`),
            fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`)
        ])
        .then(async (responses) => {

            if (!responses[0].ok || !responses[1].ok) {
                throw new Error("GitHub API error");
            }

            const profileData = await responses[0].json();
            const repoData = await responses[1].json();

            setProfile(profileData);
            setRepos(repoData);
            setLoading(false);

        })
        .catch(() => {
            setError("Could not load GitHub information.");
            setLoading(false);
        });

    }, []);

    return (
        <div className="github-wrapper">

            <div className="github-card">

                <div className="github-icon">
                    {profile ? (
                        <img
                            src={profile.avatar_url}
                            alt="GitHub profile"
                            style={{
                                width: "100%",
                                height: "100%",
                                borderRadius: "50%",
                                objectFit: "cover"
                            }}
                        />
                    ) : "🐙"}
                </div>

                <h3>
                    {profile ? profile.name || username : "Sushant Neupane"}
                </h3>

                <p className="github-username">@{username}</p>

                <p className="github-description">
                    {profile && profile.bio
                        ? profile.bio
                        : "Computer Engineering student exploring web development, programming and building creative projects."}
                </p>

                {loading && <p>Loading GitHub information...</p>}

                {error && <p>{error}</p>}

                {profile && (
                    <div className="github-stats">

                        <div>
                            <strong>{profile.public_repos}</strong>
                            <span>Repositories</span>
                        </div>

                        <div>
                            <strong>{profile.followers}</strong>
                            <span>Followers</span>
                        </div>

                        <div>
                            <strong>{profile.following}</strong>
                            <span>Following</span>
                        </div>

                    </div>
                )}

                <a
                    href={`https://github.com/${username}`}
                    target="_blank"
                    rel="noreferrer"
                    className="github-button"
                >
                    Visit My GitHub ↗
                </a>

            </div>

            <div className="github-repositories">

                <h3>Latest Repositories</h3>

                {loading && <p>Loading repositories...</p>}

                {error && <p>{error}</p>}

                <div className="github-repo-list">

                    {repos.map((repo) => (

                        <a
                            className="github-repo"
                            href={repo.html_url}
                            target="_blank"
                            rel="noreferrer"
                            key={repo.id}
                        >

                            <h4>{repo.name} ↗</h4>

                            <p>
                                {repo.description || "No description available."}
                            </p>

                            <div className="repo-info">

                                <span>
                                    💻 {repo.language || "Other"}
                                </span>

                                <span>
                                    ⭐ {repo.stargazers_count}
                                </span>

                                <span>
                                    🍴 {repo.forks_count}
                                </span>

                            </div>

                        </a>

                    ))}

                </div>

            </div>

        </div>
    );
}

    

// ==============================
// 6. RENDER REACT COMPONENTS
// ==============================

ReactDOM.createRoot(
    document.getElementById("skills-root")
).render(<SkillsApp />);


ReactDOM.createRoot(
    document.getElementById("projects-root")
).render(<ProjectsApp />);


ReactDOM.createRoot(
    document.getElementById("contact-root")
).render(<ContactApp />);


ReactDOM.createRoot(
    document.getElementById("journey-root")
).render(<JourneyApp />);
ReactDOM.createRoot(
    document.getElementById("github-root")
).render(<GitHubApp />);