import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Dashboard.css";

function MyFarm() {

    const [farms, setFarms] = useState([
        {
            id: 1,
            name: "My Main Farm",
            location: "Namakkal, Tamil Nadu",
            area: 5,
            soil: "Red Soil",
            irrigation: "Drip Irrigation",
            crops: ["Rice", "Mulberry"]
        }
    ]);

    const [activities] = useState([
        {
            id: 1,
            title: "Mulberry Irrigation",
            description: "Water your mulberry plants",
            date: "Tomorrow",
            type: "Irrigation",
            icon: "💧"
        },
        {
            id: 2,
            title: "Fertilizer Application",
            description: "Apply fertilizer to rice crops",
            date: "20 Dec 2026",
            type: "Fertilizer",
            icon: "🌱"
        },
        {
            id: 3,
            title: "Crop Inspection",
            description: "Check crops for pest attacks",
            date: "22 Dec 2026",
            type: "Inspection",
            icon: "🔍"
        }
    ]);

    const [showFarmForm, setShowFarmForm] = useState(false);

    const [farmName, setFarmName] = useState("");
    const [location, setLocation] = useState("");
    const [area, setArea] = useState("");
    const [soil, setSoil] = useState("");
    const [irrigation, setIrrigation] = useState("");

    const [selectedFarm, setSelectedFarm] = useState(null);

    function handleAddFarm(e) {

        e.preventDefault();

        if (!farmName.trim() || !location.trim() || !area) {
            alert("Please fill in all required fields.");
            return;
        }

        const newFarm = {
            id: Date.now(),
            name: farmName,
            location,
            area: Number(area),
            soil: soil || "Not specified",
            irrigation: irrigation || "Not specified",
            crops: []
        };

        setFarms([...farms, newFarm]);

        setFarmName("");
        setLocation("");
        setArea("");
        setSoil("");
        setIrrigation("");

        setShowFarmForm(false);
    }

    const totalLand = farms.reduce(
        (total, farm) => total + farm.area,
        0
    );

    const totalCrops = farms.reduce(
        (total, farm) => total + farm.crops.length,
        0
    );

    return (

        <div className="myfarm-container">

            {/* HEADER */}

            <header className="myfarm-header">

                <div>
                    <p className="myfarm-label">AGRISTACK FARM MANAGEMENT</p>

                    <h1>My Farm Dashboard 🚜</h1>

                    <p>
                        Manage your farms, monitor crops and organize
                        your farming activities.
                    </p>
                </div>

                <Link to="/" className="myfarm-home-btn">
                    ← Home
                </Link>

            </header>


            {/* WELCOME SECTION */}

            <section className="myfarm-welcome">

                <div>
                    <span>WELCOME TO YOUR FARM</span>

                    <h2>Grow Better, Farm Smarter! 🌱</h2>

                    <p>
                        Keep track of your agricultural activities
                        and manage your farms in one place.
                    </p>
                </div>

                <div className="welcome-farm-icon">
                    🚜
                </div>

            </section>


            {/* STATISTICS */}

            <section className="myfarm-stats">

                <div className="farm-stat-card">
                    <div className="farm-stat-icon">🚜</div>
                    <div>
                        <p>Total Farms</p>
                        <h2>{farms.length}</h2>
                    </div>
                </div>

                <div className="farm-stat-card">
                    <div className="farm-stat-icon">🌱</div>
                    <div>
                        <p>Active Crops</p>
                        <h2>{totalCrops}</h2>
                    </div>
                </div>

                <div className="farm-stat-card">
                    <div className="farm-stat-icon">📐</div>
                    <div>
                        <p>Total Land</p>
                        <h2>{totalLand} Acres</h2>
                    </div>
                </div>

                <div className="farm-stat-card">
                    <div className="farm-stat-icon">📅</div>
                    <div>
                        <p>Upcoming Activities</p>
                        <h2>{activities.length}</h2>
                    </div>
                </div>

            </section>


            {/* FARM DETAILS */}

            <section className="myfarm-section">

                <div className="myfarm-section-heading">

                    <div>
                        <h2>🚜 My Farms</h2>
                        <p>Manage your registered agricultural lands.</p>
                    </div>

                    <button
                        className="add-farm-btn"
                        onClick={() => setShowFarmForm(!showFarmForm)}
                    >
                        + Add New Farm
                    </button>

                </div>


                {/* ADD FARM FORM */}

                {showFarmForm && (

                    <form
                        className="add-farm-form"
                        onSubmit={handleAddFarm}
                    >

                        <h3>Add New Farm</h3>

                        <div className="farm-form-grid">

                            <input
                                type="text"
                                placeholder="Farm Name"
                                value={farmName}
                                onChange={(e) => setFarmName(e.target.value)}
                                required
                            />

                            <input
                                type="text"
                                placeholder="Village / District"
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                required
                            />

                            <input
                                type="number"
                                placeholder="Land Area (Acres)"
                                min="0.01"
                                step="0.01"
                                value={area}
                                onChange={(e) => setArea(e.target.value)}
                                required
                            />

                            <select
                                value={soil}
                                onChange={(e) => setSoil(e.target.value)}
                            >
                                <option value="">Select Soil Type</option>
                                <option>Red Soil</option>
                                <option>Black Soil</option>
                                <option>Alluvial Soil</option>
                                <option>Clay Soil</option>
                                <option>Sandy Soil</option>
                                <option>Loamy Soil</option>
                            </select>

                            <select
                                value={irrigation}
                                onChange={(e) => setIrrigation(e.target.value)}
                            >
                                <option value="">Select Irrigation Type</option>
                                <option>Drip Irrigation</option>
                                <option>Sprinkler Irrigation</option>
                                <option>Canal Irrigation</option>
                                <option>Rainfed</option>
                                <option>Borewell</option>
                            </select>

                        </div>

                        <div className="farm-form-buttons">

                            <button type="submit">
                                Save Farm
                            </button>

                            <button
                                type="button"
                                onClick={() => setShowFarmForm(false)}
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                )}


                {/* FARM CARDS */}

                <div className="farm-cards-grid">

                    {farms.length === 0 ? (

                        <div className="farm-empty">
                            <span>🌾</span>
                            <h3>No Farms Added Yet</h3>
                            <p>Add your first farm to get started.</p>
                        </div>

                    ) : (

                        farms.map((farm) => (

                            <div className="farm-card" key={farm.id}>

                                <div className="farm-card-top">
                                    <span>🌾</span>
                                    <span className="farm-status">Active</span>
                                </div>

                                <h3>{farm.name}</h3>

                                <p className="farm-location">
                                    📍 {farm.location}
                                </p>

                                <div className="farm-card-info">

                                    <p>
                                        <strong>Land Area:</strong> {farm.area} Acres
                                    </p>

                                    <p>
                                        <strong>Soil:</strong> {farm.soil}
                                    </p>

                                    <p>
                                        <strong>Irrigation:</strong> {farm.irrigation}
                                    </p>

                                </div>

                                <div className="farm-crop-list">

                                    <strong>Cultivated Crops</strong>

                                    <div>
                                        {farm.crops.length > 0 ? (
                                            farm.crops.map((crop, index) => (
                                                <span key={index}>{crop}</span>
                                            ))
                                        ) : (
                                            <small>No crops added yet</small>
                                        )}
                                    </div>

                                </div>

                                <button
                                    className="view-farm-btn"
                                    onClick={() => setSelectedFarm(
                                        selectedFarm === farm.id ? null : farm.id
                                    )}
                                >
                                    {selectedFarm === farm.id
                                        ? "Hide Details"
                                        : "View Farm Details →"}
                                </button>

                                {selectedFarm === farm.id && (

                                    <div className="farm-expanded-details">
                                        <p><strong>Farm ID:</strong> {farm.id}</p>
                                        <p><strong>Location:</strong> {farm.location}</p>
                                        <p><strong>Land:</strong> {farm.area} Acres</p>
                                        <p><strong>Soil:</strong> {farm.soil}</p>
                                    </div>

                                )}

                            </div>

                        ))

                    )}

                </div>

            </section>


            {/* FARMING ACTIVITIES */}

            <section className="myfarm-section">

                <div className="myfarm-section-heading">

                    <div>
                        <h2>📅 Upcoming Farming Activities</h2>
                        <p>Stay organized with your farm activities.</p>
                    </div>

                </div>

                <div className="farm-activities-list">

                    {activities.map((activity) => (

                        <div className="farm-activity-card" key={activity.id}>

                            <div className="activity-icon">
                                {activity.icon}
                            </div>

                            <div className="activity-content">
                                <h3>{activity.title}</h3>
                                <p>{activity.description}</p>
                                <span>{activity.type}</span>
                            </div>

                            <div className="activity-date">
                                📅 {activity.date}
                            </div>

                        </div>

                    ))}

                </div>

            </section>


            {/* QUICK ACTIONS */}

            <section className="myfarm-section">

                <div className="myfarm-section-heading">
                    <div>
                        <h2>⚡ Quick Actions</h2>
                        <p>Access your farming tools quickly.</p>
                    </div>
                </div>

                <div className="farm-quick-actions">

                    <Link to="/crops-guidence" className="quick-action-card">
                        <span>🌱</span>
                        <h3>Explore Crops</h3>
                        <p>Find crop cultivation guidance.</p>
                    </Link>

                    <Link to="/weather-insights" className="quick-action-card">
                        <span>🌦️</span>
                        <h3>Weather Insights</h3>
                        <p>Check weather conditions.</p>
                    </Link>

                    <Link to="/chat-ai" className="quick-action-card">
                        <span>🤖</span>
                        <h3>Ask AgriStack AI</h3>
                        <p>Get answers to farming questions.</p>
                    </Link>

                    <Link to="/government-schemes" className="quick-action-card">
                        <span>🏛️</span>
                        <h3>Government Schemes</h3>
                        <p>Explore farmer support schemes.</p>
                    </Link>

                </div>

            </section>


            {/* FOOTER */}

            <footer className="myfarm-footer">
                <p>🌱 AgriStack – Smart Farming, Better Future.</p>
            </footer>

        </div>

    );

}

export default MyFarm;