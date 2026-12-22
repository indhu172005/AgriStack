import { useMemo, useState } from "react";
import "../styles/GovernmentSchemes.css";

const schemesData = [
    {
        id: 1,
        title: "PM-KISAN Samman Nidhi",
        category: "Central Agriculture",
        department: "Government of India",
        benefit: "₹6,000 per year",
        description:
            "Financial assistance to eligible landholding farmer families through Direct Benefit Transfer.",
        eligibility:
            "Eligible landholding farmer families, subject to scheme exclusion criteria.",
        website: "https://pmkisan.gov.in/",
        icon: "💰",
        tag: "Income Support",
        color: "green"
    },
    {
        id: 2,
        title: "Pradhan Mantri Fasal Bima Yojana",
        category: "Central Agriculture",
        department: "Government of India",
        benefit: "Crop Insurance",
        description:
            "Provides crop insurance protection against notified natural risks and crop losses.",
        eligibility:
            "Farmers growing crops notified by the respective state under the scheme.",
        website: "https://pmfby.gov.in/",
        icon: "🌾",
        tag: "Crop Protection",
        color: "blue"
    },
    {
        id: 3,
        title: "Pradhan Mantri Krishi Sinchayee Yojana",
        category: "Irrigation",
        department: "Government of India",
        benefit: "Irrigation Assistance",
        description:
            "Promotes efficient water use and improved irrigation facilities, including drip and sprinkler systems.",
        eligibility:
            "Eligibility and assistance depend on the applicable component and state guidelines.",
        website: "https://pmksy.gov.in/",
        icon: "💧",
        tag: "Water Management",
        color: "blue"
    },
    {
        id: 4,
        title: "Kisan Credit Card",
        category: "Central Agriculture",
        department: "Government of India",
        benefit: "Agricultural Credit",
        description:
            "Provides eligible farmers with access to institutional credit for agricultural and allied activities.",
        eligibility:
            "Eligible farmers and other permitted agricultural borrowers, subject to bank guidelines.",
        website: "https://www.pmkisan.gov.in/",
        icon: "🏦",
        tag: "Farmer Finance",
        color: "orange"
    },
    {
        id: 5,
        title: "High-Yielding Mulberry Plantation Assistance",
        category: "Sericulture",
        department: "Tamil Nadu Department of Sericulture",
        benefit: "75% Subsidy",
        amount: "Up to ₹10,500 per acre",
        description:
            "Financial assistance for planting high-yielding mulberry varieties such as V1, MR2, S series and G4.",
        eligibility:
            "Published requirements include irrigation facilities, prescribed planting density and paired-row plantation. Plantation extent: 1 to 5 acres.",
        website: "https://www.tnagrisnet.tn.gov.in/people_app/sericulture_schemes.html",
        icon: "🌿",
        tag: "Mulberry Special",
        color: "green"
    },
    {
        id: 6,
        title: "Separate Silkworm Rearing Shed Assistance",
        category: "Sericulture",
        department: "Tamil Nadu Department of Sericulture",
        benefit: "30% Subsidy",
        amount: "Up to ₹1,20,000",
        description:
            "Financial assistance for constructing a separate silkworm rearing shed for sericulture farmers.",
        eligibility:
            "Published requirements include at least one acre of mulberry plantation and a shed above 1,000 square feet.",
        website: "https://www.tnagrisnet.tn.gov.in/people_app/sericulture_schemes.html",
        icon: "🏠",
        tag: "Silkworm Rearing",
        color: "orange"
    },
    {
        id: 7,
        title: "Silkworm Rearing Appliances Assistance",
        category: "Sericulture",
        department: "Tamil Nadu Department of Sericulture",
        benefit: "75% Subsidy",
        amount: "Equipment assistance up to ₹52,500",
        description:
            "Assistance for silkworm rearing appliances and improved farm equipment.",
        eligibility:
            "Published requirements include rearing 4 to 5 silkworm crops annually and establishing prescribed rearing racks.",
        website: "https://www.tnagrisnet.tn.gov.in/people_app/sericulture_schemes.html",
        icon: "🧺",
        tag: "Farm Equipment",
        color: "green"
    },
    {
        id: 8,
        title: "Eri Food Plant Cultivation Assistance",
        category: "Sericulture",
        department: "Central Sericulture Scheme",
        benefit: "90% Subsidy",
        amount: "Assistance varies by beneficiary category",
        description:
            "Support for cultivation of food plants such as castor used in Eri silkworm rearing.",
        eligibility:
            "Published requirements include prescribed castor varieties, planting density and plantation extent. Assistance is category-specific.",
        website: "https://www.tnagrisnet.tn.gov.in/people_app/sericulture_schemes.html",
        icon: "🌱",
        tag: "Eri Silk",
        color: "green"
    },
    {
        id: 9,
        title: "Eri Silkworm Rearing Shed Assistance",
        category: "Sericulture",
        department: "Central Sericulture Scheme",
        benefit: "90% Subsidy",
        amount: "Up to ₹90,000 for eligible SC/ST farmers",
        description:
            "Financial assistance for establishing Eri silkworm rearing sheds.",
        eligibility:
            "Published conditions include prescribed castor plantation extent and a shed above 500 square feet.",
        website: "https://www.tnagrisnet.tn.gov.in/people_app/sericulture_schemes.html",
        icon: "🏡",
        tag: "Eri Silk",
        color: "orange"
    },
    {
        id: 10,
        title: "Chawkie Rearing Centre Assistance",
        category: "Sericulture",
        department: "Central Sericulture Scheme",
        benefit: "75% - 90% Subsidy",
        amount: "Up to ₹10,80,000 for eligible SC/ST beneficiaries",
        description:
            "Support for establishing Chawkie Rearing Centres to provide young silkworms to farmers.",
        eligibility:
            "Includes training, prescribed mulberry plantation, drip irrigation, trained workers and rearing infrastructure.",
        website: "https://www.tnagrisnet.tn.gov.in/people_app/sericulture_schemes.html",
        icon: "🐛",
        tag: "Silkworm Development",
        color: "green"
    },
    {
        id: 11,
        title: "Mulberry Kissan Nursery Assistance",
        category: "Sericulture",
        department: "Central Sericulture Scheme",
        benefit: "75% - 90% Subsidy",
        amount: "Up to ₹1,35,000 for eligible SC/ST beneficiaries",
        description:
            "Financial assistance for establishing mulberry nurseries to produce and supply mulberry planting materials.",
        eligibility:
            "Requires suitable land, irrigation facilities and prescribed mulberry nursery planting conditions.",
        website: "https://www.tnagrisnet.tn.gov.in/people_app/sericulture_schemes.html",
        icon: "🌳",
        tag: "Mulberry Special",
        color: "green"
    },
    {
        id: 12,
        title: "Sericulture Farmer Cash Awards",
        category: "Sericulture",
        department: "Tamil Nadu Department of Sericulture",
        benefit: "Cash Awards",
        description:
            "Recognition and cash awards for eligible high-performing sericulture farmers at state and district levels.",
        eligibility:
            "Assessment includes cocoon production and transactions through government cocoon markets.",
        website: "https://www.tnagrisnet.tn.gov.in/people_app/sericulture_schemes.html",
        icon: "🏆",
        tag: "Farmer Recognition",
        color: "orange"
    }
];

