import "./UserMenu.css";

import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";

import {
    UserRound,
    Telescope,
    BookOpen,
    Settings,
    LogIn
} from "lucide-react";


const UserMenu = ({ isOpen, onClose, anchorRef }) => {

    const navigate = useNavigate();

    const menuRef = useRef(null);

    const [menuPosition, setMenuPosition] = useState({
        top: 0,
        right: 12,
        maxHeight: "auto"
    });


    // Calculate dropdown position
    useEffect(() => {

        if (!isOpen || !anchorRef.current) return;

        const updatePosition = () => {

            const buttonRect = anchorRef.current.getBoundingClientRect();

            const top = Math.min(
                buttonRect.bottom + 10,
                window.innerHeight - 16
            );

            const right = Math.max(
                12,
                window.innerWidth - buttonRect.right
            );

            setMenuPosition({
                top,
                right,
                maxHeight: `calc(100dvh - ${top + 16}px)`
            });
        };

        updatePosition();

        window.addEventListener("resize", updatePosition);
        window.addEventListener("scroll", updatePosition, true);

        return () => {
            window.removeEventListener("resize", updatePosition);
            window.removeEventListener("scroll", updatePosition, true);
        };

    }, [isOpen, anchorRef]);


    // Close dropdown when clicking outside
    useEffect(() => {

        if (!isOpen) return;

        const handleOutsideClick = (event) => {

            const clickedInsideMenu =
                menuRef.current?.contains(event.target);

            const clickedOnButton =
                anchorRef.current?.contains(event.target);

            if (!clickedInsideMenu && !clickedOnButton) {
                onClose();
            }
        };

        document.addEventListener("pointerdown", handleOutsideClick);

        return () => {
            document.removeEventListener(
                "pointerdown",
                handleOutsideClick
            );
        };

    }, [isOpen, onClose, anchorRef]);


    if (!isOpen) return null;


    return createPortal(

        <div
            className="user-menu"
            ref={menuRef}
            style={menuPosition}
        >

            {/* Header */}
            <div className="user-menu-header">

                <h1>Guest Explorer</h1>

                <p>Exploring the universe</p>

            </div>


            {/* Menu Options */}
            <div className="user-menu-options">

                <button
                    type="button"
                    onClick={() => {
                        navigate("/my-profile");
                        onClose();
                    }}
                >
                    <UserRound size={20} />
                    <span>My Profile</span>
                </button>

                <button type="button"
                    onClick={() => {
                        navigate("/my-discoveries");
                        onClose();
                    }}>
                    <Telescope size={20} />
                    <span>My Discoveries</span>
                </button>

                <button type="button"
                    onClick={() => {
                        navigate("/learning-progress");
                        onClose();
                    }}>
                    <BookOpen size={20} />
                    <span>Learning Progress</span>
                </button>

                <button type="button"
                onClick={() => {
                    navigate("/settings");
                    onClose();
                }}>
                    <Settings size={20} />
                    <span>Settings</span>
                </button>

            </div>


            {/* Divider */}
            <div className="user-menu-divider"></div>


            {/* Authentication */}
            <button
                type="button"
                className="user-menu-auth"
            >

                <LogIn size={20} />

                <span>Sign In / Create Account</span>

            </button>


            {/* Footer */}
            <div className="user-menu-footer">

                <p>Guest Mode · Explore Freely</p>

            </div>

        </div>,

        document.body

    );
};


export default UserMenu;