
import { useState } from "react";
import "../index.css";
import { Link, useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [show, setShow] = useState(false);
    const [remember, setRemember] = useState(false);
    const [loading, setLoading] = useState(false);

    async function LoginDetails(event) {

        event.preventDefault();

        if (email.trim() === "") {
            window.alert("You Missed Your E-mail!!!");
            return;
        }

        if (password.length < 8) {
            window.alert("Password must contain at least 8 characters!");
            return;
        }

        try {

            setLoading(true);

            const response = await fetch(
                "https://backend-l9jsedcjr-rose-16cd.vercel.app/api/auth/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email: email.trim(),
                        password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {

                window.alert(
                    data.message || "Login failed. Please try again."
                );

                return;
            }

            // Clear previous login information
            localStorage.removeItem("agr_user");
            sessionStorage.removeItem("agr_user");

            // Save user information
            const userData = JSON.stringify(data.user);

            if (remember) {
                localStorage.setItem("agr_user", userData);
            } else {
                sessionStorage.setItem("agr_user", userData);
            }

            // Notify Navbar about successful login
            window.dispatchEvent(new Event("userLogin"));

            window.alert("Welcome Back to AgriStack!");

            // Navigate to Home page
            navigate("/");

        } catch (error) {

            console.error("Login Error:", error);

            window.alert(
                "Unable to connect to the server. Please check your Python backend."
            );

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="login-container">

            <div className="login-card">

                {/* LOGO */}

                <div className="login-logo">

                    <img
                        src="/AgriStack Smart Farming Logo.png"
                        alt="AgriStack Logo"
                    />

                </div>

                {/* HEADING */}

                <div className="login-heading">

                    <h1>Welcome Back!</h1>

                    <p>
                        Login to your AgriStack account
                        and continue your smart farming journey.
                    </p>

                </div>

                {/* LOGIN FORM */}

                <form onSubmit={LoginDetails}>

                    {/* EMAIL */}

                    <div className="login-input-group">

                        <label>Email Address</label>

                        <input
                            type="email"
                            value={email}
                            onChange={(event) =>
                                setEmail(event.target.value)
                            }
                            placeholder="Enter your email address"
                            required
                        />

                    </div>

                    {/* PASSWORD */}

                    <div className="login-input-group">

                        <label>Password</label>

                        <div className="password-field">

                            <input
                                type={show ? "text" : "password"}
                                value={password}
                                onChange={(event) =>
                                    setPassword(event.target.value)
                                }
                                placeholder="Enter your password"
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShow(!show)}
                            >
                                {show ? "Hide" : "Show"}
                            </button>

                        </div>

                    </div>

                    {/* REMEMBER ME */}

                    <div className="login-options">

                        <label className="remember-label">

                            <input
                                type="checkbox"
                                checked={remember}
                                onChange={(event) =>
                                    setRemember(event.target.checked)
                                }
                            />

                            Remember Me

                        </label>

                        <div className="forgot-password">

                            <Link to="/forgot-password">
                                Forgot Password?
                            </Link>

                        </div>

                    </div>

                    {/* LOGIN BUTTON */}

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >

                        {loading
                            ? "Logging in..."
                            : "Login to AgriStack →"}

                    </button>

                </form>

                {/* REGISTER LINK */}

                <div className="login-footer">

                    <p>
                        Don't have an account?
                        <Link to="/register">
                            {" "}Create Account
                        </Link>
                    </p>

                    <span>
                        © 2026 AgriStack. All Rights Reserved.
                    </span>

                </div>

            </div>

        </div>

    );

}

export default Login;
