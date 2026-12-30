
import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);

    // Get logged-in user information
    function getUser() {
        const userData =
            localStorage.getItem("agr_user") ||
            sessionStorage.getItem("agr_user");

        if (userData) {
            try {
                const parsedUser = JSON.parse(userData);
                setUser(parsedUser);
            } catch (error) {
                console.error("Invalid user data:", error);
                setUser(null);
                localStorage.removeItem("agr_user");
                sessionStorage.removeItem("agr_user");
            }
        } else {
            setUser(null);
        }
    }

    // Check user and listen for authentication changes
    useEffect(() => {
        getUser();

        window.addEventListener("userLogin", getUser);
        window.addEventListener("userLogout", getUser);

        return () => {
            window.removeEventListener("userLogin", getUser);
            window.removeEventListener("userLogout", getUser);
        };
    }, []);

    // Logout function
    function handleLogout() {
        localStorage.removeItem("agr_user");
        sessionStorage.removeItem("agr_user");

        setUser(null);

        window.dispatchEvent(new Event("userLogout"));

        window.alert("Logged out successfully!");

        navigate("/login");
    }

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
                            isActive
                                ? "agr-nav-link active"
                                : "agr-nav-link"
                        }
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/About-us"
                        className={({ isActive }) =>
                            isActive
                                ? "agr-nav-link active"
                                : "agr-nav-link"
                        }
                    >
                        About Us
                    </NavLink>

                    {/* SOLUTIONS */}

                    <a
                        href="/#features"
                        className="agr-nav-link"
                    >
                        Solutions
                    </a>

                    {/* AI CHAT */}

                    <NavLink
                        to="/chat-ai"
                        className={({ isActive }) =>
                            isActive
                                ? "agr-nav-link active"
                                : "agr-nav-link"
                        }
                    >
                        AI Chat
                    </NavLink>

                    {/* USER AUTHENTICATION */}

                    {user ? (
                        <>
                            <span className="agr-nav-link">
                                Welcome, {user.name}!
                            </span>

                            <button
                                type="button"
                                className="agr-login-btn"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink
                                to="/register"
                                className={({ isActive }) =>
                                    isActive
                                        ? "agr-nav-link active"
                                        : "agr-nav-link"
                                }
                            >
                                Create Account
                            </NavLink>

                            <NavLink
                                to="/login"
                                className="agr-login-btn"
                            >
                                Login
                            </NavLink>
                        </>
                    )}

                </nav>

            </div>

        </header>
    );
}

export default Navbar;
