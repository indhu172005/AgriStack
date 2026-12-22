
import { useState } from "react";
import "../styles/SoilHealth.css";

function SoilHealth() {

    const [soilType, setSoilType] = useState("Loamy");
    const [crop, setCrop] = useState("Rice");
    const [ph, setPh] = useState("");
    const [nitrogen, setNitrogen] = useState("");
    const [phosphorus, setPhosphorus] = useState("");
    const [potassium, setPotassium] = useState("");
    const [organicCarbon, setOrganicCarbon] = useState("");
    const [result, setResult] = useState(null);

    function analyzeSoil(e) {
        e.preventDefault();

        const phValue = Number(ph);
        const n = Number(nitrogen);
        const p = Number(phosphorus);
        const k = Number(potassium);
        const carbon = Number(organicCarbon);

        if (
            phValue < 0 || phValue > 14 ||
            n < 0 || p < 0 || k < 0 || carbon < 0
        ) {
            alert("Please enter valid soil test values.");
            return;
        }

        const analysis = [];

        // pH analysis
        if (phValue < 5.5) {
            analysis.push({
                name: "Soil pH",
                status: "Acidic",
                advice: "Your soil is acidic. Consider lime application based on a soil test recommendation."
            });
        } else if (phValue <= 7.5) {
            analysis.push({
                name: "Soil pH",
                status: "Suitable range",
                advice: "The pH is within a generally suitable range for many crops."
            });
        } else {
            analysis.push({
                name: "Soil pH",
                status: "Alkaline",
                advice: "Your soil is alkaline. Check salinity and nutrient availability before choosing amendments."
            });
        }

        // Nitrogen analysis
        analysis.push({
            name: "Nitrogen",
            status: n < 280 ? "Low" : n < 560 ? "Medium" : "High",
            advice: n < 280
                ? "Nitrogen may be low. Check the recommended nitrogen requirement for your crop."
                : n < 560
                ? "Nitrogen is in a moderate range. Follow crop-specific fertilizer recommendations."
                : "Nitrogen is relatively high. Avoid unnecessary nitrogen fertilizer application."
        });

        // Phosphorus analysis
        analysis.push({
            name: "Phosphorus",
            status: p < 11 ? "Low" : p < 25 ? "Medium" : "High",
            advice: p < 11
                ? "Phosphorus may be low. Consider a soil-test-based phosphorus recommendation."
                : p < 25
                ? "Phosphorus is in a moderate range."
                : "Phosphorus is relatively high. Avoid excessive phosphorus application."
        });

        // Potassium analysis
        analysis.push({
            name: "Potassium",
            status: k < 110 ? "Low" : k < 280 ? "Medium" : "High",
            advice: k < 110
                ? "Potassium may be low. Check your crop's potassium requirement."
                : k < 280
                ? "Potassium is in a moderate range."
                : "Potassium is relatively high. Avoid unnecessary potassium fertilizer."
        });

        // Organic carbon
        analysis.push({
            name: "Organic Carbon",
            status: carbon < 0.5 ? "Low" : carbon < 0.75 ? "Medium" : "High",
            advice: carbon < 0.5
                ? "Organic carbon is low. Consider compost, farmyard manure, and suitable green manure crops."
                : carbon < 0.75
                ? "Organic carbon is moderate. Continue adding organic matter."
                : "Organic carbon is relatively high. Maintain your current organic matter management."
        });

        setResult(analysis);
    }

    function resetForm() {
        setPh("");
        setNitrogen("");
        setPhosphorus("");
        setPotassium("");
        setOrganicCarbon("");
        setSoilType("Loamy");
        setCrop("Rice");
        setResult(null);
    }

    return (
        <div className="soil-page">

            <section className="soil-hero">
                <div>
                    <span className="soil-tag">AGRISTACK SMART FARMING</span>

                    <h1>Soil Health Analyzer 🌱</h1>

                    <p>
                        Understand your soil condition, evaluate essential
                        nutrients, and make informed farming decisions.
                    </p>
                </div>

                <div className="soil-hero-icon">🧪</div>
            </section>

            <section className="soil-container">

                <div className="soil-info">
                    <h2>Why is Soil Health Important?</h2>

                    <p>
                        Healthy soil supports crop growth, improves nutrient
                        availability, and helps farmers manage their land
                        efficiently.
                    </p>

                    <div className="soil-benefits">
                        <div>🌿 Better crop growth</div>
                        <div>💧 Improved soil management</div>
                        <div>🧪 Nutrient awareness</div>
                        <div>🌾 Informed crop planning</div>
                    </div>
                </div>

                <form className="soil-form" onSubmit={analyzeSoil}>

                    <h2>Enter Your Soil Test Details</h2>

                    <p className="soil-subtitle">
                        Enter values from your soil laboratory report.
                    </p>

                    <div className="soil-field">
                        <label>Soil Type</label>

                        <select
                            value={soilType}
                            onChange={(e) => setSoilType(e.target.value)}
                        >
                            <option>Loamy</option>
                            <option>Clay</option>
                            <option>Sandy</option>
                            <option>Silty</option>
                            <option>Black Soil</option>
                            <option>Red Soil</option>
                            <option>Alluvial Soil</option>
                        </select>
                    </div>

                    <div className="soil-field">
                        <label>Crop You Want to Grow</label>

                        <select
                            value={crop}
                            onChange={(e) => setCrop(e.target.value)}
                        >
                            <option>Rice</option>
                            <option>Wheat</option>
                            <option>Maize</option>
                            <option>Sugarcane</option>
                            <option>Groundnut</option>
                            <option>Banana</option>
                            <option>Turmeric</option>
                            <option>Mulberry</option>
                            <option>Vegetables</option>
                        </select>
                    </div>

                    <div className="soil-input-grid">

                        <div className="soil-field">
                            <label>Soil pH (0–14)</label>
                            <input
                                type="number"
                                step="0.1"
                                min="0"
                                max="14"
                                value={ph}
                                onChange={(e) => setPh(e.target.value)}
                                placeholder="Example: 6.5"
                                required
                            />
                        </div>

                        <div className="soil-field">
                            <label>Nitrogen (kg/ha)</label>
                            <input
                                type="number"
                                min="0"
                                step="any"
                                value={nitrogen}
                                onChange={(e) => setNitrogen(e.target.value)}
                                placeholder="Example: 250"
                                required
                            />
                        </div>

                        <div className="soil-field">
                            <label>Phosphorus (kg/ha)</label>
                            <input
                                type="number"
                                min="0"
                                step="any"
                                value={phosphorus}
                                onChange={(e) => setPhosphorus(e.target.value)}
                                placeholder="Example: 15"
                                required
                            />
                        </div>

                        <div className="soil-field">
                            <label>Potassium (kg/ha)</label>
                            <input
                                type="number"
                                min="0"
                                step="any"
                                value={potassium}
                                onChange={(e) => setPotassium(e.target.value)}
                                placeholder="Example: 180"
                                required
                            />
                        </div>

                        <div className="soil-field soil-full">
                            <label>Organic Carbon (%)</label>
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={organicCarbon}
                                onChange={(e) => setOrganicCarbon(e.target.value)}
                                placeholder="Example: 0.65"
                                required
                            />
                        </div>

                    </div>

                    <div className="soil-actions">
                        <button type="submit">
                            🔍 Analyze Soil
                        </button>

                        <button type="button" onClick={resetForm}>
                            Reset
                        </button>
                    </div>

                </form>

                {result && (
                    <div className="soil-result">

                        <h2>🌱 Soil Analysis Results</h2>

                        <div className="soil-summary">
                            <p><strong>Soil Type:</strong> {soilType}</p>
                            <p><strong>Selected Crop:</strong> {crop}</p>
                        </div>

                        <div className="soil-result-grid">

                            {result.map((item, index) => (
                                <div className="soil-result-card" key={index}>

                                    <h3>{item.name}</h3>

                                    <span className={
                                        item.status === "Low" ||
                                        item.status === "Acidic" ||
                                        item.status === "Alkaline"
                                            ? "soil-status warning"
                                            : item.status === "High"
                                            ? "soil-status good"
                                            : "soil-status medium"
                                    }>
                                        {item.status}
                                    </span>

                                    <p>{item.advice}</p>

                                </div>
                            ))}

                        </div>

                        <div className="soil-disclaimer">
                            ⚠️ These are preliminary educational interpretations,
                            not laboratory-certified recommendations. Nutrient
                            thresholds depend on the soil-testing method, soil
                            type, and regional standards. Consult a local soil
                            testing laboratory or agricultural officer before
                            applying fertilizers or soil amendments.
                        </div>

                    </div>
                )}

            </section>

        </div>
    );
}

export default SoilHealth;