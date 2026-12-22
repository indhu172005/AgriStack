import { Link } from "react-router-dom";
import "../styles/Aboutus.css";

const IMAGES = {
    hero: "/images/crops/Aboutus/about1.jpg",
    farm1: "/images/crops/Aboutus/about%202.jpg",
    farm2: "/images/crops/Aboutus/about%203.jpg",
    farm3: "/images/crops/Aboutus/about%204.jpg",
    banner: "/images/crops/Aboutus/about%205.jpg",
    why1: "/about/why-1.svg",
    why2: "/about/why-2.svg",
    developer: "images/crops/developer.jpg"
};

const bg = (src) => ({
    "--img": `url("${src}")`
});

function About() {

    const stats = [
        { value: "AI", label: "Smart Farming Assistant", icon: "🤖" },
        { value: "24/7", label: "Digital Accessibility", icon: "🌐" },
        { value: "2", label: "Language Options", icon: "🗣️" },
        { value: "8+", label: "Digital Features", icon: "🚀" }
    ];

    const highlights = [
        "AI-powered agricultural assistance",
        "Crop, soil and weather information",
        "Sericulture and mulberry guidance",
        "Simple and accessible digital tools"
    ];

    const reasons = [
        {
            icon: "💡",
            title: "Accessible Knowledge",
            text: "Agricultural information presented in a simple and understandable way, helping users explore useful knowledge."
        },
        {
            icon: "🌿",
            title: "Informed Decisions",
            text: "Explore crop, soil, weather and market information to support better farming decisions."
        },
        {
            icon: "🤝",
            title: "Agriculture-Focused",
            text: "A digital platform developed around the information needs of farmers, students and agriculture enthusiasts."
        }
    ];

    const features = [
        {
            icon: "🤖",
            title: "AI Farming Assistant",
            text: "Ask agriculture-related questions and receive AI-generated guidance in simple language."
        },
        {
            icon: "🌱",
            title: "Crop Guidance",
            text: "Explore crop selection, cultivation methods and important crop management practices."
        },
        {
            icon: "🌦️",
            title: "Weather Insights",
            text: "Explore current weather conditions and forecasts to help plan farming activities."
        },
        {
            icon: "🧪",
            title: "Soil Health",
            text: "Understand soil properties, nutrient requirements and soil management information."
        },
        {
            icon: "📈",
            title: "Market Information",
            text: "Explore agricultural market information to support selling and planning decisions."
        },
        {
            icon: "📊",
            title: "Farm Management",
            text: "Organize farm information and explore useful tools for managing farming activities."
        },
        {
            icon: "🧵",
            title: "Sericulture Support",
            text: "Learn about mulberry cultivation, silkworm rearing and cocoon production practices."
        },
        {
            icon: "🗣️",
            title: "Language Support",
            text: "Access language options designed to make agricultural information easier to understand."
        }
    ];

    const technologies = [
        {
            icon: "⚛️",
            name: "React.js",
            description: "Component-based frontend development"
        },
        {
            icon: "🐍",
            name: "Python",
            description: "Backend logic and API development"
        },
        {
            icon: "🗄️",
            name: "MySQL",
            description: "Structured database management"
        },
        {
            icon: "🌐",
            name: "HTML & CSS",
            description: "Website structure and visual design"
        },
        {
            icon: "⚡",
            name: "JavaScript",
            description: "Interactive application functionality"
        },
        {
            icon: "🤖",
            name: "Google Gemini AI",
            description: "AI-powered agricultural assistance"
        }
    ];

    return (
        <main className="about-page">

            {/* HERO SECTION */}

            <section
                className="ab-hero"
                style={bg(IMAGES.hero)}
            >

                <div className="ab-hero-overlay"></div>

                <div className="ab-hero-inner">

                    <span className="ab-hero-tag">
                        🌿 INTELLIGENCE FOR AGRICULTURE
                    </span>

                    <h1>
                        Discover <span>AgriStack</span>
                    </h1>

                    <p>
                        Bringing agricultural knowledge and modern
                        technology together to create a smarter,
                        more connected farming experience.
                    </p>

                    <div className="ab-hero-actions">

                        <Link to="/" className="ab-btn">
                            Explore Platform <span>→</span>
                        </Link>

                        <a href="#developer" className="ab-text-link">
                            Meet the Developer ↓
                        </a>

                    </div>

                    <nav className="ab-breadcrumb" aria-label="Breadcrumb">
                        <Link to="/">Home</Link>
                        <span>/</span>
                        <strong>About Us</strong>
                    </nav>

                </div>

                <div className="ab-hero-bottom">
                    <span>AGRICULTURE</span>
                    <span>TECHNOLOGY</span>
                    <span>INNOVATION</span>
                </div>

            </section>


            {/* ABOUT AGRISTACK */}

            <section className="ab-section ab-about">

                <div className="ab-about-text">

                    <span className="ab-kicker">
                        WHO WE ARE
                    </span>

                    <h2>
                        Smart Farming,
                        <span> Made Simple.</span>
                    </h2>

                    <p>
                        AgriStack is an intelligent agriculture assistance
                        platform designed to make useful agricultural
                        information easier to find, understand and explore.
                    </p>

                    <p>
                        It brings together AI-powered assistance, crop
                        guidance, weather insights, soil health awareness,
                        market information and digital farming tools
                        within one platform.
                    </p>

                    <div className="ab-stats">

                        {stats.map((stat, index) => (

                            <div className="ab-stat" key={index}>

                                <span className="ab-stat-icon">
                                    {stat.icon}
                                </span>

                                <strong>{stat.value}</strong>

                                <span className="ab-stat-label">
                                    {stat.label}
                                </span>

                            </div>

                        ))}

                    </div>

                    <Link to="/" className="ab-btn ab-btn-green">
                        Explore AgriStack →
                    </Link>

                </div>


                <div className="ab-about-visual">

                    <div className="ab-collage">

                        <div
                            className="ab-photo ab-photo-wide"
                            style={bg(IMAGES.farm1)}
                            role="img"
                            aria-label="Agricultural farmland"
                        ></div>

                        <div
                            className="ab-photo ab-photo-tall"
                            style={bg(IMAGES.farm2)}
                            role="img"
                            aria-label="Green agricultural field"
                        ></div>

                        <div
                            className="ab-photo ab-photo-small"
                            style={bg(IMAGES.farm3)}
                            role="img"
                            aria-label="Farming and agriculture"
                        ></div>

                        <div className="ab-collage-card">
                            <span>🌾</span>
                            <div>
                                <strong>Growing Together</strong>
                                <small>Knowledge for better farming</small>
                            </div>
                        </div>

                    </div>

                </div>


                <div className="ab-about-side">

                    <span className="ab-kicker">
                        OUR APPROACH
                    </span>

                    <h3>
                        Where Agricultural Knowledge Meets Technology
                    </h3>

                    <p>
                        Our aim is to bring different agricultural
                        information resources together and make them
                        easier to explore through a single digital platform.
                    </p>

                    <ul className="ab-checklist">

                        {highlights.map((item, index) => (

                            <li key={index}>
                                <span>✓</span>
                                {item}
                            </li>

                        ))}

                    </ul>

                    <small>
                        * Features and information are subject to the
                        current platform implementation.
                    </small>

                </div>

            </section>


            {/* IMAGE BANNER */}

            <section
                className="ab-banner"
                style={bg(IMAGES.banner)}
            >

                <div className="ab-banner-overlay"></div>

                <div className="ab-banner-inner">

                    <span className="ab-kicker ab-kicker-light">
                        THE AGRISTACK IDEA
                    </span>

                    <h2>
                        Growing Ideas.
                        <br />
                        Empowering Agriculture.
                    </h2>

                    <p>
                        Combining agricultural knowledge with intelligent
                        digital solutions to make farming information
                        more accessible.
                    </p>

                    <Link to="/" className="ab-btn ab-btn-outline">
                        Discover AgriStack →
                    </Link>

                </div>

            </section>


            {/* WHY AGRISTACK */}

            <section className="ab-section ab-why">

                <div className="ab-why-visual">

                    <div
                        className="ab-photo ab-why-photo-one"
                        style={bg(IMAGES.why1)}
                    ></div>

                    <div
                        className="ab-photo ab-why-photo-two"
                        style={bg(IMAGES.why2)}
                    ></div>

                    <div className="ab-why-card ab-why-card-one">
                        <span>🎯</span>
                        <strong>Our Mission</strong>
                        <p>
                            Making agricultural knowledge and useful
                            digital tools easier to access.
                        </p>
                    </div>

                    <div className="ab-why-card ab-why-card-two">
                        <span>🚀</span>
                        <strong>Our Vision</strong>
                        <p>
                            Encouraging a future where technology
                            supports smarter and sustainable farming.
                        </p>
                    </div>

                </div>


                <div className="ab-why-content">

                    <span className="ab-kicker">
                        WHY AGRISTACK?
                    </span>

                    <h2>
                        A Digital Companion for Modern Agriculture
                    </h2>

                    <p className="ab-why-intro">
                        Agriculture needs knowledge, accessibility
                        and innovation. AgriStack brings these ideas
                        together in one digital experience.
                    </p>

                    <div className="ab-reasons">

                        {reasons.map((reason, index) => (

                            <div className="ab-reason" key={index}>

                                <div className="ab-reason-icon">
                                    {reason.icon}
                                </div>

                                <div>
                                    <h4>{reason.title}</h4>
                                    <p>{reason.text}</p>
                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>


            {/* FEATURES */}

            <section className="ab-section ab-tint">

                <div className="ab-heading">

                    <span className="ab-kicker">
                        EXPLORE OUR PLATFORM
                    </span>

                    <h2>
                        Everything Agriculture, In One Place
                    </h2>

                    <p>
                        Explore digital features designed around
                        agricultural information and farming needs.
                    </p>

                </div>

                <div className="ab-feature-grid">

                    {features.map((feature, index) => (

                        <article className="ab-feature" key={index}>

                            <div className="ab-feature-top">
                                <div className="ab-icon-box">
                                    {feature.icon}
                                </div>

                                <span className="ab-feature-number">
                                    0{index + 1}
                                </span>
                            </div>

                            <h3>{feature.title}</h3>

                            <p>{feature.text}</p>

                            <div className="ab-feature-line"></div>

                        </article>

                    ))}

                </div>

            </section>


            {/* DEVELOPER PROFILE */}

            <section className="ab-section ab-developer-section" id="developer">

                <div className="ab-heading">

                    <span className="ab-kicker">
                        THE PERSON BEHIND THE PLATFORM
                    </span>

                    <h2>
                        Meet Your AgriStack Developer
                    </h2>

                    <p>
                        A journey of agricultural education,
                        technology and continuous learning.
                    </p>

                </div>


                <div className="ab-developer">

                    <div className="ab-developer-photo">

                        <div className="ab-developer-image-frame">

                            <img
                                src={IMAGES.developer}
                                alt="Portrait of AgriStack developer Indhu Pragash"
                                loading="lazy"
                            />

                        </div>

                        <div className="ab-photo-caption">
                            <span>🌱</span>
                            <div>
                                <strong>Passion Meets Innovation</strong>
                                <small>Building AgriStack</small>
                            </div>
                        </div>

                        <div className="ab-photo-decoration"></div>

                    </div>


                    <div className="ab-developer-text">

                        <span className="ab-developer-tag">
                            PROJECT DEVELOPER
                        </span>

                        <h2>Indhu Pragash</h2>

                        <h4>
                            B.Sc. (Hons.) Sericulture
                        </h4>

                        <div className="ab-developer-divider"></div>

                        <p>
                            Hello! I am a Sericulture graduate with
                            an interest in software development and
                            emerging technologies.
                        </p>

                        <p>
                            My academic background introduced me to
                            agriculture and sericulture, while my
                            technical learning helped me explore
                            web development, programming and databases.
                        </p>

                        <p>
                            AgriStack is a project that brings these
                            two areas together. Through this platform,
                            I aim to explore how technologies such as
                            React.js, Python, MySQL and Artificial
                            Intelligence can be used to build useful
                            digital solutions for agriculture.
                        </p>

                        <div className="ab-skills">

                            <span>React.js</span>
                            <span>Python</span>
                            <span>MySQL</span>
                            <span>JavaScript</span>
                            <span>HTML</span>
                            <span>CSS</span>

                        </div>

                        <div className="ab-links">

                            <a
                                href="https://github.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                            >
                                GitHub <span>↗</span>
                            </a>

                            <a
                                href="https://www.linkedin.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                            >
                                LinkedIn <span>↗</span>
                            </a>

                        </div>

                    </div>

                </div>

            </section>


            {/* TECHNOLOGIES */}

            <section className="ab-section ab-tint">

                <div className="ab-heading">

                    <span className="ab-kicker">
                        TECHNOLOGY STACK
                    </span>

                    <h2>
                        Built With Modern Technologies
                    </h2>

                    <p>
                        The technologies used in developing the
                        AgriStack platform.
                    </p>

                </div>

                <div className="ab-tech-grid">

                    {technologies.map((tech, index) => (

                        <article className="ab-tech" key={index}>

                            <div className="ab-tech-icon">
                                {tech.icon}
                            </div>

                            <h3>{tech.name}</h3>

                            <p>{tech.description}</p>

                        </article>

                    ))}

                </div>

            </section>


            {/* CLOSING SECTION */}

            <section className="ab-closing">

                <div className="ab-closing-content">

                    <span>🌿 THE FUTURE OF FARMING</span>

                    <h2>
                        Let's Grow a Smarter
                        <br />
                        Agricultural Future.
                    </h2>

                    <p>
                        AgriStack – Smart Farming, Better Tomorrow.
                    </p>

                    <Link to="/" className="ab-btn ab-btn-light">
                        Discover AgriStack <span>→</span>
                    </Link>

                </div>

                <div className="ab-closing-decoration">
                    🌾
                </div>

            </section>

        </main>
    );
}

export default About;