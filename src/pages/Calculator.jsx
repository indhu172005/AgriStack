import { useState } from "react";
import "../styles/Calculator.css";

function ProfitAnalyzer() {

    const initialExpenses = {
        landPreparation: "",
        seeds: "",
        fertilizers: "",
        pesticides: "",
        labour: "",
        irrigation: "",
        transportation: "",
        other: ""
    };

    const [crop, setCrop] = useState("");
    const [area, setArea] = useState("");
    const [yieldPerAcre, setYieldPerAcre] = useState("");
    const [sellingPrice, setSellingPrice] = useState("");
    const [expenses, setExpenses] = useState(initialExpenses);
    const [results, setResults] = useState(null);
    const [error, setError] = useState("");

    const expenseLabels = {
        landPreparation: "Land Preparation",
        seeds: "Seeds / Saplings",
        fertilizers: "Fertilizers",
        pesticides: "Pesticides",
        labour: "Labour Charges",
        irrigation: "Irrigation",
        transportation: "Transportation",
        other: "Other Expenses"
    };

    function handleExpenseChange(event) {
        const { name, value } = event.target;

        if (value !== "" && Number(value) < 0) return;

        setExpenses({
            ...expenses,
            [name]: value
        });
    }

    function calculateProfit() {

        setError("");
        setResults(null);

        if (!crop || !area || !yieldPerAcre || !sellingPrice) {
            setError("Please fill in all crop details.");
            return;
        }

        const areaValue = Number(area);
        const yieldValue = Number(yieldPerAcre);
        const priceValue = Number(sellingPrice);

        if (
            !Number.isFinite(areaValue) ||
            !Number.isFinite(yieldValue) ||
            !Number.isFinite(priceValue) ||
            areaValue <= 0 ||
            yieldValue <= 0 ||
            priceValue <= 0
        ) {
            setError("Please enter valid positive numbers.");
            return;
        }

        const totalCost = Object.values(expenses).reduce(
            (total, value) => total + Number(value || 0),
            0
        );

        const production = areaValue * yieldValue;

        const revenue = production * priceValue;

        const profit = revenue - totalCost;

        const margin = revenue > 0
            ? (profit / revenue) * 100
            : 0;

        setResults({
            crop,
            area: areaValue,
            production,
            totalCost,
            revenue,
            profit,
            margin
        });
    }

    function resetCalculator() {
        setCrop("");
        setArea("");
        setYieldPerAcre("");
        setSellingPrice("");
        setExpenses(initialExpenses);
        setResults(null);
        setError("");
    }

    function formatCurrency(value) {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2
        }).format(value);
    }

    function downloadReport() {

        if (!results) return;

        const report = `
AGRISTACK - FARM PROFIT ANALYSIS REPORT

Crop: ${results.crop}
Cultivation Area: ${results.area} Acres
Expected Production: ${results.production} kg

Total Cultivation Cost: ${formatCurrency(results.totalCost)}
Expected Revenue: ${formatCurrency(results.revenue)}
Estimated Profit/Loss: ${formatCurrency(results.profit)}
Profit Margin: ${results.margin.toFixed(2)}%

EXPENSE DETAILS:

${Object.entries(expenses)
    .map(([key, value]) =>
        `${expenseLabels[key]}: ${formatCurrency(Number(value || 0))}`
    )
    .join("\n")}

Note: This report contains estimated values.
Actual results may vary depending on market prices,
weather, crop conditions and other factors.
        `;

        const blob = new Blob([report], {
            type: "text/plain"
        });

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "AgriStack-Profit-Report.txt";

        link.click();

        URL.revokeObjectURL(url);
    }

    return (

        <div className="profit-page">

            {/* HERO SECTION */}

            <section className="profit-hero">

                <div className="profit-hero-content">

                    <span className="profit-badge">
                        💰 Smart Farming Calculator
                    </span>

                    <h1>Farm Profit Analyzer</h1>

                    <p>
                        Calculate your cultivation expenses, estimate
                        your expected income and understand your
                        farming profit or loss with AgriStack.
                    </p>

                </div>

            </section>


            <div className="profit-container">

                {/* CROP DETAILS */}

                <section className="profit-section">

                    <h2>🌾 Crop Information</h2>

                    <p>
                        Enter your crop and expected production details.
                    </p>

                    <div className="profit-grid">

                        <div className="profit-field">

                            <label>Select Crop</label>

                            <select
                                value={crop}
                                onChange={(e) => setCrop(e.target.value)}
                            >

                                <option value="">Choose Crop</option>
                                <option value="Rice">Rice</option>
                                <option value="Wheat">Wheat</option>
                                <option value="Maize">Maize</option>
                                <option value="Tomato">Tomato</option>
                                <option value="Banana">Banana</option>
                                <option value="Sugarcane">Sugarcane</option>
                                <option value="Cotton">Cotton</option>
                                <option value="Groundnut">Groundnut</option>
                                <option value="Mulberry">Mulberry</option>
                                <option value="Turmeric">Turmeric</option>

                            </select>

                        </div>


                        <div className="profit-field">

                            <label>Cultivation Area (Acres)</label>

                            <input
                                type="number"
                                min="0"
                                step="any"
                                placeholder="Enter land area"
                                value={area}
                                onChange={(e) => setArea(e.target.value)}
                            />

                        </div>


                        <div className="profit-field">

                            <label>Expected Yield (Kg per Acre)</label>

                            <input
                                type="number"
                                min="0"
                                step="any"
                                placeholder="Enter expected yield"
                                value={yieldPerAcre}
                                onChange={(e) => setYieldPerAcre(e.target.value)}
                            />

                        </div>


                        <div className="profit-field">

                            <label>Selling Price (₹ per Kg)</label>

                            <input
                                type="number"
                                min="0"
                                step="any"
                                placeholder="Enter selling price"
                                value={sellingPrice}
                                onChange={(e) => setSellingPrice(e.target.value)}
                            />

                        </div>

                    </div>

                </section>


                {/* EXPENSE DETAILS */}

                <section className="profit-section">

                    <h2>💸 Cultivation Expenses</h2>

                    <p>
                        Enter your estimated expenses in Indian Rupees.
                    </p>

                    <div className="expense-grid">

                        {Object.entries(expenseLabels).map(
                            ([key, label]) => (

                                <div className="expense-field" key={key}>

                                    <label>{label}</label>

                                    <input
                                        type="number"
                                        name={key}
                                        min="0"
                                        step="any"
                                        placeholder="₹ Amount"
                                        value={expenses[key]}
                                        onChange={handleExpenseChange}
                                    />

                                </div>

                            )
                        )}

                    </div>

                </section>


                {/* ACTION BUTTONS */}

                <div className="profit-actions">

                    <button
                        className="calculate-btn"
                        onClick={calculateProfit}
                    >
                        📊 Calculate Profit
                    </button>

                    <button
                        className="reset-btn"
                        onClick={resetCalculator}
                    >
                        ↻ Reset
                    </button>

                </div>


                {error && (

                    <div className="profit-note">
                        <p>⚠️ {error}</p>
                    </div>

                )}


                {/* RESULTS */}

                {results && (

                    <section className="profit-results">

                        <h2>📈 Your Farm Profit Analysis</h2>

                        <div className="result-grid">

                            <div className="result-card">

                                <span>Expected Production</span>

                                <h3>
                                    {results.production.toLocaleString("en-IN")} kg
                                </h3>

                            </div>


                            <div className="result-card">

                                <span>Total Cultivation Cost</span>

                                <h3>
                                    {formatCurrency(results.totalCost)}
                                </h3>

                            </div>


                            <div className="result-card">

                                <span>Expected Revenue</span>

                                <h3>
                                    {formatCurrency(results.revenue)}
                                </h3>

                            </div>


                            <div className={`result-card ${
                                results.profit >= 0 ? "profit" : "loss"
                            }`}>

                                <span>
                                    {results.profit >= 0
                                        ? "Estimated Profit"
                                        : "Estimated Loss"}
                                </span>

                                <h3>
                                    {formatCurrency(Math.abs(results.profit))}
                                </h3>

                            </div>


                            <div className="result-card">

                                <span>Profit / Loss Margin</span>

                                <h3>
                                    {results.margin.toFixed(2)}%
                                </h3>

                            </div>


                            <div className="result-card">

                                <span>Selected Crop</span>

                                <h3>{results.crop}</h3>

                            </div>

                        </div>


                        <div className="profit-summary">

                            <p>

                                {results.profit >= 0
                                    ? `🎉 Your ${results.crop} cultivation is estimated to generate a profit of ${formatCurrency(results.profit)}.`
                                    : `⚠️ Your ${results.crop} cultivation is estimated to result in a loss of ${formatCurrency(Math.abs(results.profit))}.`
                                }

                            </p>

                            <p>
                                <strong>Profit Margin:</strong>{" "}
                                {results.margin.toFixed(2)}%
                            </p>

                        </div>


                        <div className="profit-actions">

                            <button
                                className="calculate-btn"
                                onClick={downloadReport}
                            >
                                📥 Download Report
                            </button>

                        </div>

                    </section>

                )}


                {/* DISCLAIMER */}

                <div className="profit-note">

                    <p>
                        <strong>Note:</strong> All calculations are
                        based on the values entered by the farmer.
                        Results are estimates, not guaranteed returns.
                        Actual profit depends on market prices,
                        weather, crop quality and other conditions.
                        Enter expenses for the entire cultivation area.
                    </p>

                </div>

            </div>

        </div>

    );

}

export default ProfitAnalyzer;