
import { useEffect, useState } from "react";
import "../styles/Welcome.css";

function WelcomeIntro() {
    const [visible, setVisible] = useState(
        !sessionStorage.getItem("agristack_welcomed")
    );

    const [closing, setClosing] = useState(false);

    useEffect(() => {
        if (!visible) return;

        const closeTimer = setTimeout(() => {
            setClosing(true);
        }, 3500);

        const removeTimer = setTimeout(() => {
            setVisible(false);
            sessionStorage.setItem("agristack_welcomed", "true");
        }, 4300);

        return () => {
            clearTimeout(closeTimer);
            clearTimeout(removeTimer);
        };
    }, [visible]);

    if (!visible) return null;

    return (
        <div className={`welcome-screen ${closing ? "welcome-close" : ""}`}>

            <div className="welcome-content">

                <div className="welcome-logo">
                    <img
                        src="/AgriStack Smart Farming Logo.png"
                        alt="AgriStack Logo"
                    />
                </div>

                <h1 className="welcome-title">
                    WELCOME TO <span>AGRISTACK</span>
                </h1>

                <p className="welcome-tagline">
                    Smart Farming, Better Tomorrow
                </p>

                <div className="welcome-loader">
                    <span></span>
                </div>

            </div>

            <div className="welcome-bottom">
                🌱 Growing a smarter agricultural future
            </div>

        </div>
    );
}

export default WelcomeIntro;
