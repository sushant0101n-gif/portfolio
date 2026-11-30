
function About() {
    return (
        <section className="about-page">
            <h1>About Me</h1>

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
