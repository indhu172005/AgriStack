import { useState, useEffect } from "react";
import "../styles/Weather-insights.css";

function WeatherInsights() {

    const [location, setLocation] = useState("Chennai");

    const [searchInput, setSearchInput] = useState("Chennai");

    const [coordinates, setCoordinates] = useState({
        latitude: 13.0827,
        longitude: 80.2707
    });

    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch Weather Data
    const fetchWeather = async (latitude, longitude) => {

        setLoading(true);
        setError("");

        try {

            const url =
                `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=7`;

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Unable to fetch weather data.");
            }

            const data = await response.json();

            setWeather(data.current);
            setForecast(data.daily);

        } catch (err) {

            setError(err.message);

        } finally {

            setLoading(false);

        }
    };

    // Fetch weather whenever coordinates change
    useEffect(() => {

        fetchWeather(
            coordinates.latitude,
            coordinates.longitude
        );

    }, [coordinates]);

    // Search Location
    const handleSearch = async (e) => {

        e.preventDefault();

        if (!searchInput.trim()) {
            setError("Please enter a location.");
            return;
        }

        setLoading(true);
        setError("");

        try {

            const response = await fetch(
                `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchInput)}&count=1&language=en&format=json`
            );

            if (!response.ok) {
                throw new Error("Location search failed.");
            }

            const data = await response.json();

            if (!data.results || data.results.length === 0) {
                throw new Error("Location not found. Try another city.");
            }

            const place = data.results[0];

            setLocation(
                `${place.name}${place.admin1 ? ", " + place.admin1 : ""}`
            );

            setCoordinates({
                latitude: place.latitude,
                longitude: place.longitude
            });

        } catch (err) {

            setError(err.message);
            setLoading(false);

        }
    };

    // Get Current Location
    const getCurrentLocation = () => {

        if (!navigator.geolocation) {

            setError("Geolocation is not supported by your browser.");
            return;

        }

        setLoading(true);
        setError("");

        navigator.geolocation.getCurrentPosition(

            (position) => {

                setLocation("Your Current Location");
                setSearchInput("");

                setCoordinates({

                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude

                });

            },

            () => {

                setError(
                    "Unable to access your location. Please allow location permission."
                );

                setLoading(false);

            },

            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 300000
            }

        );

    };

    // Weather Condition
    const getWeatherCondition = (code) => {

        if (code === 0) return "Clear Sky";

        if ([1, 2, 3].includes(code)) return "Partly Cloudy";

        if ([45, 48].includes(code)) return "Foggy";

        if ([51, 53, 55].includes(code)) return "Drizzle";

        if ([61, 63, 65].includes(code)) return "Rainy";

        if ([71, 73, 75].includes(code)) return "Snowy";

        if ([80, 81, 82].includes(code)) return "Rain Showers";

        if ([95, 96, 99].includes(code)) return "Thunderstorm";

        return "Unknown";

    };

    // Weather Icons
    const getWeatherIcon = (code) => {

        if (code === 0) return "☀️";

        if ([1, 2, 3].includes(code)) return "⛅";

        if ([45, 48].includes(code)) return "🌫️";

        if ([51, 53, 55].includes(code)) return "🌦️";

        if ([61, 63, 65, 80, 81, 82].includes(code)) return "🌧️";

        if ([71, 73, 75].includes(code)) return "❄️";

        if ([95, 96, 99].includes(code)) return "⛈️";

        return "🌤️";

    };

    // Farming Advisory
    const getAdvisory = () => {

        if (!weather) return [];

        const advisory = [];

        if (weather.precipitation > 0) {

            advisory.push(
                "Rainfall is currently reported. Avoid unnecessary irrigation and check field drainage."
            );

        } else {

            advisory.push(
                "No current precipitation is reported. Monitor soil moisture before irrigation."
            );

        }

        if (weather.temperature_2m > 35) {

            advisory.push(
                "High temperature detected. Monitor crop water requirements and heat stress."
            );

        }

        if (weather.temperature_2m < 15) {

            advisory.push(
                "Low temperature detected. Monitor crops for cold stress."
            );

        }

        if (weather.wind_speed_10m > 25) {

            advisory.push(
                "Strong winds detected. Check crop support and protection."
            );

        }

        if (weather.relative_humidity_2m > 80) {

            advisory.push(
                "High humidity detected. Monitor crops for fungal disease symptoms."
            );

        }

        if (advisory.length === 1) {

            advisory.push(
                "Continue regular crop monitoring and follow local agricultural guidance."
            );

        }

        return advisory;

    };

    return (

        <div className="weather-page">

            {/* Page Header */}

            <div className="weather-header">

                <h1>Weather Insights</h1>

                <p>
                    Monitor weather conditions and make informed farming decisions.
                </p>

            </div>


            {/* Location Search */}

            <form
                className="weather-search"
                onSubmit={handleSearch}
            >

                <input
                    type="text"
                    placeholder="Enter your village, town or city..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                />

                <button type="submit">
                    Search
                </button>

            </form>


            {/* Current Location Button */}

            <button
                className="location-button"
                onClick={getCurrentLocation}
                type="button"
            >

                📍 Use My Current Location

            </button>


            {/* Loading */}

            {loading && (

                <p className="weather-loading">
                    Loading weather information...
                </p>

            )}


            {/* Error */}

            {error && (

                <p className="weather-error">
                    {error}
                </p>

            )}


            {!loading && weather && forecast && (

                <>

                    {/* Current Weather */}

                    <section className="current-weather">

                        <div className="weather-main">

                            <h2>Current Weather</h2>

                            <h3>📍 {location}</h3>

                            <div className="temperature">

                                <span>
                                    {getWeatherIcon(weather.weather_code)}
                                </span>

                                <h1>
                                    {weather.temperature_2m}°C
                                </h1>

                            </div>

                            <p>
                                {getWeatherCondition(weather.weather_code)}
                            </p>

                            <p>
                                Feels Like: {weather.apparent_temperature}°C
                            </p>

                            <small>
                                Weather updated: {weather.time}
                            </small>

                        </div>


                        {/* Weather Information */}

                        <div className="weather-stats">

                            <div className="weather-stat">

                                <span>💧</span>

                                <h3>
                                    {weather.relative_humidity_2m}%
                                </h3>

                                <p>Humidity</p>

                            </div>


                            <div className="weather-stat">

                                <span>💨</span>

                                <h3>
                                    {weather.wind_speed_10m} km/h
                                </h3>

                                <p>Wind Speed</p>

                            </div>


                            <div className="weather-stat">

                                <span>🌧️</span>

                                <h3>
                                    {weather.precipitation} mm
                                </h3>

                                <p>Rainfall</p>

                            </div>


                            <div className="weather-stat">

                                <span>🌡️</span>

                                <h3>
                                    {weather.apparent_temperature}°C
                                </h3>

                                <p>Feels Like</p>

                            </div>

                        </div>

                    </section>


                    {/* Seven Day Forecast */}

                    <section className="forecast-section">

                        <h2>7-Day Weather Forecast</h2>

                        <div className="forecast-grid">

                            {forecast.time.map((day, index) => (

                                <div
                                    className="forecast-card"
                                    key={day}
                                >

                                    <h3>

                                        {new Date(
                                            day + "T12:00:00"
                                        ).toLocaleDateString(
                                            "en-US",
                                            { weekday: "short" }
                                        )}

                                    </h3>


                                    <span className="forecast-icon">

                                        {getWeatherIcon(
                                            forecast.weather_code[index]
                                        )}

                                    </span>


                                    <p>

                                        {getWeatherCondition(
                                            forecast.weather_code[index]
                                        )}

                                    </p>


                                    <h4>
                                        {forecast.temperature_2m_max[index]}°C
                                    </h4>


                                    <p>
                                        Min: {forecast.temperature_2m_min[index]}°C
                                    </p>


                                    <p>
                                        Rain: {forecast.precipitation_probability_max[index] ?? "N/A"}%
                                    </p>

                                </div>

                            ))}

                        </div>

                    </section>


                    {/* Farming Advisory */}

                    <section className="advisory-section">

                        <h2>🌱 Farming Advisory</h2>

                        <p>
                            Weather-based suggestions for farmers.
                        </p>


                        <div className="advisory-list">

                            {getAdvisory().map((item, index) => (

                                <div
                                    className="advisory-card"
                                    key={index}
                                >

                                    <span>🌿</span>

                                    <p>
                                        {item}
                                    </p>

                                </div>

                            ))}

                        </div>

                    </section>

                </>

            )}

        </div>

    );

}

export default WeatherInsights;