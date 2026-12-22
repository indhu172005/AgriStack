import { useState } from "react";
import "../styles/Agrilearn.css";

function AgriLearn() {

    // Available video categories
    const categories = [
        "All",
        "Crop Cultivation",
        "Disease Management",
        "Organic Farming",
        "Irrigation",
        "Sericulture",
        "Modern Agriculture"
    ];

    // Farming video details
    const videos = [
        {
            id: 1,
            title: "Rice Cultivation Techniques",
            category: "Crop Cultivation",
            description: "Learn the System of Rice Intensification (SRI), a water-saving method for higher paddy yield.",
            language: "Tamil",
            videoId: "TP4CV0L4_n4"
        },
        {
            id: 2,
            title: "Turmeric Cultivation",
            category: "Crop Cultivation",
            description: "Understand turmeric planting, crop management and harvesting.",
            language: "Tamil",
            videoId: "g02BSy_elOw"
        },
        {
            id: 3,
            title: "Disease Management in Chilli",
            category: "Disease Management",
            description: "Learn how to identify and control chilli leaf curl, a common chilli disease.",
            language: "Tamil",
            videoId: "FZs6IxL6Umc"
        },
        {
            id: 4,
            title: "Crop Disease Prevention",
            category: "Disease Management",
            description: "Understand basic crop protection and disease prevention practices.",
            language: "English",
            videoId: "TtgoIrKuYlg"
        },
        {
            id: 5,
            title: "Organic Farming Techniques",
            category: "Organic Farming",
            description: "Discover sustainable farming methods and organic cultivation practices.",
            language: "Tamil",
            videoId: "KCFnqh-k5Mc"
        },
        {
            id: 6,
            title: "Drip Irrigation Techniques",
            category: "Irrigation",
            description: "Learn how drip irrigation saves water and improves crop growth.",
            language: "Tamil",
            videoId: "sJe4KeFtb_w"
        },
        {
            id: 7,
            title: "Mulberry Cultivation",
            category: "Sericulture",
            description: "Learn the basics of mulberry cultivation for silkworm rearing.",
            language: "Tamil",
            videoId: "U2WU5M3p23U"
        },
        {
            id: 8,
            title: "Silkworm Rearing Techniques",
            category: "Sericulture",
            description: "Understand silkworm rearing and basic sericulture practices.",
            language: "English",
            videoId: "znO7dxdJ63s"
        },
        {
            id: 9,
            title: "Modern Farming Technologies",
            category: "Modern Agriculture",
            description: "Explore modern technologies used in smart and precision agriculture.",
            language: "English",
            videoId: "e-CWmbfHT-Y"
        }
    ];

    // State management
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [searchInput, setSearchInput] = useState("");
    const [selectedVideo, setSelectedVideo] = useState(null);

    // Filter videos based on category and search
    const filteredVideos = videos.filter((video) => {

        const categoryMatch =
            selectedCategory === "All" ||
            video.category === selectedCategory;

        const searchMatch =
            video.title.toLowerCase().includes(searchInput.toLowerCase()) ||
            video.category.toLowerCase().includes(searchInput.toLowerCase());

        return categoryMatch && searchMatch;
    });

    // Open video popup (falls back to a YouTube search if a video has no ID)
    const handlePlayVideo = (video) => {

        if (!video.videoId) {
            window.open(
                `https://www.youtube.com/results?search_query=${encodeURIComponent(
                    video.title + " " + video.language + " farming"
                )}`,
                "_blank",
                "noopener,noreferrer"
            );

            return;
        }

        setSelectedVideo(video);
    };

    // Close video popup
    const handleCloseVideo = () => {
        setSelectedVideo(null);
    };

    return (

        <div className="agrilearn-page">

            {/* HEADER */}

            <div className="agrilearn-header">

                <span className="agrilearn-tag">
                    🌱 AGRO LEARNING CENTER
                </span>

                <h1>Learn Farming with AgriStack</h1>

                <p>
                    Explore educational farming videos and improve your
                    agricultural knowledge. Learn crop cultivation,
                    disease management, irrigation, sericulture and
                    modern farming techniques.
                </p>

            </div>


            {/* SEARCH */}

            <div className="agrilearn-search">

                <div className="search-box">

                    <span>🔍</span>

                    <input
                        type="text"
                        placeholder="Search farming videos..."
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                    />

                </div>

            </div>


            {/* CATEGORY FILTER */}

            <div className="category-section">

                <h2>Explore Categories</h2>

                <div className="category-list">

                    {categories.map((category) => (

                        <button
                            key={category}
                            className={`category-btn ${
                                selectedCategory === category ? "active" : ""
                            }`}
                            onClick={() => setSelectedCategory(category)}
                        >
                            {category}
                        </button>

                    ))}

                </div>

            </div>


            {/* VIDEO SECTION */}

            <div className="video-section">

                <div className="video-section-heading">

                    <h2>
                        {selectedCategory === "All"
                            ? "All Farming Videos"
                            : selectedCategory}
                    </h2>

                    <span className="video-count">
                        {filteredVideos.length} Videos
                    </span>

                </div>


                {/* VIDEO CARDS */}

                {filteredVideos.length > 0 ? (

                    <div className="video-grid">

                        {filteredVideos.map((video) => (

                            <div className="video-card" key={video.id}>

                                {/* THUMBNAIL */}

                                <div className="video-thumbnail">

                                    {video.videoId ? (

                                        <img
                                            src={`https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
                                            alt={video.title}
                                            loading="lazy"
                                        />

                                    ) : (

                                        <div className="video-placeholder">

                                            <span>🌾</span>

                                            <p>Farming Learning Video</p>

                                        </div>

                                    )}

                                    <div className="thumbnail-content">

                                        <span>▶</span>

                                    </div>

                                    <span className="video-duration">
                                        {video.language}
                                    </span>

                                </div>


                                {/* VIDEO INFORMATION */}

                                <div className="video-card-content">

                                    <span className="video-category">
                                        {video.category}
                                    </span>

                                    <h3>{video.title}</h3>

                                    <p>{video.description}</p>

                                    <button
                                        className="watch-video-btn"
                                        onClick={() => handlePlayVideo(video)}
                                    >
                                        {video.videoId
                                            ? "▶ Watch Video"
                                            : "🔎 Find Video"}
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                ) : (

                    <div className="no-videos">

                        <h3>😕 No Videos Found</h3>

                        <p>
                            Try searching with another keyword or
                            selecting a different category.
                        </p>

                    </div>

                )}

            </div>


            {/* YOUTUBE VIDEO MODAL */}

            {selectedVideo && (

                <div
                    className="video-modal-overlay"
                    onClick={handleCloseVideo}
                >

                    <div
                        className="video-modal"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="video-modal-header">

                            <h2>{selectedVideo.title}</h2>

                            <button
                                className="close-video-btn"
                                onClick={handleCloseVideo}
                            >
                                ×
                            </button>

                        </div>


                        {/* YOUTUBE PLAYER */}

                        <div className="video-player">

                            <iframe
                                src={`https://www.youtube.com/embed/${selectedVideo.videoId}?autoplay=1`}
                                title={selectedVideo.title}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            />

                        </div>


                        <p className="modal-description">
                            {selectedVideo.description}
                        </p>

                        {/* Fallback: some uploaders block embedding */}
                        <a
                            className="modal-youtube-link"
                            href={`https://www.youtube.com/watch?v=${selectedVideo.videoId}`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Video not playing? Watch on YouTube ↗
                        </a>

                    </div>

                </div>

            )}

        </div>

    );

}

export default AgriLearn;