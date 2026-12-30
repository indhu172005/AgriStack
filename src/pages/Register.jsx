
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Registration.css";

function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [show, setShow] = useState(false);
    const [loading, setLoading] = useState(false);

    async function SubmitDetails(event) {
        event.preventDefault();

        if (name.trim() === "") {
            window.alert("Please enter your name!");
            return;
        }

        if (email.trim() === "") {
            window.alert("Please enter your email!");
            return;
        }

        if (password.length < 8) {
            window.alert("Password must contain at least 8 characters!");
            return;
        }

        if (password !== confirmPassword) {
            window.alert("Passwords do not match!");
            return;
        }

        if (!/^\d{10}$/.test(phone)) {
            window.alert("Please enter a valid 10-digit phone number!");
            return;
        }

        try {
            setLoading(true);

            const response = await fetch(
                "https://backend-nnadodfkw-rose-16cd.vercel.app/api/auth/register",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        name: name.trim(),
                        email: email.trim(),
                        password: password,
                        mobile: phone
                    })
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                window.alert(
                    data.message || "Registration failed. Please try again."
                );
                return;
            }

            // Get registered user details
            const registeredUser = data.user;

            if (!registeredUser || !registeredUser.name) {
                window.alert("Registration successful, but user details were not received. Please log in.");
                navigate("/login");
                return;
            }

            // Clear previous user data
            localStorage.removeItem("agr_user");
            sessionStorage.removeItem("agr_user");

            // Save registered user information
            sessionStorage.setItem(
                "agr_user",
                JSON.stringify(registeredUser)
            );

            // Notify Navbar that user has logged in
            window.dispatchEvent(new Event("userLogin"));

            // Personalized registration alert
            window.alert(
                `Registration Successful! Welcome to AgriStack, ${registeredUser.name}!`
            );

            // Clear form fields
            setName("");
            setEmail("");
            setPassword("");
            setConfirmPassword("");
            setPhone("");

            // Navigate to Home page
            navigate("/");

        } catch (error) {
            console.error("Registration Error:", error);

            window.alert(
                "Unable to connect to the server. Please check your Python backend."
            );

        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="register-page">

            <div className="register-container">

                {/* LEFT SIDE - REGISTRATION FORM */}

                <section className="register-form-section">

                    <div className="register-card">

                        <Link to="/" className="register-brand">
                            <span className="brand-dot"></span>
                            Agri<span>Stack</span>
                        </Link>

                        <div className="register-heading">

                            <span className="register-tag">
                                JOIN THE AGRICULTURAL REVOLUTION
                            </span>

                            <h1>
                                Create your
                                <br />
                                account.
                            </h1>

                            <p>
                                Start your smarter farming journey
                                with AgriStack.
                            </p>

                        </div>

                        <form onSubmit={SubmitDetails}>

                            {/* FULL NAME */}

                            <div className="register-input-group">

                                <label>Full Name</label>

                                <input
                                    type="text"
                                    value={name}
                                    onChange={(event) => setName(event.target.value)}
                                    placeholder="Enter your full name"
                                    autoComplete="name"
                                    required
                                />

                            </div>

                            {/* EMAIL */}

                            <div className="register-input-group">

                                <label>Email Address</label>

                                <input
                                    type="email"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    placeholder="Enter your email address"
                                    autoComplete="email"
                                    required
                                />

                            </div>

                            {/* PASSWORD */}

                            <div className="register-input-group">

                                <label>Password</label>

                                <div className="password-field">

                                    <input
                                        type={show ? "text" : "password"}
                                        value={password}
                                        onChange={(event) => setPassword(event.target.value)}
                                        placeholder="Create a password"
                                        autoComplete="new-password"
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

                            {/* CONFIRM PASSWORD */}

                            <div className="register-input-group">

                                <label>Confirm Password</label>

                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(event) => setConfirmPassword(event.target.value)}
                                    placeholder="Re-enter your password"
                                    autoComplete="new-password"
                                    required
                                />

                            </div>

                            {/* PHONE NUMBER */}

                            <div className="register-input-group">

                                <label>Phone Number</label>

                                <input
                                    type="tel"
                                    value={phone}
                                    onChange={(event) => setPhone(event.target.value)}
                                    placeholder="Enter 10-digit mobile number"
                                    maxLength="10"
                                    autoComplete="tel"
                                    required
                                />

                            </div>

                            {/* REGISTER BUTTON */}

                            <button
                                type="submit"
                                className="register-button"
                                disabled={loading}
                            >

                                {loading
                                    ? "Creating Account..."
                                    : "Create My Account"
                                }

                                <span>↗</span>

                            </button>

                        </form>

                        {/* FOOTER */}

                        <div className="register-footer">

                            <p>
                                Already have an account?
                                <Link to="/login"> Login</Link>
                            </p>

                            <span>
                                © 2026 AgriStack. All Rights Reserved.
                            </span>

                        </div>

                    </div>

                </section>

                {/* RIGHT SIDE - VIDEO */}

                <section className="register-video-section">

                    <video
                        className="register-video"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                    >

                        <source
                            src="/Farmer_registering_for_AgriStack…_38c6d3df_1080p%20(1).mp4"
                            type="video/mp4"
                        />

                        Your browser does not support video.

                    </video>

                </section>

            </div>

        </div>
    );
}

export default Register;
