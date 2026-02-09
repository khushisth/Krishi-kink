import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiUser, FiLogOut } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useTranslation } from '../../hooks/useTranslation';
import LanguageToggle from './LanguageToggle';
import ThemeToggle from './ThemeToggle';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { user, isAuthenticated, isAdmin, logout } = useAuth();
    const navigate = useNavigate();
    const { t } = useTranslation();

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    const handleLogout = () => {
        logout();
        navigate('/');
        closeMenu();
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo" onClick={closeMenu}>
                    <span className="logo-icon">🌾</span>
                    <span className="logo-text">Krishi-link</span>
                </Link>

                <div className={`navbar-menu ${isOpen ? 'active' : ''}`}>
                    <NavLink to="/products" className="nav-link" onClick={closeMenu}>
                        {t('nav.products')}
                    </NavLink>
                    <NavLink to="/about" className="nav-link" onClick={closeMenu}>
                        {t('nav.about')}
                    </NavLink>
                    <NavLink to="/contact" className="nav-link" onClick={closeMenu}>
                        {t('nav.contact')}
                    </NavLink>

                    {isAuthenticated ? (
                        <div className="nav-auth">
                            {isAdmin && (
                                <NavLink to="/admin" className="nav-link admin-link" onClick={closeMenu}>
                                    {t('nav.dashboard')}
                                </NavLink>
                            )}
                            <div className="user-menu">
                                <span className="user-name">
                                    <FiUser /> {user?.name}
                                </span>
                                <button className="btn-logout" onClick={handleLogout}>
                                    <FiLogOut /> {t('nav.logout')}
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="nav-auth">
                            <NavLink to="/login" className="nav-link" onClick={closeMenu}>
                                {t('nav.login')}
                            </NavLink>
                            <NavLink to="/register" className="btn btn-primary btn-signup" onClick={closeMenu}>
                                {t('nav.register')}
                            </NavLink>
                        </div>
                    )}

                    <div className="nav-controls">
                        <LanguageToggle />
                        <ThemeToggle />
                    </div>
                </div>

                <button className="navbar-toggle" onClick={toggleMenu}>
                    {isOpen ? <FiX /> : <FiMenu />}
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
