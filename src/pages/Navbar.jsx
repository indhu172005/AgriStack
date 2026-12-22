import { Link, NavLink } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {

    return (
        <header className="agr-navbar">

            <div className="agr-nav-container">

                {/* LOGO */}
                <Link to="/" className="agr-brand">

                    <img
                        src="/AgriStack Smart Farming Logo.png"
                        alt="AgriStack Logo"
                    />

                    <div>
                        <h2>AgriStack</h2>
                        <span>Smart Farming Solutions</span>
                    </div>

                </Link>

                {/* NAVIGATION LINKS */}
                <nav className="agr-nav-links">

                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) =>
                            isActive ? "agr-nav-link active" : "agr-nav-link"
                        }
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/About-us"
                        className={({ isActive }) =>
                            isActive ? "agr-nav-link active" : "agr-nav-link"
                        }
                    >
                        About Us
                    </NavLink>

                    {/* SOLUTIONS - HOMEPAGE SECTION */}
                    <a
                        href="/#features"
                        className="agr-nav-link"
                    >
                        Solutions
                    </a>

                    <NavLink
                        to="/register"
                        className={({ isActive }) =>
                            isActive ? "agr-nav-link active" : "agr-nav-link"
                        }
                    >
                        Create Account
                    </NavLink>

                    <NavLink
                        to="/chat-ai"
                        className={({ isActive }) =>
                            isActive ? "agr-nav-link active" : "agr-nav-link"
                        }
                    >
                        AI Chat
                    </NavLink>

                    <NavLink
                        to="/login"
                        className="agr-login-btn"
                    >
                        Login
                    </NavLink>

                </nav>

            </div>

        </header>
    );
}

export default Navbar;