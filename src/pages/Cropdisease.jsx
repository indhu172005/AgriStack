import { useState } from "react";
import "../styles/Cropdisease.css";

function CropDisease() {

    const [selectedImage, setSelectedImage] = useState(null);
    const [previewImage, setPreviewImage] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState("");

    // Handle image upload
    const handleImageChange = (event) => {

        const file = event.target.files[0];

        if (!file) return;

        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            setError("Please upload a JPG, PNG or WEBP image.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Image size should be less than 5 MB.");
            return;
        }

        if (previewImage) {
            URL.revokeObjectURL(previewImage);
        }

        setSelectedImage(file);
        setPreviewImage(URL.createObjectURL(file));

        setResult(null);
        setError("");
    };


    // Convert image into Base64
    const convertImageToBase64 = (file) => {

        return new Promise((resolve, reject) => {

            const reader = new FileReader();

            reader.readAsDataURL(file);

            reader.onload = () => {
                const base64 = reader.result.split(",")[1];
                resolve(base64);
            };

            reader.onerror = () => {
                reject(new Error("Unable to read image."));
            };

        });

    };


    // Analyze crop image using Gemini AI
    const handleAnalyze = async () => {

        if (!selectedImage) {
            setError("Please upload a crop image first.");
            return;
        }

        setLoading(true);
        setError("");
        setResult(null);

        try {

            const base64Image = await convertImageToBase64(selectedImage);

            const response = await fetch(
                "https://backend-pxjuwnomc-rose-16cd.vercel.app/api/crop-disease",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        image: base64Image,

                        mime_type: selectedImage.type

                    })

                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message || "Unable to identify the crop disease."
                );
            }

            setResult(data.result);

        } catch (error) {

            console.error("Crop Disease Error:", error);

            setError(
                error.message || "Unable to analyze the image. Please try again."
            );

        } finally {

            setLoading(false);

        }

    };


    // Remove uploaded image
    const handleRemoveImage = () => {

        if (previewImage) {
            URL.revokeObjectURL(previewImage);
        }

        setSelectedImage(null);
        setPreviewImage("");
        setResult(null);
        setError("");

        // Reset file input
        const fileInput = document.getElementById("crop-image");

        if (fileInput) {
            fileInput.value = "";
        }

    };


    return (

        <div className="crop-disease-page">

            {/* Page Header */}

            <div className="disease-header">

                <span className="disease-tag">
                    AI POWERED AGRICULTURE
                </span>

                <h1>Crop Disease Detection</h1>

                <p>
                    Upload a photo of your affected crop and let Gemini AI
                    examine the image to identify possible diseases
                    and suggest solutions.
                </p>

            </div>


            {/* Upload Section */}

            <div className="disease-container">

                <div className="upload-section">

                    {/* Agriculture Emoji */}

                    <div className="upload-icon">
                        🌿
                    </div>

                    <h2>Upload Crop Image</h2>

                    <p>
                        Select a clear image of the affected plant leaf
                        or crop.
                    </p>

                    <label
                        htmlFor="crop-image"
                        className="upload-button"
                    >

                        <i className="fa-solid fa-cloud-arrow-up"></i>

                        Choose Image

                    </label>

                    <input
                        type="file"
                        id="crop-image"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleImageChange}
                        hidden
                    />

                    <span className="upload-info">
                        JPG, JPEG, PNG, WEBP | Maximum 5 MB
                    </span>

                </div>


                {/* Image Preview */}

                {previewImage && (

                    <div className="image-preview-section">

                        <h3>Uploaded Image</h3>

                        <div className="image-preview">

                            <img
                                src={previewImage}
                                alt="Uploaded crop"
                            />

                        </div>

                        <div className="image-actions">

                            <button
                                className="analyze-button"
                                onClick={handleAnalyze}
                                disabled={loading}
                            >

                                {loading ? (

                                    <>
                                        <i className="fa-solid fa-spinner fa-spin"></i>
                                        Analyzing Image...
                                    </>

                                ) : (

                                    <>
                                        <i className="fa-solid fa-magnifying-glass"></i>
                                        Analyze Disease
                                    </>

                                )}

                            </button>


                            <button
                                className="remove-button"
                                onClick={handleRemoveImage}
                                disabled={loading}
                            >

                                <i className="fa-solid fa-trash"></i>
                                Remove Image

                            </button>

                        </div>

                    </div>

                )}


                {/* Error Message */}

                {error && (

                    <div className="disease-error">

                        <i className="fa-solid fa-circle-exclamation"></i>

                        {error}

                    </div>

                )}


                {/* Disease Detection Result */}

                {result && (

                    <div className="disease-result">

                        <div className="result-heading">

                            <i className="fa-solid fa-circle-check"></i>

                            <h2>AI Analysis Result</h2>

                        </div>


                        <div className="result-details">

                            <div className="result-card">

                                <span>Crop Name</span>

                                <h3>{result.crop}</h3>

                            </div>


                            <div className="result-card">

                                <span>Possible Disease</span>

                                <h3>{result.disease}</h3>

                            </div>


                            <div className="result-card">

                                <span>Confidence / Assessment</span>

                                <h3>{result.confidence}</h3>

                            </div>

                        </div>


                        <div className="result-information">

                            <div className="information-item">

                                <h3>
                                    <i className="fa-solid fa-leaf"></i>
                                    Symptoms
                                </h3>

                                <p>{result.symptoms}</p>

                            </div>


                            <div className="information-item">

                                <h3>
                                    <i className="fa-solid fa-kit-medical"></i>
                                    Treatment
                                </h3>

                                <p>{result.treatment}</p>

                            </div>


                            <div className="information-item">

                                <h3>
                                    <i className="fa-solid fa-shield-heart"></i>
                                    Prevention
                                </h3>

                                <p>{result.prevention}</p>

                            </div>

                        </div>


                        <p className="result-disclaimer">

                            AI-generated identification is preliminary.
                            Image-based predictions may be incorrect.
                            Consult an agricultural expert or your
                            department before applying treatments.

                        </p>

                    </div>

                )}

            </div>

        </div>

    );

}

export default CropDisease;