import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import "../styles/LanguageSupport.css";

function LanguageSupport() {

    const { language, changeLanguage } = useLanguage();
    const [showPopup, setShowPopup] = useState(false);

    function handleLanguageChange(selectedLanguage) {

        if (selectedLanguage === "ta") {
            setShowPopup(true);
            return;
        }

        changeLanguage("en");
        setShowPopup(false);
    }

    return (
        <div className="language-page">

            <section className="language-hero">
                <h1>Farming Knowledge in Your Language</h1>
                <p>
                    Access farming assistance in English and Tamil
                    for easier communication.
                </p>
            </section>

            <section className="language-container">

                <div className="language-selection">

                    <h2>Choose Your Language</h2>
                    <p>Select your preferred language.</p>

                    <div className="language-buttons">

                        <button
                            className={`language-card ${language === "en" ? "active" : ""}`}
                            onClick={() => handleLanguageChange("en")}
                        >
                            <span>🇬🇧</span>
                            <h3>English</h3>
                            <p>English Language</p>
                        </button>

                        <button
                            className="language-card"
                            onClick={() => handleLanguageChange("ta")}
                        >
                            <span>🇮🇳</span>
                            <h3>தமிழ்</h3>
                            <p>Tamil Language</p>
                        </button>

                    </div>
                </div>

                <div className="language-cta">

                    <h2>Need Farming Assistance?</h2>

                    <p>
                        Ask your farming questions using AgriStack AI Assistant.
                    </p>

                    <a href="/chat-ai">
                        Explore AI Assistant →
                    </a>

                </div>

            </section>

            {/* UNDER DEVELOPMENT POPUP */}

            {showPopup && (

                <div className="language-popup-overlay">

                    <div className="language-popup">

                        <div className="popup-icon">🚧</div>

                        <h2>Tamil Translation</h2>

                        <span className="development-badge">
                            Under Development
                        </span>

                        <p>
                            We are working on Tamil language support
                            to make AgriStack more accessible to farmers.
                        </p>

                        <button onClick={() => setShowPopup(false)}>
                            Okay, Got It
                        </button>

                    </div>

                </div>

            )}

        </div>
    );
}

export default LanguageSupport;