
import { Link } from "react-router-dom";

function Home() {
    return (
        <section className="hero">
            <div className="hero-content">
                <p className="hero-subtitle">Hello, I'm</p>

                <h1>Sushant Neupane</h1>

                <h2>
                    Computer Engineering Student
                    <span className="typing-cursor">|</span>
                </h2>

                <p>
                    I'm a student passionate about web development,
                    programming, and building creative projects.
                    Welcome to my portfolio!
                </p>

                <div className="hero-buttons">
                    <Link to="/projects" className="btn">
                        View My Projects
                    </Link>

                    <Link to="/contact" className="btn">
                        Contact Me
                    </Link>

                    <a
                        href={`${import.meta.env.BASE_URL}Sushant_Neupane_CV.pdf`}
                        download
                        className="btn"
                    >
                        Download CV
                    </a>
                </div>
            </div>

            <div className="hero-image">
                <img
                    src={`${import.meta.env.BASE_URL}profile.jpg`}
                    alt="Sushant Neupane"
                />
            </div>
        </section>
    );
}

export default Home;
