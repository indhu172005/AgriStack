
import { useState, useEffect, useCallback } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [checking, setChecking] = useState(true);

    // Verify the session using the HttpOnly cookie.
    const getUser = useCallback(async () => {
        try {
            const response = await fetch("/api/auth/me", {
                method: "GET",
                credentials: "include"
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setUser(data.user);
            } else {
                setUser(null);
            }

        } catch (error) {
            console.error("Authentication check failed:", error);
            setUser(null);

        } finally {
            setChecking(false);
        }
    }, []);

    useEffect(() => {
        getUser();

        window.addEventListener("userLogin", getUser);
        window.addEventListener("userLogout", getUser);

        return () => {
            window.removeEventListener("userLogin", getUser);
            window.removeEventListener("userLogout", getUser);
        };
    }, [getUser]);

    // Secure logout through backend.
    async function handleLogout() {
        try {
            const response = await fetch("/api/auth/logout", {
                method: "POST",
                credentials: "include"
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                window.alert(data.message || "Logout failed. Please try again.");
                return;
            }

            setUser(null);

            window.dispatchEvent(new Event("userLogout"));

            window.alert("Logged out successfully!");

            navigate("/login");

        } catch (error) {
            console.error("Logout Error:", error);
            window.alert("Unable to connect to the server. Please try again.");
        }
    }

    return (
        <header className="agr-navbar">
            <div className="agr-nav-container">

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

                    <a href="/#features" className="agr-nav-link">
                        Solutions
                    </a>

                    <NavLink
                        to="/chat-ai"
                        className={({ isActive }) =>
                            isActive ? "agr-nav-link active" : "agr-nav-link"
                        }
                    >
                        AI Chat
                    </NavLink>

                    {!checking && (
                        user ? (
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
                                        isActive ? "agr-nav-link active" : "agr-nav-link"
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
                        )
                    )}

                </nav>
            </div>
        </header>
    );
}

export default Navbar;
