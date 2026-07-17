import { useState, useEffect, useRef } from 'react';

function Navbar(props) {
  const activePage = props.activePage;
  const setPage = props.setPage;

  // State: Sidebar toggler
  const [isOpen, setIsOpen] = useState(false);

  
  const [theme, setTheme] = useState(function() {
    return localStorage.getItem('portfolio-theme') || 'dark';
  });

  const navRef = useRef(null);

  // Theme apply controller
  useEffect(function() {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  
  useEffect(function() {
    function handleClickOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function handleEscKey(event) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscKey);

    return function() {
      // Clean listeners to avoid massive memory leaks
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscKey);
    };
  }, []);

  function toggleTheme() {
    setTheme(function(prevTheme) {
      return prevTheme === 'dark' ? 'light' : 'dark';
    });
  }

  function handleNavigation(pageName) {
    setPage(pageName);
    setIsOpen(false); 
  }

  function getLinkClass(pageName) {
    return activePage === pageName ? "nav-links active-link" : "nav-links";
  }

  // Navigation array for clean modular structure
  const navItems = ['home', 'projects', 'skills', 'contact'];

  return (
    <nav className="navbar" ref={navRef}>
      <div className="nav-container">
        
        {/* Brand Logo */}
        <span 
          className="nav-logo" 
          onClick={function() { handleNavigation('home'); }}
        >
          Portfolio
        </span>

        {/* Hamburger Icon button */}
        <button 
          className={isOpen ? "menu-icon active" : "menu-icon"} 
          onClick={function() { setIsOpen(!isOpen); }}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        {/* Nav Links menu */}
        <ul className={isOpen ? "nav-menu active" : "nav-menu"}>
          {navItems.map(function(item) {
            return (
              <li className="nav-item" key={item}>
                <span 
                  className={getLinkClass(item)} 
                  onClick={function() { handleNavigation(item); }}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </span>
              </li>
            );
          })}

          {/* Theme Toggle Button */}
          <li className="nav-item">
            <button className="theme-toggle-btn" onClick={toggleTheme}>
              {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
            </button>
          </li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;