import { useEffect, useState } from "react";
import "../styles/Marketawarness.css";

const API_URL =
    "https://api.dharun.dev/v1/mandi?state=Tamil%20Nadu&limit=1000";

function MarketAwareness() {

    const [marketData, setMarketData] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedDistrict, setSelectedDistrict] = useState("All");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [lastUpdated, setLastUpdated] = useState("");

    async function fetchMarketPrices() {

        try {
            setLoading(true);
            setError("");

            const response = await fetch(API_URL);
            const body = await response.json();

            if (!response.ok) {
                throw new Error(
                    body.error?.message || "Unable to fetch market prices"
                );
            }

            const records = Array.isArray(body.data) ? body.data : [];

            const formattedData = records.map((item, index) => {

                const crop = item.commodity || item.crop || "Unknown";

                return {
                    id: index + 1,
                    crop,
                    variety: item.variety || "General",
                    district: item.district || "Not available",
                    market: item.market || "Not available",

                    min: Number(item.min_price ?? item.min ?? 0),
                    max: Number(item.max_price ?? item.max ?? 0),
                    modal: Number(item.modal_price ?? item.modal ?? 0),

                    date: item.arrival_date || item.date || "",
                    category: getCategory(crop)
                };
            });

            setMarketData(formattedData);
            setLastUpdated(new Date().toLocaleString("en-IN"));

        } catch (err) {

            console.error("Market API Error:", err);
            setError(err.message);

        } finally {
            setLoading(false);
        }
    }

    function getCategory(crop) {

        const name = crop.toLowerCase();

        if (
            ["tomato", "onion", "potato", "brinjal",
             "cabbage", "carrot", "chilli", "beans"]
                .some(item => name.includes(item))
        ) {
            return "Vegetables";
        }

        if (
            ["banana", "mango", "apple", "grapes",
             "papaya", "guava", "orange"]
                .some(item => name.includes(item))
        ) {
            return "Fruits";
        }

        if (
            ["gram", "dal", "pulse", "lentil",
             "cowpea", "pea"]
                .some(item => name.includes(item))
        ) {
            return "Pulses";
        }

        if (
            ["groundnut", "sesame", "sunflower",
             "castor", "mustard"]
                .some(item => name.includes(item))
        ) {
            return "Oilseeds";
        }

        if (
            ["pepper", "ginger", "garlic",
             "turmeric", "cardamom"]
                .some(item => name.includes(item))
        ) {
            return "Spices";
        }

        return "Cereals & Other Crops";
    }

    useEffect(() => {
        fetchMarketPrices();
    }, []);

    const categories = [
        "All",
        ...new Set(marketData.map(item => item.category))
    ];

    const districts = [
        "All",
        ...new Set(marketData.map(item => item.district))
    ];

    const filteredData = marketData.filter(item => {

        const matchesSearch =
            item.crop.toLowerCase().includes(search.toLowerCase()) ||
            item.variety.toLowerCase().includes(search.toLowerCase()) ||
            item.market.toLowerCase().includes(search.toLowerCase());

        const matchesCategory =
            selectedCategory === "All" ||
            item.category === selectedCategory;

        const matchesDistrict =
            selectedDistrict === "All" ||
            item.district === selectedDistrict;

        return matchesSearch && matchesCategory && matchesDistrict;
    });

    const uniqueCrops = new Set(
        marketData.map(item => item.crop)
    ).size;

    const uniqueMarkets = new Set(
        marketData.map(item => item.market)
    ).size;

    if (loading) {
        return (
            <div className="market-page">
                <div className="market-header">
                    <h1>Market Awareness</h1>
                    <p>Fetching the latest agricultural market prices...</p>
                </div>
                <div className="no-market-data">
                    <h3>Loading market prices...</h3>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="market-page">
                <div className="market-header">
                    <h1>Market Awareness</h1>
                    <p>Unable to load market information.</p>
                </div>

                <div className="no-market-data">
                    <h3>⚠️ Market Data Error</h3>
                    <p>{error}</p>

                    <button onClick={fetchMarketPrices}>
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="market-page">

            <section className="market-header">

                <span className="market-tag">
                    LIVE AGRICULTURAL MARKET INFORMATION
                </span>

                <h1>Market Awareness</h1>

                <p>
                    Explore agricultural commodity prices across
                    Tamil Nadu markets before selling your harvest.
                </p>

                <button
                    className="market-refresh-btn"
                    onClick={fetchMarketPrices}
                >
                    🔄 Refresh Prices
                </button>

                <p>
                    Last fetched: {lastUpdated}
                </p>

            </section>

            <section className="market-info">

                <div className="market-info-card">
                    <span>🌾</span>
                    <h2>{uniqueCrops}</h2>
                    <p>Available Commodities</p>
                </div>

                <div className="market-info-card">
                    <span>🏪</span>
                    <h2>{uniqueMarkets}</h2>
                    <p>Markets Covered</p>
                </div>

                <div className="market-info-card">
                    <span>📍</span>
                    <h2>{districts.length - 1}</h2>
                    <p>Districts Covered</p>
                </div>

                <div className="market-info-card">
                    <span>📊</span>
                    <h2>{marketData.length}</h2>
                    <p>Price Records</p>
                </div>

            </section>

            <section className="market-search-section">

                <h2>Explore Market Prices</h2>

                <p>
                    Search agricultural products and filter
                    prices by category or district.
                </p>

                <div className="market-filters">

                    <input
                        type="text"
                        placeholder="🔍 Search crop, variety or market..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />

                    <select
                        value={selectedCategory}
                        onChange={e => setSelectedCategory(e.target.value)}
                    >
                        {categories.map(category => (
                            <option key={category} value={category}>
                                {category === "All"
                                    ? "All Categories"
                                    : category}
                            </option>
                        ))}
                    </select>

                    <select
                        value={selectedDistrict}
                        onChange={e => setSelectedDistrict(e.target.value)}
                    >
                        {districts.map(district => (
                            <option key={district} value={district}>
                                {district === "All"
                                    ? "All Districts"
                                    : district}
                            </option>
                        ))}
                    </select>

                </div>

                <div className="market-results-count">
                    Showing <strong>{filteredData.length}</strong> of{" "}
                    <strong>{marketData.length}</strong> records
                </div>

            </section>

            <section className="market-price-grid">

                {filteredData.length > 0 ? (

                    filteredData.map(item => (

                        <div className="price-card" key={item.id}>

                            <div className="price-card-header">

                                <div className="crop-icon">
                                    🌱
                                </div>

                                <div>
                                    <h3>{item.crop}</h3>
                                    <p className="crop-variety">
                                        {item.variety}
                                    </p>
                                </div>

                            </div>

                            <div className="market-location">
                                📍 {item.market}, {item.district}
                            </div>

                            <span className="market-category">
                                {item.category}
                            </span>

                            <div className="price-details">

                                <div>
                                    <p>Minimum Price</p>
                                    <h4>
                                        ₹{item.min.toLocaleString("en-IN")}
                                    </h4>
                                </div>

                                <div>
                                    <p>Maximum Price</p>
                                    <h4>
                                        ₹{item.max.toLocaleString("en-IN")}
                                    </h4>
                                </div>

                            </div>

                            <div className="modal-price">
                                <span>Modal Price</span>

                                <strong>
                                    ₹{item.modal.toLocaleString("en-IN")}
                                </strong>
                            </div>

                            <div className="price-footer">
                                Price unit: ₹ / Quintal
                                {item.date && <p>Reported: {item.date}</p>}
                            </div>

                        </div>

                    ))

                ) : (

                    <div className="no-market-data">
                        <span>🔍</span>
                        <h3>No market records found</h3>
                        <p>Try another crop name or change your filters.</p>
                    </div>

                )}

            </section>

            <section className="market-note">

                <h3>📢 Important Information</h3>

                <p>
                    Market prices are sourced from Agmarknet.
                    These are reported wholesale market prices,
                    not guaranteed retail or real-time trading prices.
                    Always verify the latest rates with your local mandi.
                </p>

            </section>

        </div>
    );
}

export default MarketAwareness;