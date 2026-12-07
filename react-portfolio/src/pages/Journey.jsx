
function Journey() {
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
    title: "Backend Development with Node.js",
    description: "Built a Node.js server using HTTP, file system operations, environment variables, and JSON data handling. Also created a Student Grade Calculator CLI.",
    icon: "⚙️"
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
        <section id="journey">
            <h2>My Coding Journey</h2>

            <p className="journey-intro">
                My learning journey, experiences and future goals.
            </p>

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
        </section>
    );
}

export default Journey;
