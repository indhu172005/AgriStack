import { Link } from "react-router-dom";
import "../styles/Home.css";

/* =========================================
   AGRISTACK FEATURES
========================================= */

const features = [
    {
        icon: "🤖",
        number: "01",
        category: "INTELLIGENT SUPPORT",
        title: "AI Farming Assistant",
        text: "Get intelligent answers to your farming questions and make informed agricultural decisions.",
        link: "/chat-ai",
    },
    {
        icon: "🌱",
        number: "02",
        category: "CROP KNOWLEDGE",
        title: "Crop Guidance",
        text: "Explore cultivation methods, growing conditions and agricultural practices.",
        link: "/crops-guidence",
    },
    {
        icon: "🌤️",
        number: "03",
        category: "CLIMATE INTELLIGENCE",
        title: "Weather Insights",
        text: "Access weather information and plan your agricultural activities.",
        link: "/weather-insights",
    },
    {
        icon: "🔬",
        number: "04",
        category: "CROP PROTECTION",
        title: "Pest & Disease",
        text: "Learn about common crop diseases, pest problems and preventive measures.",
        link: "/crop-disease",
    },
    {
        icon: "📈",
        number: "05",
        category: "MARKET INFORMATION",
        title: "Market Awareness",
        text: "Explore agricultural market trends and useful crop price information.",
        link: "/market-awar",
    },
    {
        icon: "🌍",
        number: "06",
        category: "ACCESSIBILITY",
        title: "Multilingual Support",
        text: "Access farming assistance in English and Tamil.",
        link: "/language-support",
    },
    {
        icon: "🎬",
        number: "07",
        category: "AGRILEARN",
        title: "Farming Videos",
        text: "Watch educational videos about cultivation, disease management and modern agriculture.",
        link: "/Agri-learn",
    },
    {
        icon: "📜",
        number: "08",
        category: "FARMER BENEFITS",
        title: "Government Schemes",
        text: "Explore agricultural and sericulture government schemes and their official information.",
        link: "/government-schemes",
    },
    {
        icon: "💰",
        number: "09",
        category: "FARM MANAGEMENT",
        title: "Farm Profit Analyzer",
        text: "Calculate cultivation expenses, estimate revenue and analyze farming profit or loss.",
        link: "/project-check",
    },
    {
        icon: "👤",
        number: "10",
        category: "DASHBOARD",
        title: "My Farm",
        text: "Manage your farm details, monitor activities and organize your agricultural information.",
        link: "/Dashboard",
    },
    {
        icon: "🛒",
        number: "12",
        category: "AGRI STORE",
        title: "Find Agricultural Stores",
        text: "Discover nearby agricultural stores for seeds, fertilizers, pesticides, and farming equipment.",
        link: "/Store",
    },
    {
        icon: "🧪",
        number: "15",
        category: "SOIL HEALTH",
        title: "Understand Your Soil",
        text: "Explore soil properties, nutrient requirements, and suitable crops for your land.",
        link: "/soil-health",
    },
];


/* =========================================
   CROP INFORMATION
========================================= */

const crops = [
    { icon: "🌾", name: "Paddy", category: "Cereal Crop" },
    { icon: "🍃", name: "Mulberry", category: "Sericulture Crop" },
    { icon: "🎋", name: "Sugarcane", category: "Cash Crop" },
    { icon: "🥜", name: "Groundnut", category: "Oilseed Crop" },
    { icon: "🍌", name: "Banana", category: "Fruit Crop" },
    { icon: "🌿", name: "Turmeric", category: "Spice Crop" },
    { icon: "🌱", name: "Millets", category: "Cereal Crop" },
    { icon: "🫛", name: "Soybean", category: "Legume Crop" },
];


/* =========================================
   HOW IT WORKS
========================================= */

const steps = [
    {
        number: "01",
        title: "Join AgriStack",
        text: "Create your account and enter a smarter world of agriculture.",
    },
    {
        number: "02",
        title: "Explore Resources",
        text: "Discover crop information, weather insights and farming tools.",
    },
    {
        number: "03",
        title: "Ask Your Questions",
        text: "Talk to the AI farming assistant about agricultural challenges.",
    },
    {
        number: "04",
        title: "Grow with Knowledge",
        text: "Use helpful information to support your farming decisions.",
    },
];


