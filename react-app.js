
const { useState } = React;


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
    return (
        <div className="project">

            <h3>{title}</h3>

            <p>{description}</p>

            <div className="project-tech">
                {technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                ))}
            </div>

            <a href={demo} target="_blank" rel="noreferrer">
                Live Demo
            </a>

            {source && (
                <a href={source} target="_blank" rel="noreferrer">
                    View Source
                </a>
            )}

        </div>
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

                    <button onClick={() => {
                        setName("");
                        setMessage("");
                        setSubmitted(false);
                    }}>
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
// 5. RENDER REACT COMPONENTS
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
