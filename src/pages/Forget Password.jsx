import { useState } from "react";
import "../index.css";
import { Link } from "react-router-dom";

function ForgotPassword() {

    const [email, setEmail] = useState("");

    function SubmitEmail(event) {

        event.preventDefault();

        if (email === "") {
            alert("Please enter your email address");
        }
        else {
            alert("Password reset instructions will be sent to your email");
        }

    }

    return (

        <div className="forgot-container">

            <h2>Forgot Password?</h2>

            <p>
                Enter your registered email address
                to reset your password.
            </p>

            <form onSubmit={SubmitEmail}>

                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <button type="submit">
                    Submit
                </button>

                <p>
                    <Link to="/login">← Back to Login</Link>
                </p>
            </form>

        </div>

    );

}

export default ForgotPassword;