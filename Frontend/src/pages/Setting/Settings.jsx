import React, { useState } from 'react'
import "./Settings.css"

const Settings = () => {

    const [profile, setProfile] = useState({

        name: "DataExplorer",

        email: "explorer@example.com"
    });

    const [theme, setTheme] = useState("dark");

    const [language, setLanguage] = useState("English");

    const [notifications, setNotifications] = useState({
        email: true,
        push: true
    });

    const updateProfile = (e) => {
        e.preventDefault();
        alert("Profile updated successfully");
    }

    const toggleNotification = (key) => {
        setNotifications(prev => ({
            ...prev,
            [key] : !prev[key]
        }))
    };


  return (
    <div className={`settings-page ${theme}`}>

        <header className='settings-header'>
            <div>
                <h1>⚙ Settings</h1>
                <p>Manage your account and preference</p>
            </div>
        </header>

        <div className="settings-grid">

            <section className='settings-card'>
                <h2>👤 Profile Settings</h2>
                <form onSubmit={updateProfile}>
                    <div className="profile-avatar">
                        🚀
                    </div>

                    <label>Full Name</label>
                    <input value={profile.name} onChange={(e) => setProfile({
                        ...profile,
                        name: e.target.value
                    })}/>

                    <label>Email Address</label>
                    <input value={profile.email} onChange={(e) => setProfile({
                        ...profile,
                        email : e.target.value
                    })}/>

                    <button type='submit'>Update Profile</button>
                </form>
            </section>

            <section className='settings-card'>

                <h2>🎨 Preferences</h2>

                <label>Theme</label>
                <select value={theme} onChange={(e) => setTheme(
                    e.target.value
                )}>
                    <option value="dark">Dark Mode</option>

                    <option value="light">Light Mode</option>

                </select>

                <label>Language</label>
                <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                    <option>English</option>
                    <option>Hindi</option>
                    <option>French</option>
                    <option>Spanish</option>
                </select>

                <h3>Notification</h3>
                <div className="setting-row">
                    <span>Email Notifications</span>
                    <input type='checkbox' checked={notifications.email}
                    onChange={() => toggleNotification("email")}/>

                    
                </div>
                <div className="setting-row">
                    <span>Push Notifications</span>
                    <input type='checkbox' checked={notifications.push}
                    onChange={() => toggleNotification("push")}/>

                    
                </div>


            </section>

            <section className="settings-card">
                 <h2>🔐 Data & Privacy</h2>
                 <div className="privacy-item">
                    <div>
                        <h3>Download My Data</h3>
                        <p>Get a copy of your account data.</p>
                    </div>

                    <button type='button' className='secondary-btn'>Download</button>
                 </div>

                 <div className="privacy-item">
                    <div>
                        <h3>Delete Account</h3>
                        <p> Permanetly delete yout account</p>
                    </div>

                    <button type='button' className='danger-btn'>Delete</button>
                 </div>
            </section>

            <section className='settings-card'>
                <h2>🌌 About CosmosExplorer</h2>
                <h3>CosmosExplorer v1.0.0</h3>
                <p>
                    Your personal space exploration companion.
                    Discover the universe with data and AI.
                </p>

                <div className="about-links">
                    <a href='/privacy'>Privacy Policy</a>
                    <a href='/terms'>Terms of Service</a>
                    <a href='/contact'>Contact Us</a>
                </div>
            </section>
        </div>

    </div>
  )
}

export default Settings