
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DiscoveryCard from "../../components/DiscoveryCard";
import "./MyDiscoveries.css";

const MyDiscoveries = () => {
    const navigate = useNavigate();

    const [activeFilter, setActiveFilter] = useState("All");

    const discoveries = [
        {
            id: 1,
            category: "Galaxy",
            title: "Andromeda Galaxy",
            description: "The nearest spiral galaxy to the Milky Way, visible to the naked eye.",
            date: "Apr 24, 2025",
            views: "1.2k views",
            image: "/assets/andromeda.jpg"
        },
        {
            id: 2,
            category: "Nebulae",
            title: "Orion Nebula",
            description: "A stellar nursery where new stars are born.",
            date: "Apr 20, 2025",
            views: "850 views",
            image: "/assets/orion-nebula.jpg"
        },
        {
            id: 3,
            category: "Planets",
            title: "Saturn",
            description: "The jewel of our solar system with its stunning rings.",
            date: "Apr 18, 2025",
            views: "720 views",
            image: "/assets/saturn.jpg"
        }
    ];

    const filters = [
        "All",
        "Galaxies",
        "Planets",
        "Stars",
        "Nebulae"
    ];

    const filteredDiscoveries = discoveries.filter((item) => {
        if (activeFilter === "All") return true;

        return item.category === activeFilter.slice(0, -1) ||
            item.category === activeFilter;
    });

    return (
        <div className="discoveries-page">

            {/* Hero Section */}
            <section className="discoveries-hero">

                <span className="hero-icon">🪐</span>

                <h1>
                    My <span>Discoveries</span>
                </h1>

                <p>
                    Explore the cosmos, one discovery at a time...
                </p>

            </section>

            {/* Category Filters */}
            <div className="discovery-filters">

                {filters.map((filter) => (
                    <button
                        key={filter}
                        className={
                            activeFilter === filter ? "active" : ""
                        }
                        onClick={() => setActiveFilter(filter)}
                    >
                        {filter}
                    </button>
                ))}

            </div>

            {/* Discovery Cards */}
            <div className="discoveries-grid">

                {filteredDiscoveries.length > 0 ? (
                    filteredDiscoveries.map((item) => (
                        <DiscoveryCard
                            key={item.id}
                            item={item}
                        />
                    ))
                ) : (
                    <div className="empty-discoveries">
                        <h2>No discoveries yet!</h2>
                        <p>Explore the universe to find something amazing.</p>
                    </div>
                )}

            </div>

            {/* Explore Banner */}
            <section className="explore-banner">

                <div className="astronaut">👨‍🚀</div>

                <div className="banner-content">

                    <h2>Ready for another cosmic adventure?</h2>

                    <p>
                        Keep exploring and add more wonders to your collection.
                    </p>

                    <button onClick={() => navigate("/explore")}>
                        Explore Now ✨
                    </button>

                </div>

            </section>

        </div>
    );
};

export default MyDiscoveries;
