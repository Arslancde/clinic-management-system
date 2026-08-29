import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaUserMd, FaSignOutAlt, FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css'; // Import Navbar CSS

const Navbar = () => {
  const { user, logout, isAuthenticated, isPatient, isDoctor, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar-wrapper">
      <div className="navbar-container">
        <div className="navbar-inner">
          <Link to="/" className="navbar-brand">
            <div className="navbar-logo">
              <FaUserMd />
            </div>
            <span className="navbar-brand-text">ClinicMS</span>
          </Link>

          {/* Desktop Menu */}
          <div className="navbar-menu">
            {isAuthenticated ? (
              <>
                {/* Patient Links */}
                {isPatient && (
                  <>
                    <Link to="/dashboard" className="navbar-link">Dashboard</Link>
                    <Link to="/doctors" className="navbar-link">Find Doctors</Link>
                    <Link to="/my-appointments" className="navbar-link">My Appointments</Link>
                  </>
                )}

                {/* Doctor Links */}
                {isDoctor && (
                  <>
                    <Link to="/dashboard" className="navbar-link">Dashboard</Link>
                    <Link to="/doctor-appointments" className="navbar-link">Appointments</Link>
                  </>
                )}

                {/* Admin Links */}
                {isAdmin && (
                  <>
                    <Link to="/dashboard" className="navbar-link">Dashboard</Link>
                    <Link to="/admin-dashboard" className="navbar-link">Admin Panel</Link>
                  </>
                )}

                <div className="navbar-user-section">
                  <div className="navbar-avatar">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="navbar-username">{user?.name}</span>
                  <button onClick={handleLogout} className="navbar-logout-btn">
                    <FaSignOutAlt />
                    <span className="hidden lg:inline">Logout</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="navbar-auth">
                <Link to="/login" className="navbar-login-link">Login</Link>
                <Link to="/register" className="navbar-register-btn">Register</Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={toggleMenu} className="navbar-mobile-toggle">
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="navbar-mobile-menu">
            {isAuthenticated ? (
              <>
                {isPatient && (
                  <>
                    <Link to="/dashboard" className="navbar-mobile-link" onClick={toggleMenu}>Dashboard</Link>
                    <Link to="/doctors" className="navbar-mobile-link" onClick={toggleMenu}>Find Doctors</Link>
                    <Link to="/my-appointments" className="navbar-mobile-link" onClick={toggleMenu}>My Appointments</Link>
                  </>
                )}
                {isDoctor && (
                  <>
                    <Link to="/dashboard" className="navbar-mobile-link" onClick={toggleMenu}>Dashboard</Link>
                    <Link to="/doctor-appointments" className="navbar-mobile-link" onClick={toggleMenu}>Appointments</Link>
                  </>
                )}
                {isAdmin && (
                  <>
                    <Link to="/dashboard" className="navbar-mobile-link" onClick={toggleMenu}>Dashboard</Link>
                    <Link to="/admin-dashboard" className="navbar-mobile-link" onClick={toggleMenu}>Admin Panel</Link>
                  </>
                )}
                <button onClick={() => { handleLogout(); toggleMenu(); }} className="navbar-mobile-logout">
                  <FaSignOutAlt /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="navbar-mobile-link" onClick={toggleMenu}>Login</Link>
                <Link to="/register" className="navbar-mobile-link" onClick={toggleMenu}>Register</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;