import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPlus, FiEdit2, FiTrash2, FiArrowLeft, FiSearch } from 'react-icons/fi';
import { toast } from 'react-toastify';
import teamService from '../../services/teamService';
import Loader from '../../components/common/Loader';
import './AdminPages.css';

const ManageTeam = () => {
    const [team, setTeam] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingMember, setEditingMember] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        role: '',
        bio: '',
        linkedin_url: '',
        twitter_url: '',
        display_order: 0,
        is_active: true,
        image: null
    });

    useEffect(() => {
        fetchTeam();
    }, []);

    const fetchTeam = async () => {
        try {
            const response = await teamService.getAll();
            setTeam(response.data || []);
        } catch (error) {
            toast.error('Failed to load team members');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;
        if (type === 'file') {
            setFormData({ ...formData, image: files[0] });
        } else if (type === 'checkbox') {
            setFormData({ ...formData, [name]: checked });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const data = new FormData();
            Object.keys(formData).forEach(key => {
                if (formData[key] !== null) {
                    data.append(key, formData[key]);
                }
            });

            if (editingMember) {
                await teamService.update(editingMember.id, data);
                toast.success('Team member updated successfully');
            } else {
                await teamService.create(data);
                toast.success('Team member added successfully');
            }

            fetchTeam();
            closeModal();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Operation failed');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this team member?')) {
            try {
                await teamService.delete(id);
                toast.success('Team member deleted successfully');
                fetchTeam();
            } catch (error) {
                toast.error('Failed to delete team member');
            }
        }
    };

    const openModal = (member = null) => {
        if (member) {
            setEditingMember(member);
            setFormData({
                name: member.name,
                role: member.role,
                bio: member.bio || '',
                linkedin_url: member.linkedin_url || '',
                twitter_url: member.twitter_url || '',
                display_order: member.display_order || 0,
                is_active: member.is_active,
                image: null
            });
        } else {
            setEditingMember(null);
            setFormData({
                name: '',
                role: '',
                bio: '',
                linkedin_url: '',
                twitter_url: '',
                display_order: 0,
                is_active: true,
                image: null
            });
        }
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingMember(null);
    };

    const filteredTeam = team.filter(m => 
        m.name.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) return <Loader text="Loading team members..." />;

    return (
        <div className="admin-page">
            <div className="admin-container">
                <div className="admin-header">
                    <Link to="/admin" className="back-link">
                        <FiArrowLeft /> Back to Dashboard
                    </Link>
                    <h1>Manage Team</h1>
                </div>

                <div className="admin-toolbar">
                    <div className="search-box">
                        <FiSearch />
                        <input
                            type="text"
                            placeholder="Search team members..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <button className="btn btn-primary" onClick={() => openModal()}>
                        <FiPlus /> Add Member
                    </button>
                </div>

                <div className="admin-table-wrapper">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Role</th>
                                <th>Order</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTeam.map(member => (
                                <tr key={member.id}>
                                    <td>
                                        <img 
                                            src={member.image 
                                                ? `${process.env.REACT_APP_UPLOAD_URL}/${member.image}`
                                                : '/images/placeholder-avatar.jpg'
                                            } 
                                            alt={member.name}
                                            className="table-image"
                                        />
                                    </td>
                                    <td>{member.name}</td>
                                    <td>{member.role}</td>
                                    <td>{member.display_order}</td>
                                    <td>{member.is_active ? '✓ Active' : 'Inactive'}</td>
                                    <td>
                                        <div className="action-buttons">
                                            <button 
                                                className="btn-icon edit"
                                                onClick={() => openModal(member)}
                                            >
                                                <FiEdit2 />
                                            </button>
                                            <button 
                                                className="btn-icon delete"
                                                onClick={() => handleDelete(member.id)}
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
                            <h2>{editingMember ? 'Edit Team Member' : 'Add Team Member'}</h2>
                            <form onSubmit={handleSubmit}>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Name *</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Role *</label>
                                        <input
                                            type="text"
                                            name="role"
                                            value={formData.role}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Bio</label>
                                    <textarea
                                        name="bio"
                                        value={formData.bio}
                                        onChange={handleChange}
                                        rows="3"
                                    ></textarea>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>LinkedIn URL</label>
                                        <input
                                            type="url"
                                            name="linkedin_url"
                                            value={formData.linkedin_url}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Twitter URL</label>
                                        <input
                                            type="url"
                                            name="twitter_url"
                                            value={formData.twitter_url}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Display Order</label>
                                        <input
                                            type="number"
                                            name="display_order"
                                            value={formData.display_order}
                                            onChange={handleChange}
                                        />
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
                                </div>
                                <div className="form-group">
                                    <label>Image</label>
                                    <input
                                        type="file"
                                        name="image"
                                        onChange={handleChange}
                                        accept="image/*"
                                    />
                                </div>
                                <div className="modal-actions">
                                    <button type="button" className="btn btn-secondary" onClick={closeModal}>
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-primary">
                                        {editingMember ? 'Update' : 'Create'}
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

export default ManageTeam;
