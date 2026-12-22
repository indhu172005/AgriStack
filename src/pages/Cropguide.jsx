
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/Cropguide.css";

function CropGuidance() {

    const [crops, setCrops] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch crop data
    useEffect(() => {

        const fetchCrops = async () => {

            try {

                const response = await fetch("/crops.json");

                if (!response.ok) {
                    throw new Error("Unable to fetch crop data");
                }

                const data = await response.json();

                setCrops(data.crops);

            } 
            catch (err) {

                setError(err.message);

            } 
            finally {

                setLoading(false);

            }

        };

        fetchCrops();

    }, []);

    return (

        <div className="crop-guidance">

            {/* Header */}

            <div className="crop-header">

                <h1>Crop Guidance</h1>

                <p>
                    Explore different crops and discover
                    their cultivation information.
                </p>

            </div>


            {/* Loading */}

            {loading && (

                <p className="crop-loading">
                    Loading crops...
                </p>

            )}


            {/* Error */}

            {error && (

                <p className="crop-error">
                    {error}
                </p>

            )}


            {/* Crop Cards */}

            {!loading && !error && (

                <div className="crop-grid">

                    {crops.length > 0 ? (

                        crops.map((crop) => (

                            <Link
                                to={`/crop-guidance/${crop.id}`}
                                className="crop-card"
                                key={crop.id}
                            >

                                <img
                                    src={crop.image}
                                    alt={crop.name}
                                />

                                <h2>{crop.name}</h2>

                            </Link>

                        ))

                    ) : (

                        <p>No crops available.</p>

                    )}

                </div>

            )}

        </div>

    );

}

export default CropGuidance;
