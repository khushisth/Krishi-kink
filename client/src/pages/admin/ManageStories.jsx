import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPlus, FiEdit2, FiTrash2, FiArrowLeft, FiSearch } from 'react-icons/fi';
import { toast } from 'react-toastify';
import storyService from '../../services/storyService';
import Loader from '../../components/common/Loader';
import './AdminPages.css';

const ManageStories = () => {
    const [stories, setStories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [editingStory, setEditingStory] = useState(null);
    const [formData, setFormData] = useState({
        farmer_name: '',
        title: '',
        story: '',
        location: '',
        is_featured: false,
        is_active: true,
        image: null
    });

    useEffect(() => {
        fetchStories();
    }, []);

    const fetchStories = async () => {
        try {
            const response = await storyService.getAll();
            setStories(response.data || []);
        } catch (error) {
            toast.error('Failed to load stories');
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

            if (editingStory) {
                await storyService.update(editingStory.id, data);
                toast.success('Story updated successfully');
            } else {
                await storyService.create(data);
                toast.success('Story added successfully');
            }

            fetchStories();
            closeModal();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Operation failed');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this story?')) {
            try {
                await storyService.delete(id);
                toast.success('Story deleted successfully');
                fetchStories();
            } catch (error) {
                toast.error('Failed to delete story');
            }
        }
    };

    const openModal = (story = null) => {
        if (story) {
            setEditingStory(story);
            setFormData({
                farmer_name: story.farmer_name,
                title: story.title,
                story: story.story,
                location: story.location || '',
                is_featured: story.is_featured,
                is_active: story.is_active,
                image: null
            });
        } else {
            setEditingStory(null);
            setFormData({
                farmer_name: '',
                title: '',
                story: '',
                location: '',
                is_featured: false,
                is_active: true,
                image: null
            });
        }
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setEditingStory(null);
    };

    const filteredStories = stories.filter(s => 
        s.farmer_name.toLowerCase().includes(search.toLowerCase()) ||
        s.title.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) return <Loader text="Loading stories..." />;

    return (
        <div className="admin-page">
            <div className="admin-container">
                <div className="admin-header">
                    <Link to="/admin" className="back-link">
                        <FiArrowLeft /> Back to Dashboard
                    </Link>
                    <h1>Manage Farmer Stories</h1>
                </div>

                <div className="admin-toolbar">
                    <div className="search-box">
                        <FiSearch />
                        <input
                            type="text"
                            placeholder="Search stories..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <button className="btn btn-primary" onClick={() => openModal()}>
                        <FiPlus /> Add Story
                    </button>
                </div>

                <div className="admin-table-wrapper">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Farmer</th>
                                <th>Title</th>
                                <th>Location</th>
                                <th>Featured</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredStories.map(story => (
                                <tr key={story.id}>
                                    <td>
                                        <img 
                                            src={story.image 
                                                ? `${process.env.REACT_APP_UPLOAD_URL}/${story.image}`
                                                : '/images/placeholder-story.jpg'
                                            } 
                                            alt={story.farmer_name}
                                            className="table-image"
                                        />
                                    </td>
                                    <td>{story.farmer_name}</td>
                                    <td>{story.title}</td>
                                    <td>{story.location || '-'}</td>
                                    <td>{story.is_featured ? '⭐' : '-'}</td>
                                    <td>{story.is_active ? '✓ Active' : 'Inactive'}</td>
                                    <td>
                                        <div className="action-buttons">
                                            <button 
                                                className="btn-icon edit"
                                                onClick={() => openModal(story)}
                                            >
                                                <FiEdit2 />
                                            </button>
                                            <button 
                                                className="btn-icon delete"
                                                onClick={() => handleDelete(story.id)}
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
                            <h2>{editingStory ? 'Edit Story' : 'Add Story'}</h2>
                            <form onSubmit={handleSubmit}>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Farmer Name *</label>
                                        <input
                                            type="text"
                                            name="farmer_name"
                                            value={formData.farmer_name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Location</label>
                                        <input
                                            type="text"
                                            name="location"
                                            value={formData.location}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Title *</label>
                                    <input
                                        type="text"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Story *</label>
                                    <textarea
                                        name="story"
                                        value={formData.story}
                                        onChange={handleChange}
                                        rows="5"
                                        required
                                    ></textarea>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="checkbox-label">
                                            <input
                                                type="checkbox"
                                                name="is_featured"
                                                checked={formData.is_featured}
                                                onChange={handleChange}
                                            />
                                            Featured Story
                                        </label>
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
                                        {editingStory ? 'Update' : 'Create'}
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

export default ManageStories;