const categories = [
    "All Schemes",
    "Central Agriculture",
    "Irrigation",
    "Sericulture"
];

function GovernmentSchemes() {

    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All Schemes");

    const filteredSchemes = useMemo(() => {

        const searchText = search.trim().toLowerCase();

        return schemesData.filter((scheme) => {

            const matchesSearch = [
                scheme.title,
                scheme.description,
                scheme.category,
                scheme.department,
                scheme.tag,
                scheme.benefit
            ].some((value) =>
                value.toLowerCase().includes(searchText)
            );

            const matchesCategory =
                selectedCategory === "All Schemes" ||
                scheme.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });

    }, [search, selectedCategory]);

    const sericultureCount = schemesData.filter(
        (scheme) => scheme.category === "Sericulture"
    ).length;

    const resetFilters = () => {
        setSearch("");
        setSelectedCategory("All Schemes");
    };

    return (

        <main className="government-schemes-page">

            {/* ================= HERO ================= */}

            <section className="government-hero">

                <div className="government-hero-content">

                    <span className="government-badge">
                        🇮🇳 FARMER WELFARE & DEVELOPMENT
                    </span>

                    <h1>
                        Government
                        <span> Schemes & Subsidies</span>
                    </h1>

                    <p>
                        Discover government support for farmers.
                        Explore financial assistance, crop insurance,
                        irrigation benefits, agricultural development
                        and special sericulture programmes.
                    </p>

                    <div className="government-hero-actions">

                        <a href="#schemes-library">
                            Explore Schemes <span>→</span>
                        </a>

                        <a
                            href="https://www.tnagrisnet.tn.gov.in/people_app/sericulture_schemes.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="government-secondary-btn"
                        >
                            Sericulture Support ↗
                        </a>

                    </div>

                </div>

                <div className="government-hero-icon">
                    <div className="government-icon-circle">
                        🏛️
                    </div>

                    <span>Supporting Indian Farmers</span>
                </div>

                <div className="government-hero-decoration">
                    🌿
                </div>

            </section>


            {/* ================= STATISTICS ================= */}

            <section className="government-stats">

                <div className="government-stat-card">
                    <span>📋</span>
                    <h2>{schemesData.length}</h2>
                    <p>Listed Schemes</p>
                </div>

                <div className="government-stat-card">
                    <span>🌿</span>
                    <h2>{sericultureCount}</h2>
                    <p>Sericulture Schemes</p>
                </div>

                <div className="government-stat-card">
                    <span>💧</span>
                    <h2>4</h2>
                    <p>Support Categories</p>
                </div>

                <div className="government-stat-card">
                    <span>🇮🇳</span>
                    <h2>Central & State</h2>
                    <p>Government Programmes</p>
                </div>

            </section>


            {/* ================= INTRODUCTION ================= */}

            <section className="government-intro">

                <span className="government-section-label">
                    AGRICULTURAL DEVELOPMENT
                </span>

                <h2>
                    Find the Right
                    <strong> Government Support</strong>
                </h2>

                <p>
                    Explore available programmes designed to improve
                    agricultural productivity, support farmer income,
                    strengthen irrigation and develop the sericulture sector.
                </p>

            </section>


            {/* ================= SCHEME LIBRARY ================= */}

            <section
                className="government-scheme-library"
                id="schemes-library"
            >

                <div className="government-library-heading">

                    <div>
                        <span className="government-section-label">
                            SCHEME DIRECTORY
                        </span>

                        <h2>Explore Available Schemes</h2>

                        <p>
                            Search for a scheme or select a category
                            to find relevant assistance.
                        </p>
                    </div>

                    <div className="government-library-count">
                        <strong>{filteredSchemes.length}</strong>
                        <span>Available Results</span>
                    </div>

                </div>


                {/* SEARCH */}

                <div className="government-search">

                    <span className="government-search-icon">🔍</span>

                    <input
                        type="search"
                        placeholder="Search PM-KISAN, Mulberry, Irrigation..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        aria-label="Search government schemes"
                    />

                    {search && (
                        <button
                            type="button"
                            onClick={() => setSearch("")}
                            aria-label="Clear search"
                        >
                            ✕
                        </button>
                    )}

                </div>


                {/* CATEGORY FILTERS */}

                <div className="government-filters">

                    {categories.map((category) => (

                        <button
                            type="button"
                            key={category}
                            className={
                                selectedCategory === category
                                    ? "active"
                                    : ""
                            }
                            onClick={() => setSelectedCategory(category)}
                        >
                            {category}
                        </button>

                    ))}

                </div>


                <div className="government-result-info">

                    <p>
                        Showing <strong>{filteredSchemes.length}</strong> of{" "}
                        <strong>{schemesData.length}</strong> schemes
                    </p>

                    {(search || selectedCategory !== "All Schemes") && (
                        <button
                            type="button"
                            onClick={resetFilters}
                        >
                            Clear all filters ↺
                        </button>
                    )}

                </div>


                {/* SCHEME CARDS */}

                {filteredSchemes.length > 0 ? (

                    <div className="government-scheme-grid">

                        {filteredSchemes.map((scheme) => (

                            <article
                                className="government-scheme-card"
                                key={scheme.id}
                            >

                                <div className="government-card-top">

                                    <div className="government-scheme-icon">
                                        {scheme.icon}
                                    </div>

                                    <span className="government-scheme-tag">
                                        {scheme.tag}
                                    </span>

                                </div>

                                <span className="government-scheme-category">
                                    {scheme.category}
                                </span>

                                <h3>{scheme.title}</h3>

                                <p className="government-department">
                                    🏢 {scheme.department}
                                </p>


                                {/* BENEFIT */}

                                <div className={`government-benefit ${scheme.color}`}>

                                    <span>SCHEME BENEFIT</span>

                                    <h4>{scheme.benefit}</h4>

                                    {scheme.amount && (
                                        <p>{scheme.amount}</p>
                                    )}

                                </div>


                                {/* DESCRIPTION */}

                                <div className="government-description">
                                    <span>About this scheme</span>
                                    <p>{scheme.description}</p>
                                </div>


                                {/* ELIGIBILITY */}

                                <div className="government-eligibility">
                                    <span>✓</span>

                                    <div>
                                        <strong>Eligibility</strong>
                                        <p>{scheme.eligibility}</p>
                                    </div>
                                </div>


                                {/* WEBSITE */}

                                <a
                                    href={scheme.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="government-website-btn"
                                >
                                    View Official Details
                                    <span>↗</span>
                                </a>

                            </article>

                        ))}

                    </div>

                ) : (

                    <div className="government-empty">

                        <span>🔎</span>

                        <h3>No Schemes Found</h3>

                        <p>
                            We couldn't find any schemes matching your search.
                            Try another keyword or category.
                        </p>

                        <button
                            type="button"
                            onClick={resetFilters}
                        >
                            Clear Filters
                        </button>

                    </div>

                )}

            </section>


            {/* ================= SERICULTURE HIGHLIGHT ================= */}

            <section className="government-sericulture">

                <div className="government-sericulture-visual">
                    <span>🐛</span>
                    <div>🌿</div>
                </div>

                <div className="government-sericulture-content">

                    <span className="government-section-label">
                        SPECIAL SUPPORT FOR SILK FARMERS
                    </span>

                    <h2>
                        Grow Mulberry.
                        <strong> Develop Sericulture.</strong>
                    </h2>

                    <p>
                        Discover assistance for high-yielding mulberry
                        plantations, silkworm rearing sheds, rearing
                        appliances, Eri silk development, Chawkie
                        rearing centres and mulberry nurseries.
                    </p>

                    <div className="government-sericulture-points">

                        <span>✓ Mulberry Plantation</span>
                        <span>✓ Silkworm Rearing</span>
                        <span>✓ Farm Equipment</span>
                        <span>✓ Eri Silk Development</span>

                    </div>

                    <a
                        href="https://www.tnagrisnet.tn.gov.in/people_app/sericulture_schemes.html"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Explore Sericulture Schemes ↗
                    </a>

                </div>

            </section>


            {/* ================= APPLICATION GUIDANCE ================= */}

            <section className="government-application">

                <div className="government-application-heading">

                    <span className="government-section-label">
                        HOW TO GET STARTED
                    </span>

                    <h2>How to Explore a Scheme</h2>

                    <p>
                        Follow these general steps before applying
                        for government assistance.
                    </p>

                </div>

                <div className="government-steps">

                    <div className="government-step">
                        <span>01</span>
                        <h3>Find a Scheme</h3>
                        <p>
                            Search for a programme related to your
                            agricultural activity.
                        </p>
                    </div>

                    <div className="government-step">
                        <span>02</span>
                        <h3>Check Eligibility</h3>
                        <p>
                            Read the official guidelines and confirm
                            the applicable requirements.
                        </p>
                    </div>

                    <div className="government-step">
                        <span>03</span>
                        <h3>Prepare Documents</h3>
                        <p>
                            Check the documents requested by the
                            relevant department or authority.
                        </p>
                    </div>

                    <div className="government-step">
                        <span>04</span>
                        <h3>Contact Department</h3>
                        <p>
                            Apply through the official portal or
                            contact the responsible local office.
                        </p>
                    </div>

                </div>

            </section>


            {/* ================= IMPORTANT NOTICE ================= */}

            <section className="government-notice">

                <div className="government-notice-icon">
                    ℹ️
                </div>

                <div>
                    <h3>Important Information for Farmers</h3>

                    <p>
                        Scheme benefits, subsidy amounts, application
                        periods and eligibility conditions may change.
                        The information displayed on AgriStack is for
                        general guidance and educational purposes.
                        Always verify the latest details with the
                        respective government department or official
                        scheme portal before applying. Inclusion here
                        does not guarantee eligibility or approval.
                    </p>
                </div>

            </section>

        </main>
    );
}

export default GovernmentSchemes;