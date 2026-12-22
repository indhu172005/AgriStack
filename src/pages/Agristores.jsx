import { useState } from "react";
import "../styles/AgriStore.css";

function AgricultureStore() {

    const [location, setLocation] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("Agricultural Stores");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const categories = [
        {
            id: 1,
            name: "Seed Shops",
            icon: "🌾",
            search: "Seed shops"
        },
        {
            id: 2,
            name: "Fertilizer Shops",
            icon: "🧪",
            search: "Fertilizer shops"
        },
        {
            id: 3,
            name: "Equipment Stores",
            icon: "🛠️",
            search: "Agricultural equipment stores"
        },
        {
            id: 4,
            name: "Pesticide Shops",
            icon: "🌿",
            search: "Agricultural pesticide shops"
        },
        {
            id: 5,
            name: "Tractor Dealers",
            icon: "🚜",
            search: "Tractor dealers"
        },
        {
            id: 6,
            name: "Agri Service Centres",
            icon: "🏢",
            search: "Agricultural service centres"
        }
    ];


    // Find stores using Google Maps
    const handleSearch = () => {

        if (!location.trim()) {

            setError("Please enter your location first.");
            return;

        }

        setError("");
        setLoading(true);

        const searchQuery = `${selectedCategory} near ${location}`;

        const mapsURL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(searchQuery)}`;

        window.open(mapsURL, "_blank", "noopener,noreferrer");

        setLoading(false);

    };


    // Get current location
    const handleCurrentLocation = () => {

        setError("");

        if (!navigator.geolocation) {

            setError("Your browser does not support location access.");
            return;

        }

        setLoading(true);

        navigator.geolocation.getCurrentPosition(

            (position) => {

                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                setLocation(`${latitude}, ${longitude}`);

                setLoading(false);

            },

            () => {

                setError(
                    "Unable to access your location. Please allow location permission or enter it manually."
                );

                setLoading(false);

            },

            {
                enableHighAccuracy: true,
                timeout: 10000
            }

        );

    };


    // Select category
    const handleCategorySelect = (category) => {

        setSelectedCategory(category.search);
        setError("");

    };


    return (

        <div className="agri-store-page">

            {/* Hero Section */}

            <section className="store-hero">

                <div className="store-hero-content">

                    <span className="store-tag">
                        🌱 AGRISTACK FARMING SERVICES
                    </span>

                    <h1>
                        Find Agricultural Stores <br />
                        <span>Near You</span>
                    </h1>

                    <p>
                        Discover nearby seed shops, fertilizer stores,
                        agricultural equipment dealers and farming
                        service centres with ease.
                    </p>

                </div>

                <div className="store-hero-emoji">
                    🚜
                </div>

            </section>


            {/* Search Section */}

            <section className="store-search-section">

                <div className="store-search-heading">

                    <span>EXPLORE NEARBY</span>

                    <h2>Where do you want to search?</h2>

                    <p>
                        Enter your location to discover agricultural
                        businesses around you.
                    </p>

                </div>


                <div className="store-search-box">

                    <div className="store-input-group">

                        <i className="fa-solid fa-location-dot"></i>

                        <input
                            type="text"
                            placeholder="Enter your city, area or location..."
                            value={location}
                            onChange={(event) => {
                                setLocation(event.target.value);
                                setError("");
                            }}
                        />

                    </div>


                    <button
                        className="current-location-btn"
                        onClick={handleCurrentLocation}
                        disabled={loading}
                    >

                        <i className="fa-solid fa-crosshairs"></i>

                        Use My Location

                    </button>


                    <button
                        className="store-search-btn"
                        onClick={handleSearch}
                        disabled={loading}
                    >

                        <i className="fa-solid fa-magnifying-glass"></i>

                        Find Nearby Stores

                    </button>

                </div>


                {error && (

                    <div className="store-error">

                        <i className="fa-solid fa-circle-exclamation"></i>

                        {error}

                    </div>

                )}


            </section>


            {/* Category Section */}

            <section className="store-category-section">

                <div className="store-section-heading">

                    <span>STORE CATEGORIES</span>

                    <h2>What Are You Looking For?</h2>

                    <p>
                        Choose the type of agricultural store you need.
                    </p>

                </div>


                <div className="store-category-grid">

                    {categories.map((category) => (

                        <button
                            key={category.id}
                            className={`store-category-card ${
                                selectedCategory === category.search
                                    ? "active"
                                    : ""
                            }`}
                            onClick={() => handleCategorySelect(category)}
                        >

                            <div className="store-category-icon">
                                {category.icon}
                            </div>

                            <h3>{category.name}</h3>

                            <span>
                                Find Nearby
                                <i className="fa-solid fa-arrow-right"></i>
                            </span>

                        </button>

                    ))}

                </div>

            </section>


            {/* General Search */}

            <section className="store-general-search">

                <div className="general-search-content">

                    <div className="general-search-icon">
                        🌍
                    </div>

                    <div>

                        <h2>Explore All Agricultural Stores</h2>

                        <p>
                            Find farming shops and agricultural
                            services around your selected location.
                        </p>

                    </div>

                </div>


                <button
                    onClick={() => {
                        setSelectedCategory("Agricultural Stores");
                        handleSearch();
                    }}
                    disabled={loading}
                >

                    Explore Stores

                    <i className="fa-solid fa-arrow-right"></i>

                </button>

            </section>


            {/* Information Section */}

            <section className="store-info-section">

                <h2>Why Use AgriStack Store Locator?</h2>

                <div className="store-info-grid">

                    <div className="store-info-card">

                        <span>📍</span>

                        <h3>Easy Location Search</h3>

                        <p>
                            Search agricultural businesses using
                            your location.
                        </p>

                    </div>


                    <div className="store-info-card">

                        <span>🌾</span>

                        <h3>Multiple Categories</h3>

                        <p>
                            Explore seed shops, fertilizer stores
                            and farming equipment dealers.
                        </p>

                    </div>


                    <div className="store-info-card">

                        <span>🗺️</span>

                        <h3>Map Navigation</h3>

                        <p>
                            View matching businesses and directions
                            using Google Maps.
                        </p>

                    </div>

                </div>

            </section>


            {/* Disclaimer */}

            <div className="store-disclaimer">

                <i className="fa-solid fa-circle-info"></i>

                Store listings, availability and business details
                are provided by Google Maps. Please verify business
                hours and contact details before visiting.

            </div>

        </div>

    );

}

export default AgricultureStore;