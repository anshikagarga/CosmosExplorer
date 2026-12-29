import "./DiscoveryCard.css";

const DiscoveryCard = ({ item }) => {
    return (
        <div className="discovery-card">

            <div
                className="discovery-image"
                style={{
                    backgroundImage: `url(${item.image})`
                }}
            >
                <span className="category-tag">
                    {item.category}
                </span>

                <button className="save-btn">
                    ♡
                </button>
            </div>

            <div className="discovery-content">

                <h2>{item.title}</h2>

                <p>{item.description}</p>

                <div className="discovery-meta">
                    <span>{item.date}</span>
                    <span>{item.views}</span>
                </div>

            </div>

        </div>
    );
};

export default DiscoveryCard;