import React, { useState, useEffect } from 'react';
import statsService from '../../services/statsService';
import './ImpactStats.css';

const ImpactStats = () => {
    const [stats, setStats] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const response = await statsService.getPublic();
            setStats(response.data || []);
        } catch (error) {
            console.error('Error fetching stats:', error);
            // Fallback stats
            setStats([
                { id: 1, label: 'Farmers Supported', value: '500+', icon: '👨‍🌾' },
                { id: 2, label: 'Products Sold', value: '10000+', icon: '📦' },
                { id: 3, label: 'Happy Customers', value: '5000+', icon: '😊' },
                { id: 4, label: 'Communities Reached', value: '100+', icon: '🏘️' }
            ]);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <section className="impact-stats">
                <div className="impact-container">
                    <div className="loading-text">Loading stats...</div>
                </div>
            </section>
        );
    }

    return (
        <section className="impact-stats">
            <div className="impact-container">
                <div className="impact-header">
                    <h2>Our Impact</h2>
                    <p>Making a difference in communities across India</p>
                </div>
                <div className="stats-grid">
                    {stats.map((stat) => (
                        <div key={stat.id} className="stat-card">
                            <span className="stat-icon">{stat.icon}</span>
                            <h3 className="stat-value">{stat.value}</h3>
                            <p className="stat-label">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ImpactStats;
