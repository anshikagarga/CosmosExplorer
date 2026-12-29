
import './Navbar.css';
import { useEffect, useRef, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  Search,
  Sparkles,
  UserRound,
  Menu,
  X
} from 'lucide-react';

import SearchOverlay from './SearchOverlay';
import COSMOModal from './COSMOModal';
import UserMenu from './UserMenu';

const Navbar = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAiGuide, setIsAiGuide] = useState(false);
  const [isScroll, setIsScroll] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userButtonRef = useRef(null);

  // Detect navbar scroll state
  useEffect(() => {
    const handleScroll = () => {
      setIsScroll(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Close menus and overlays when Escape is pressed
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        setIsSearchOpen(false);
        setIsAiGuide(false);
        setIsUserMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <nav className={`nav ${isScroll ? 'scrolled' : ''}`}>

        {/* Brand */}
        <div className="nav-brand">
          <Link to="/" onClick={closeMenu}>
            COSMOS EXPLORER
          </Link>
        </div>

        {/* Navigation Links */}
        <div
          id="primary-navigation"
          className={`nav-links ${isMenuOpen ? 'menu-open' : ''}`}
        >
          <NavLink to="/explore" onClick={closeMenu}>
            Explore
          </NavLink>

          <NavLink to="/solar-system" onClick={closeMenu}>
            Solar System
          </NavLink>

          <NavLink to="/deep-space" onClick={closeMenu}>
            Deep Space
          </NavLink>

          <NavLink to="/missions" onClick={closeMenu}>
            Missions
          </NavLink>

          <NavLink to="/learn" onClick={closeMenu}>
            Learn
          </NavLink>
        </div>

        {/* Navigation Actions */}
        <div className="nav-actions">

          {/* Search */}
          <button
            className="nav-icon"
            aria-label="Open search"
            onClick={() => {
              closeMenu();
              setIsAiGuide(false);
              setIsUserMenuOpen(false);
              setIsSearchOpen(true);
            }}
          >
            <Search size={20} />
          </button>

          {/* COSMO Guide */}
          <button
            className="ai-guide"
            onClick={() => {
              closeMenu();
              setIsSearchOpen(false);
              setIsUserMenuOpen(false);
              setIsAiGuide(true);
            }}
          >
            <Sparkles size={17} />
            <span>Guide</span>
          </button>

          {/* User Menu */}
          <div className="nav-user-container">

            <button
              ref={userButtonRef}
              className="nav-icon"
              aria-label="User Profile"
              aria-expanded={isUserMenuOpen}
              onClick={() => {
                closeMenu();
                setIsSearchOpen(false);
                setIsAiGuide(false);
                setIsUserMenuOpen(prev => !prev);
              }}
            >
              <UserRound size={20} />
            </button>

            <UserMenu
              isOpen={isUserMenuOpen}
              onClose={() => setIsUserMenuOpen(false)}
              anchorRef={userButtonRef}
            />
          </div>

          {/* Mobile Navigation Toggle */}
          <button
            className="menu-toggle"
            onClick={() => setIsMenuOpen(prev => !prev)}
            aria-label={
              isMenuOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            aria-expanded={isMenuOpen}
            aria-controls="primary-navigation"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>
      </nav>

      {/* Search Overlay */}
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      {/* COSMO Modal */}
      <COSMOModal
        isOpen={isAiGuide}
        onClose={() => setIsAiGuide(false)}
      />

    </>
  );
};

export default Navbar;
