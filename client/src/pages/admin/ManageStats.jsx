import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPlus, FiEdit2, FiTrash2, FiArrowLeft } from 'react-icons/fi';
import { toast } from 'react-toastify';
import statsService from '../../services/statsService';
import Loader from '../../components/common/Loader';
import './AdminPages.css';

const ManageStats = () => {
    const [stats, setStats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingStat, setEditingStat] = useState(null);
    const [formData, setFormData] = useState({
        label: '',
        value: '',
        icon: '📊',
        display_order: 0,
        is_active: true
    });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const response = await statsService.getAll();
            setStats(response.data || []);
        } catch (error) {
            toast.error('Failed to load stats');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (type === 'checkbox') {
            setFormData({ ...formData, [name]: checked });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingStat) {
                await statsService.update(editingStat.id, formData);
                toast.success('Stat updated successfully');
            } else {
                await statsService.create(formData);
                toast.success('Stat created successfully');
            }

            fetchStats();
            closeModal();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Operation failed');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this stat?')) {
            try {
                await statsService.delete(id);
                toast.success('Stat deleted successfully');
                fetchStats();
            } catch (error) {
                toast.error('Failed to delete stat');
            }
        }
    };

    const openModal = (stat = null) => {
        if (stat) {
            setEditingStat(stat);
            setFormData({
                label: stat.label,
                value: stat.value,
                icon: stat.icon || '📊',
                display_order: stat.display_order || 0,
                is_active: stat.is_active
            });
        } else {
            setEditingStat(null);
            setFormData({
                label: '',
                value: '',
                icon: '📊',
                display_order: 0,
                is_active: true
            });
        }
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingStat(null);
    };

    if (loading) return <Loader text="Loading stats..." />;

    return (
        <div className="admin-page">
            <div className="admin-container">
                <div className="admin-header">
                    <Link to="/admin" className="back-link">
                        <FiArrowLeft /> Back to Dashboard
                    </Link>
                    <h1>Manage Impact Stats</h1>
                </div>

                <div className="admin-toolbar">
                    <div></div>
                    <button className="btn btn-primary" onClick={() => openModal()}>
                        <FiPlus /> Add Stat
                    </button>
                </div>

                <div className="admin-table-wrapper">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Icon</th>
                                <th>Label</th>
                                <th>Value</th>
                                <th>Order</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stats.map(stat => (
                                <tr key={stat.id}>
                                    <td><span style={{ fontSize: '1.5rem' }}>{stat.icon}</span></td>
                                    <td>{stat.label}</td>
                                    <td>{stat.value}</td>
                                    <td>{stat.display_order}</td>
                                    <td>{stat.is_active ? '✓ Active' : 'Inactive'}</td>
                                    <td>
                                        <div className="action-buttons">
                                            <button 
                                                className="btn-icon edit"
                                                onClick={() => openModal(stat)}
                                            >
                                                <FiEdit2 />
                                            </button>
                                            <button 
                                                className="btn-icon delete"
                                                onClick={() => handleDelete(stat.id)}
                                            >
                                                <FiTrash2 />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Modal */}
                {showModal && (
                    <div className="modal-overlay" onClick={closeModal}>
                        <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                            <h2>{editingStat ? 'Edit Stat' : 'Add Stat'}</h2>
                            <form onSubmit={handleSubmit}>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Label *</label>
                                        <input
                                            type="text"
                                            name="label"
                                            value={formData.label}
                                            onChange={handleChange}
                                            required
                                            placeholder="e.g., Farmers Supported"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Value *</label>
                                        <input
                                            type="text"
                                            name="value"
                                            value={formData.value}
                                            onChange={handleChange}
                                            required
                                            placeholder="e.g., 500+"
                                        />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Icon (Emoji)</label>
                                        <input
                                            type="text"
                                            name="icon"
                                            value={formData.icon}
                                            onChange={handleChange}
                                            placeholder="e.g., 👨‍🌾"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Display Order</label>
                                        <input
                                            type="number"
                                            name="display_order"
                                            value={formData.display_order}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="checkbox-label">
                                        <input
                                            type="checkbox"
                                            name="is_active"
                                            checked={formData.is_active}
                                            onChange={handleChange}
                                        />
                                        Active
                                    </label>
                                </div>
                                <div className="modal-actions">
                                    <button type="button" className="btn btn-secondary" onClick={closeModal}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-primary">
                                        {editingStat ? 'Update' : 'Create'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ManageStats;