/* =========================================
   FAQ DATA
========================================= */

const faqs = [
    {
        question: "What exactly is AgriStack?",
        answer: "AgriStack is an agricultural assistance platform designed to make farming information, crop knowledge and intelligent assistance more accessible.",
    },
    {
        question: "How does the AI assistant help farmers?",
        answer: "Farmers can ask agriculture-related questions and receive AI-generated guidance about cultivation, crop management and farming topics.",
    },
    {
        question: "Is AgriStack available in Tamil?",
        answer: "AgriStack is designed to support both Tamil and English, making agricultural information easier to access.",
    },
    {
        question: "Can beginners use this platform?",
        answer: "Absolutely. AgriStack has a simple interface that helps beginners and experienced farmers explore agricultural information.",
    },
    {
        question: "Does AgriStack provide sericulture information?",
        answer: "Yes. AgriStack includes mulberry and sericulture-related agricultural information, including crop guidance and relevant government schemes.",
    },
];


/* =========================================
   HOME COMPONENT
========================================= */

function Home() {

    return (

        <div className="home" id="top">

            <main>

                {/* =================================
                    HERO SECTION
                ================================= */}

                <section className="hero">

                    <div className="hero-main">

                        <div className="hero-content">

                            <div className="hero-eyebrow">
                                <span className="eyebrow-line"></span>
                                INTELLIGENCE FOR MODERN AGRICULTURE
                            </div>

                            <h1>
                                AgriStack
                                <br />
                                Built for <span>Smarter</span>
                                <br />
                                Agriculture.
                            </h1>

                            <p className="hero-description">
                                Empowering farmers with intelligent AI
                                assistance, crop guidance, weather insights
                                and innovative agricultural solutions.
                            </p>

                            <div className="hero-buttons">

                                <Link to="/chat-ai" className="primary-button">
                                    Explore AI Assistant
                                    <span>↗</span>
                                </Link>

                                <a href="#features" className="secondary-button">
                                    Learn More
                                </a>

                            </div>

                            <div className="hero-trust">
                                <span>✳ AI-Powered Guidance</span>
                                <span>✳ Crop Knowledge</span>
                                <span>✳ Tamil & English</span>
                            </div>

                        </div>


                        {/* HERO VIDEO */}

                        <div className="hero-visual">

                            <video
                                className="hero-video"
                                autoPlay
                                muted
                                loop
                                playsInline
                                preload="auto"
                            >
                                <source
                                    src="/gemini_generated_video_2d8db783.mp4"
                                    type="video/mp4"
                                />

                                Your browser does not support video playback.

                            </video>

                            <div className="video-overlay"></div>

                            <div className="video-label">
                                <span className="live-dot"></span>
                                SMART FARMING IN ACTION
                            </div>

                            <div className="video-caption">
                                <span>🌱</span>
                                Technology Meets Agriculture
                            </div>

                        </div>

                    </div>


                    {/* HERO BOTTOM INFORMATION */}

                    <div className="hero-bottom">

                        <div className="hero-info-card">

                            <span className="info-icon">🌾</span>

                            <div>
                                <h3>Better Crop Decisions</h3>
                                <p>
                                    Explore crop information and
                                    smarter cultivation practices.
                                </p>
                            </div>

                        </div>


                        <div className="hero-info-card">

                            <span className="info-icon">🤖</span>

                            <div>
                                <h3>Intelligent Assistance</h3>
                                <p>
                                    Get agricultural guidance through
                                    your AI farming companion.
                                </p>
                            </div>

                        </div>


                        <div className="hero-productivity">

                            <span className="productivity-label">
                                YOUR DIGITAL FARMING COMPANION
                            </span>

                            <h2>Grow Smarter.</h2>

                            <p>
                                Explore agriculture with AgriStack.
                            </p>

                            <Link to="/chat-ai">
                                Try AgriStack AI <span>↗</span>
                            </Link>

                        </div>

                    </div>


                    <div className="hero-bottom-label">

                        <span>AGRICULTURE × INTELLIGENCE</span>

                        <a href="#features">
                            SCROLL TO EXPLORE ↓
                        </a>

                    </div>

                </section>


                {/* =================================
                    PLATFORM HIGHLIGHTS
                ================================= */}

                <section className="stats">

                    <div className="stats-intro">

                        <span>BUILT FOR BETTER FARMING</span>

                        <h2>
                            One Platform.
                            <br />
                            More Possibilities.
                        </h2>

                    </div>


                    <div className="stats-grid">

                        <div className="stat-item">
                            <h3>08<span>+</span></h3>
                            <p>Crop Categories</p>
                        </div>

                        <div className="stat-item">
                            <h3>02</h3>
                            <p>Languages</p>
                        </div>

                        <div className="stat-item">
                            <h3>12</h3>
                            <p>Smart Features</p>
                        </div>

                    </div>

                </section>


                {/* =================================
                    SOLUTIONS
                ================================= */}

                <section
                    className="section features-section"
                    id="features"
                >

                    <div className="section-top">

                        <div>

                            <span className="section-tag">
                                01 / OUR SOLUTIONS
                            </span>

                            <h2 className="section-title">
                                Everything You Need
                                <br />
                                To <span>Farm Smarter.</span>
                            </h2>

                        </div>


                        <p className="section-description">
                            From crop guidance to intelligent assistance,
                            explore practical digital tools designed
                            around agricultural needs.
                        </p>

                    </div>


                    <div className="feature-grid">

                        {features.map((feature) => (

                            <article
                                className="feature-card"
                                key={feature.number}
                            >

                                <div className="feature-top">

                                    <span className="feature-number">
                                        {feature.number}
                                    </span>

                                    <span className="feature-icon">
                                        {feature.icon}
                                    </span>

                                </div>


                                <div className="feature-content">

                                    <span className="feature-category">
                                        {feature.category}
                                    </span>

                                    <h3>{feature.title}</h3>

                                    <p>{feature.text}</p>

                                </div>


                                <Link
                                    to={feature.link}
                                    className="feature-link"
                                    aria-label={`Explore ${feature.title}`}
                                >
                                    Explore Solution
                                    <span>↗</span>
                                </Link>

                            </article>

                        ))}

                    </div>

                </section>


                {/* =================================
                    HOW IT WORKS
                ================================= */}

                <section className="section how-section" id="how">

                    <div className="how-container">

                        <div className="how-intro">

                            <span className="section-tag">
                                02 / GETTING STARTED
                            </span>

                            <h2 className="section-title">
                                Simple Steps.
                                <br />
                                <span>Smarter Decisions.</span>
                            </h2>

                            <p>
                                Getting started with digital agriculture
                                does not have to be complicated.
                                Explore AgriStack in four easy steps.
                            </p>

                            <Link to="/register" className="how-button">
                                Create Your Account <span>↗</span>
                            </Link>

                        </div>


                        <div className="steps-list">

                            {steps.map((step) => (

                                <div className="step-card" key={step.number}>

                                    <span className="step-number">
                                        {step.number}
                                    </span>

                                    <div className="step-info">
                                        <h3>{step.title}</h3>
                                        <p>{step.text}</p>
                                    </div>

                                    <span className="step-arrow">↗</span>

                                </div>

                            ))}

                        </div>

                    </div>

                </section>


                {/* =================================
                    CROPS AND SERICULTURE
                ================================= */}

                <section className="section crops-section" id="crops">

                    <div className="section-top">

                        <div>

                            <span className="section-tag">
                                03 / CROP KNOWLEDGE
                            </span>

                            <h2 className="section-title">
                                Every Crop Has
                                <br />
                                <span>A Story To Grow.</span>
                            </h2>

                        </div>


                        <p className="section-description">
                            Explore agricultural knowledge across
                            different crops, including sericulture,
                            and discover useful cultivation information.
                        </p>

                    </div>


                    <div className="crop-grid">

                        {crops.map((crop) => (

                            <div className="crop-card" key={crop.name}>

                                <div className="crop-icon">
                                    {crop.icon}
                                </div>

                                <div className="crop-info">
                                    <h3>{crop.name}</h3>
                                    <p>{crop.category}</p>
                                </div>

                                <span className="crop-decoration">✳</span>

                            </div>

                        ))}

                    </div>


                    <div className="crop-bottom">

                        <p>
                            Discover crop knowledge and cultivation guidance.
                        </p>

                        <Link to="/crops-guidence" className="crop-explore">
                            Explore Crop Guidance <span>↗</span>
                        </Link>

                    </div>

                </section>


                {/* =================================
                    FAQ
                ================================= */}

                <section className="section faq-section" id="faq">

                    <div className="faq-layout">

                        <div className="faq-intro">

                            <span className="section-tag">
                                04 / HELP CENTER
                            </span>

                            <h2 className="section-title">
                                Questions?
                                <br />
                                <span>We've Got Answers.</span>
                            </h2>

                            <p>
                                Everything you need to know about
                                AgriStack and how it can help you
                                explore smarter agriculture.
                            </p>

                            <Link to="/chat-ai" className="faq-contact">
                                Ask Our AI Assistant <span>↗</span>
                            </Link>

                        </div>


                        <div className="faq-container">

                            {faqs.map((faq, index) => (

                                <details className="faq-item" key={faq.question}>

                                    <summary>

                                        <span className="faq-number">
                                            0{index + 1}
                                        </span>

                                        <span className="faq-question">
                                            {faq.question}
                                        </span>

                                        <span className="faq-plus">+</span>

                                    </summary>

                                    <p>{faq.answer}</p>

                                </details>

                            ))}

                        </div>

                    </div>

                </section>


                {/* =================================
                    CALL TO ACTION
                ================================= */}

                <section className="cta-section">

                    <div className="cta-content">

                        <span className="cta-label">
                            YOUR JOURNEY STARTS HERE
                        </span>

                        <h2>
                            The Future Of Farming
                            <br />
                            Starts With <em>Knowledge.</em>
                        </h2>

                        <p>
                            Discover a better way to explore
                            agriculture with intelligent tools,
                            practical information and AgriStack.
                        </p>


                        <div className="cta-actions">

                            <Link to="/register" className="cta-button">
                                Get Started <span>↗</span>
                            </Link>

                            <Link to="/chat-ai" className="cta-secondary">
                                Explore AI Assistant
                            </Link>

                        </div>

                    </div>


                    <div className="cta-decoration">
                        ✳
                    </div>

                </section>

            </main>


            {/* =================================
                FOOTER
            ================================= */}

            <footer className="footer">

                <div className="footer-content">

                    <div className="footer-brand">

                        <Link to="/" className="footer-logo">
                            Agri<span>Stack.</span>
                        </Link>

                        <p>
                            Bringing agricultural knowledge
                            and intelligent technology together
                            for a smarter farming future.
                        </p>

                        <div className="footer-badge">
                            🌱 Growing With Technology
                        </div>

                    </div>


                    <div className="footer-links">

                        <h3>Explore</h3>

                        <a href="#top">Home</a>
                        <a href="#features">Our Solutions</a>
                        <a href="#how">How It Works</a>
                        <a href="#crops">Crops</a>

                    </div>


                    <div className="footer-links">

                        <h3>Platform</h3>

                        <Link to="/chat-ai">AI Assistant</Link>
                        <Link to="/weather-insights">Weather Insights</Link>
                        <Link to="/market-awar">Market Awareness</Link>
                        <Link to="/language-support">Languages</Link>

                    </div>


                    <div className="footer-links">

                        <h3>Get Started</h3>

                        <Link to="/register">Create Account</Link>
                        <Link to="/government-schemes">Government Schemes</Link>
                        <Link to="/project-check">Profit Analyzer</Link>
                        <a href="#faq">FAQs</a>

                    </div>

                </div>


                <div className="footer-bottom">

                    <p>
                        © {new Date().getFullYear()} AgriStack.
                        All rights reserved.
                    </p>

                    <p>
                        Designed For A Smarter Agricultural Future.
                    </p>

                </div>

            </footer>

        </div>

    );
}

export default Home;