import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
    FiPackage, FiGrid, FiUsers, FiBook, FiMail, 
    FiBarChart2, FiUserPlus, FiTrendingUp 
} from 'react-icons/fi';
import './Dashboard.css';

const Dashboard = () => {
    const [stats, setStats] = useState({
        products: 0,
        categories: 0,
        users: 0,
        messages: 0
    });

    useEffect(() => {
        // You can fetch actual stats from backend here
        setStats({
            products: 14,
            categories: 5,
            users: 3,
            messages: 0
        });
    }, []);

    const menuItems = [
        { 
            title: 'Manage Products', 
            icon: <FiPackage />, 
            path: '/admin/products',
            count: stats.products,
            color: '#6b8e23'
        },
        { 
            title: 'Manage Categories', 
            icon: <FiGrid />, 
            path: '/admin/categories',
            count: stats.categories,
            color: '#4caf50'
        },
        { 
            title: 'Manage Team', 
            icon: <FiUsers />, 
            path: '/admin/team',
            count: null,
            color: '#2196f3'
        },
        { 
            title: 'Farmer Stories', 
            icon: <FiBook />, 
            path: '/admin/stories',
            count: null,
            color: '#ff9800'
        },
        { 
            title: 'Contact Messages', 
            icon: <FiMail />, 
            path: '/admin/messages',
            count: stats.messages,
            color: '#e91e63'
        },
        { 
            title: 'Impact Stats', 
            icon: <FiBarChart2 />, 
            path: '/admin/stats',
            count: null,
            color: '#9c27b0'
        },
        { 
            title: 'Manage Users', 
            icon: <FiUserPlus />, 
            path: '/admin/users',
            count: stats.users,
            color: '#00bcd4'
        }
    ];

    return (
        <div className="admin-dashboard">
            <div className="dashboard-container">
                <div className="dashboard-header">
                    <h1>Admin Dashboard</h1>
                    <p>Welcome! Manage your Krishi-link platform from here.</p>
                </div>

                {/* Quick Stats */}
                <div className="quick-stats">
                    <div className="stat-card">
                        <FiPackage className="stat-icon" />
                        <div className="stat-info">
                            <h3>{stats.products}</h3>
                            <p>Total Products</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <FiGrid className="stat-icon" />
                        <div className="stat-info">
                            <h3>{stats.categories}</h3>
                            <p>Categories</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <FiUsers className="stat-icon" />
                        <div className="stat-info">
                            <h3>{stats.users}</h3>
                            <p>Registered Users</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <FiMail className="stat-icon" />
                        <div className="stat-info">
                            <h3>{stats.messages}</h3>
                            <p>New Messages</p>
                        </div>
                    </div>
                </div>

                {/* Admin Menu */}
                <div className="admin-menu">
                    <h2>Quick Actions</h2>
                    <div className="menu-grid">
                        {menuItems.map((item, index) => (
                            <Link 
                                key={index} 
                                to={item.path} 
                                className="menu-card"
                                style={{ '--card-color': item.color }}
                            >
                                <div className="menu-icon">{item.icon}</div>
                                <div className="menu-info">
                                    <h3>{item.title}</h3>
                                    {item.count !== null && (
                                        <span className="menu-count">{item.count} items</span>
                                    )}
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
