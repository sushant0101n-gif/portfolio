
import { NavLink, Outlet } from "react-router-dom";

function Layout() {
    return (
        <>
            <header className="site-header">
                <nav className="site-nav">
                    <h2 className="logo">Sushant.</h2>

                    <ul>
                        <li>
                            <NavLink to="/" end>Home</NavLink>
                        </li>
                        <li>
                            <NavLink to="/about">About</NavLink>
                        </li>
                        <li><NavLink to="/journey">Journey</NavLink></li>
                        <li><NavLink to="/github">GitHub</NavLink></li>
                        <li>
                            <NavLink to="/projects">Projects</NavLink>
                        </li>
                        <li>
                            <NavLink to="/contact">Contact</NavLink>
                        </li>
                    </ul>
                </nav>
            </header>

            <main>
                <Outlet />
            </main>

            <footer>
                <p>© {new Date().getFullYear()} Sushant Neupane. All rights reserved.</p>
            </footer>
        </>
    );
}

export default Layout;
