import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import "../styles/Cropdetails.css";

function CropDetails() {

    const { id } = useParams();

    const [crop, setCrop] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch selected crop details
    useEffect(() => {

        const fetchCropDetails = async () => {

            try {

                const response = await fetch("/crops.json");

                if (!response.ok) {
                    throw new Error("Unable to fetch crop details");
                }

                const data = await response.json();

                const selectedCrop = data.crops.find(
                    (item) => item.id === Number(id)
                );

                setCrop(selectedCrop);

            }
            catch (err) {

                setError(err.message);

            }
            finally {

                setLoading(false);

            }

        };

        fetchCropDetails();

    }, [id]);


    // Loading
    if (loading) {
        return <h2 className="details-loading">Loading crop details...</h2>;
    }

    // Error
    if (error) {
        return <h2 className="details-error">{error}</h2>;
    }

    // Crop not found
    if (!crop) {
        return <h2 className="details-error">Crop not found!</h2>;
    }


    return (

        <div className="crop-details">

            {/* Back Button */}

            <Link to="/crops-guidence" className="back-button">
                ← Back to Crops
            </Link>


            {/* Crop Header */}

            <div className="crop-details-header">

                <img
                    src={crop.image}
                    alt={crop.name}
                />

                <div className="crop-intro">

                    <span className="details-category">
                        {crop.category}
                    </span>

                    <h1>{crop.name}</h1>

                    <p className="scientific-name">
                        {crop.scientificName}
                    </p>

                    <p>{crop.description}</p>

                </div>

            </div>


            {/* Growing Conditions */}

            <div className="details-section">

                <h2>🌱 Growing Conditions</h2>

                <p><b>Soil:</b> {crop.soil}</p>

                <p><b>Climate:</b> {crop.climate}</p>

                <p><b>Temperature:</b> {crop.temperature}</p>

                <p><b>Water Requirement:</b> {crop.water}</p>

            </div>


            {/* Cultivation Information */}

            <div className="details-section">

                <h2>🚜 Cultivation Information</h2>

                <p><b>Sowing Season:</b> {crop.sowingSeason}</p>

                <p><b>Seed Selection:</b> {crop.seedSelection}</p>

                <p><b>Irrigation:</b> {crop.irrigation}</p>

            </div>


            {/* Fertilizers */}

            <div className="details-section">

                <h2>🧪 Fertilizer Information</h2>

                <ul>
                    {crop.fertilizers?.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>

            </div>


            {/* Diseases */}

            <div className="details-section">

                <h2>🦠 Common Diseases</h2>

                <ul>
                    {crop.diseases?.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>

            </div>


            {/* Pests */}

            <div className="details-section">

                <h2>🐛 Common Pests</h2>

                <ul>
                    {crop.pests?.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>

            </div>


            {/* Harvesting */}

            <div className="details-section">

                <h2>🌾 Harvesting Information</h2>

                <p>{crop.harvesting}</p>

            </div>

        </div>

    );

}

export default CropDetails;