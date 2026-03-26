import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiUser, FiLogOut, FiShoppingCart, FiGrid, FiMessageCircle, FiCalendar, FiCloud, FiBriefcase } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useTranslation } from '../../hooks/useTranslation';
import LanguageToggle from './LanguageToggle';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { user, isAuthenticated, isAdmin, isFarmer, logout } = useAuth();
    const { cartCount } = useCart();
    const navigate = useNavigate();
    const { t } = useTranslation();

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    const handleLogout = () => {
        logout();
        navigate('/');
        closeMenu();
    };

    const linkClass = ({ isActive }) => 
        `text-gray-700 dark:text-gray-200 hover:text-primary-600 dark:hover:text-primary-400 transition-colors ${isActive ? 'text-primary-600 dark:text-primary-400 font-medium' : ''}`;

    return (
        <nav className="fixed top-0 left-0 right-0 bg-white dark:bg-gray-800 shadow-sm z-50">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 text-xl font-semibold text-gray-900 dark:text-white" onClick={closeMenu}>
                    <span>🌾</span>
                    <span>Krishi-link</span>
                </Link>

                <div className={`${isOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row absolute md:relative top-16 md:top-0 left-0 right-0 bg-white dark:bg-gray-800 md:bg-transparent p-4 md:p-0 gap-4 md:gap-6 items-start md:items-center shadow-lg md:shadow-none`}>
                    <NavLink to="/products" className={linkClass} onClick={closeMenu}>
                        {t('nav.products')}
                    </NavLink>
                    <NavLink to="/weather" className={linkClass} onClick={closeMenu}>
                        <span className="flex items-center gap-1"><FiCloud /> {t('nav.weather')}</span>
                    </NavLink>
                    <NavLink to="/collaboration" className={linkClass} onClick={closeMenu}>
                        <span className="flex items-center gap-1"><FiBriefcase /> {t('nav.collaboration')}</span>
                    </NavLink>
                    <NavLink to="/about" className={linkClass} onClick={closeMenu}>
                        {t('nav.about')}
                    </NavLink>
                    <NavLink to="/contact" className={linkClass} onClick={closeMenu}>
                        {t('nav.contact')}
                    </NavLink>

                    {isAuthenticated ? (
                        <div className="flex flex-col md:flex-row gap-4 md:gap-4 items-start md:items-center">
                            {isAdmin && (
                                <NavLink to="/admin" className={linkClass} onClick={closeMenu}>
                                    {t('nav.dashboard')}
                                </NavLink>
                            )}
                            {isFarmer && (
                                <>
                                    <NavLink to="/farmer" className={linkClass} onClick={closeMenu}>
                                        <span className="flex items-center gap-1"><FiGrid /> {t('nav.farmerDashboard')}</span>
                                    </NavLink>
                                    <NavLink to="/farmer/help" className={linkClass} onClick={closeMenu}>
                                        <span className="flex items-center gap-1"><FiMessageCircle /> {t('nav.farmerHelp')}</span>
                                    </NavLink>
                                    <NavLink to="/farmer/trainings" className={linkClass} onClick={closeMenu}>
                                        <span className="flex items-center gap-1"><FiCalendar /> {t('nav.trainings')}</span>
                                    </NavLink>
                                </>
                            )}
                            <NavLink to="/cart" className="relative text-gray-700 dark:text-gray-200 hover:text-primary-600" onClick={closeMenu}>
                                <FiShoppingCart size={20} />
                                {cartCount > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                                        {cartCount}
                                    </span>
                                )}
                            </NavLink>
                            <NavLink to="/orders" className={linkClass} onClick={closeMenu}>
                                {t('nav.orders')}
                            </NavLink>
                            <NavLink to="/profile" className={linkClass} onClick={closeMenu}>
                                <span className="flex items-center gap-1"><FiUser /> {user?.name}</span>
                            </NavLink>
                            <button onClick={handleLogout} className="flex items-center gap-1 text-red-600 hover:text-red-700 transition-colors">
                                <FiLogOut /> {t('nav.logout')}
                            </button>
                        </div>
                    ) : (
                        <div className="flex flex-col md:flex-row gap-3 items-start md:items-center">
                            <NavLink to="/login" className={linkClass} onClick={closeMenu}>
                                {t('nav.login')}
                            </NavLink>
                            <NavLink to="/register" className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-colors" onClick={closeMenu}>
                                {t('nav.register')}
                            </NavLink>
                        </div>
                    )}

                    <div className="flex items-center gap-2">
                        <LanguageToggle />
                        <ThemeToggle />
                    </div>
                </div>

                <button className="md:hidden p-2 text-gray-700 dark:text-gray-200" onClick={toggleMenu}>
                    {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
