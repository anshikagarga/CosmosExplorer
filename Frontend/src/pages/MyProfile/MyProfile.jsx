
import React, { useState } from "react";
import "./MyProfile.css";

import {
    UserRound, Edit3, Star, Telescope, BookOpen,
    Rocket, Clock, Save, X, Mail, MapPin,
    AtSign, Globe, Orbit, Sparkles, Calendar,
    CheckCircle, BookMarked
} from "lucide-react";

const MyProfile = () => {

    // Profile data
    const [profile, setProfile] = useState({
        name: "Alex Explorer",
        username: "alex_explorer",
        email: "alex@example.com",
        country: "India",
        favouriteTopic: "Black Holes"
    });

    const [tempProfile, setTempProfile] = useState(profile);
    const [isEditing, setIsEditing] = useState(false);

    // Interests
    const allInterests = [
        "Black Holes",
        "Exoplanets",
        "Solar System",
        "Galaxies",
        "Space Missions",
        "Astrophysics",
        "Nebulae",
        "Cosmology"
    ];

    const [interests, setInterests] = useState([
        "Black Holes",
        "Exoplanets",
        "Solar System",
        "Galaxies"
    ]);

    const [tempInterests, setTempInterests] = useState(interests);
    const [editInterests, setEditInterests] = useState(false);

    // Profile edit functions
    const handleEdit = () => {
        setTempProfile(profile);
        setIsEditing(true);
    };

    const handleSave = () => {
        if (!tempProfile.name.trim() || !tempProfile.email.trim()) {
            alert("Name and Email are required!");
            return;
        }

        setProfile(tempProfile);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setTempProfile(profile);
        setIsEditing(false);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;

        setTempProfile(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Interest functions
    const toggleInterest = (interest) => {
        setTempInterests(prev =>
            prev.includes(interest)
                ? prev.filter(item => item !== interest)
                : [...prev, interest]
        );
    };

    const saveInterests = () => {
        setInterests(tempInterests);
        setEditInterests(false);
    };

    const cancelInterests = () => {
        setTempInterests(interests);
        setEditInterests(false);
    };

    // Statistics
    const stats = [
        { icon: Telescope, value: "24", label: "Discoveries", color: "purple" },
        { icon: BookOpen, value: "12", label: "Lessons Completed", color: "cyan" },
        { icon: Rocket, value: "8", label: "Missions Explored", color: "orange" },
        { icon: Clock, value: "16h", label: "Exploration Time", color: "pink" }
    ];

    // Recent activities
    const activities = [
        {
            icon: Telescope,
            title: "Explored Black Holes",
            category: "Discovery",
            date: "Today",
            color: "purple"
        },
        {
            icon: BookMarked,
            title: "Completed Solar System Lesson",
            category: "Learning",
            date: "Yesterday",
            color: "cyan"
        },
        {
            icon: Rocket,
            title: "Started Mars Exploration",
            category: "Mission",
            date: "2 days ago",
            color: "orange"
        }
    ];

    return (
        <div className="myProfile">

            {/* Header */}
            <div className="profileHeader">
                <UserRound size={35} />
                <div>
                    <h1>My Profile</h1>
                    <p>Your cosmic journey at a glance</p>
                </div>
            </div>

            {/* Profile Banner */}
            <div className="profileCard">

                <div className="profileAvatar">
                    <UserRound size={65} />
                    <span className="avatarBadge">
                        <Star size={17} />
                    </span>
                </div>

                <div className="profileInfo">
                    <div className="profileName">
                        <h2>{profile.name}</h2>
                        <span className="explorerBadge">
                            <Star size={14} />
                            Space Enthusiast
                        </span>
                    </div>

                    <p>Explorer ID: CE-2026-0017</p>
                    <p>Member since 2026</p>

                    <p className="profileQuote">
                        Exploring the universe, one discovery at a time.
                    </p>
                </div>

                <button className="editButton" onClick={handleEdit}>
                    <Edit3 size={16} />
                    Edit Profile
                </button>
            </div>

            {/* Profile Edit Form */}
            {isEditing && (
                <div className="editForm sectionCard">
                    <h2>Edit Profile</h2>

                    <div className="editGrid">
                        {[
                            ["name", "Full Name"],
                            ["username", "Username"],
                            ["email", "Email Address"],
                            ["country", "Country"],
                            ["favouriteTopic", "Favourite Topic"]
                        ].map(([field, label]) => (
                            <div className="formGroup" key={field}>
                                <label>{label}</label>
                                <input
                                    type="text"
                                    name={field}
                                    value={tempProfile[field]}
                                    onChange={handleInputChange}
                                />
                            </div>
                        ))}
                    </div>

                    <div className="formActions">
                        <button onClick={handleSave} className="saveButton">
                            <Save size={16} /> Save Changes
                        </button>
                        <button onClick={handleCancel} className="cancelButton">
                            <X size={16} /> Cancel
                        </button>
                    </div>
                </div>
            )}

            {/* Statistics */}
            <div className="statsContainer">
                {stats.map((item, index) => {
                    const Icon = item.icon;

                    return (
                        <div className={`statsCard ${item.color}`} key={index}>
                            <Icon size={35} />
                            <div>
                                <h2>{item.value}</h2>
                                <p>{item.label}</p>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* About Me and Interests */}
            <div className="profileGrid">

                {/* About Me */}
                <div className="sectionCard">
                    <div className="sectionHeading">
                        <h2><UserRound size={20} /> About Me</h2>
                        <button onClick={handleEdit}>
                            <Edit3 size={17} />
                        </button>
                    </div>

                    <div className="aboutList">
                        <div>
                            <UserRound />
                            <span>Full Name</span>
                            <strong>{profile.name}</strong>
                        </div>

                        <div>
                            <AtSign />
                            <span>Username</span>
                            <strong>{profile.username}</strong>
                        </div>

                        <div>
                            <Mail />
                            <span>Email</span>
                            <strong>{profile.email}</strong>
                        </div>

                        <div>
                            <MapPin />
                            <span>Country</span>
                            <strong>{profile.country}</strong>
                        </div>

                        <div>
                            <Globe />
                            <span>Favourite Topic</span>
                            <strong>{profile.favouriteTopic}</strong>
                        </div>
                    </div>
                </div>

                {/* Interests */}
                <div className="sectionCard">
                    <div className="sectionHeading">
                        <h2><Orbit size={20} /> My Interests</h2>

                        <button onClick={() => {
                            setTempInterests(interests);
                            setEditInterests(true);
                        }}>
                            <Edit3 size={17} />
                        </button>
                    </div>

                    <p className="interestDescription">
                        Topics that spark your curiosity.
                    </p>

                    <div className="interestTags">
                        {interests.map(item => (
                            <span className="interestTag" key={item}>
                                <Sparkles size={13} />
                                {item}
                            </span>
                        ))}
                    </div>

                    {editInterests && (
                        <div className="interestEditor">
                            <h3>Select your interests</h3>

                            <div className="interestOptions">
                                {allInterests.map(item => (
                                    <button
                                        key={item}
                                        className={
                                            tempInterests.includes(item)
                                                ? "interestOption selected"
                                                : "interestOption"
                                        }
                                        onClick={() => toggleInterest(item)}
                                    >
                                        {tempInterests.includes(item) && (
                                            <CheckCircle size={14} />
                                        )}
                                        {item}
                                    </button>
                                ))}
                            </div>

                            <div className="formActions">
                                <button
                                    className="saveButton"
                                    onClick={saveInterests}
                                >
                                    <Save size={16} /> Save
                                </button>

                                <button
                                    className="cancelButton"
                                    onClick={cancelInterests}
                                >
                                    <X size={16} /> Cancel
                                </button>
                            </div>
                        </div>
                    )}
                </div>

            </div>

            {/* Recent Activity and Account Information */}
            <div className="profileGrid">

                {/* Recent Activity */}
                <div className="sectionCard">
                    <div className="sectionHeading">
                        <h2><Clock size={20} /> Recent Activity</h2>
                    </div>

                    <div className="activityList">
                        {activities.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <div className="activityItem" key={index}>
                                    <div className={`activityIcon ${item.color}`}>
                                        <Icon size={20} />
                                    </div>

                                    <div className="activityDetails">
                                        <h3>{item.title}</h3>
                                        <p>{item.category}</p>
                                    </div>

                                    <span className="activityDate">
                                        {item.date}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Account Information */}
                <div className="sectionCard">
                    <div className="sectionHeading">
                        <h2><Globe size={20} /> Account Information</h2>
                    </div>

                    <div className="accountList">
                        <div>
                            <Calendar />
                            <span>Account Created</span>
                            <strong>December 2026</strong>
                        </div>

                        <div>
                            <Star />
                            <span>Account Type</span>
                            <strong>Free Explorer</strong>
                        </div>
                    </div>

                    <div className="accountMessage">
                        <Sparkles size={20} />
                        <p>
                            Keep exploring the universe and unlock
                            new cosmic discoveries!
                        </p>
                    </div>
                </div>

            </div>

        </div>
    );
};

export default MyProfile;
