import { useEffect } from "react";
import "./COSMOModal.css";

const COSMOModal = ({isOpen, onClose}) => {
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onClose();
            }
        };
        if (isOpen) {
            window.addEventListener('keydown', handleKeyDown);
        }


        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        }
    }, [isOpen, onClose]);

    if (!isOpen) {
        return null;
    }


    return (
        <div className="cosmo-overlay " onClick={(event) => {
            if (event.target === event.currentTarget) {
                onClose();
            }
        }}>
            <div className="cosmo-modal" role="dialog" aria-modal="true" aria-labelledby="cosmo-title">

                <div className="cosmo-header">
                    <h2 id="cosmo-title">Meet COSMO</h2>
                    <button className="cosmo-close"
                        onClick={onClose}
                        aria-label="Close Cosmo"
                    >x</button>
                </div>

                <div className="cosmo-content">
                    <h3>Your AI Space Guide ✨</h3>

                    <p>
                        Hello, Explorer! I'm COSMO.
                        Your companion for discovering the wonders of space.
                    </p>

                    <p>
                        From distant galaxies to mysterious black holes,
                        let's explore the universe together!
                    </p>
                </div>
                <div className="cosmo-capabilities">
                    <h3>What can I help you with ?</h3>
                    <ul>
                        <li>Explore planets and the Solar System</li>
                        <li>Understand stars and galaxies</li>
                        <li>Learn about black holes</li>
                        <li>Discover space missions</li>
                    </ul>
                </div>

                <div className="cosmo-footer">
                    <p>Ready for your next cosmic discovery? 🚀</p>
                </div>

            </div>
        </div>
    )
}

export default COSMOModal;