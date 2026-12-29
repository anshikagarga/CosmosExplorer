import './SearchOverlay.css';
import { useEffect, useState } from "react";
import searchData from "../data/searchData";


const SearchOverlay = ({ isOpen, onClose }) => {
    const [query, setQuery] = useState('');
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                console.log(event.key);
                onClose();
            }

        };
        if (isOpen) {
            window.addEventListener('keydown', handleKeyDown);
        }
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        }
    }, 
    [isOpen, onClose]);

    const filteredResults = searchData.filter((item) => {
        return(
            item.name.toLowerCase().includes(query.toLowerCase()) || item.category.toLowerCase().includes(query.toLowerCase())
        );
    });

    if(!isOpen){
        return null;
    }

    return (
        <div className="search-overlay">
            <div className="search-model">
                <div className="search-header">
                    <h2> Explore the universe</h2>
                    <button onClick={onClose}>Close</button>
                </div>
                <input type="text" placeholder="Search cosmic wonders... " 
                value={query} onChange={(event) => setQuery(event.target.value)} autoFocus/>
            
            <div className="search-results">
                {filteredResults.length > 0 ? (filteredResults.map((item) => (

                    <div className="search-result" key={item.id}>
                        <h3>{item.name}</h3>
                        <p>{item.category}</p>
                        <p>{item.description}</p>

                    </div>

                    ))):(
                        <p>No cosmic discoveries found.</p>
                    )}
            </div>
            </div>

        </div>
    );
};

export default SearchOverlay;