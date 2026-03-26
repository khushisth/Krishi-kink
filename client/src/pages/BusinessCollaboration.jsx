import React, { useEffect, useMemo, useState } from 'react';
import { FiBriefcase, FiMapPin, FiMail, FiPlusCircle, FiUsers } from 'react-icons/fi';
import { toast } from 'react-toastify';
import collaborationService from '../services/collaborationService';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/common/Loader';

const types = [
    'Collective Project',
    'Fertilizer Distribution',
    'Sustainable Initiative',
    'Community Support'
];

const BusinessCollaboration = () => {
    const { isAuthenticated, user } = useAuth();
    const [loading, setLoading] = useState(true);
    const [posts, setPosts] = useState([]);
    const [activeType, setActiveType] = useState('All');
    const [formData, setFormData] = useState({
        type: 'Collective Project',
        title: '',
        description: '',
        location: '',
        contact: '',
        postedBy: ''
    });

    const fetchPosts = async () => {
        setLoading(true);
        try {
            const response = await collaborationService.getAllPosts();
            setPosts(response.data || []);
        } catch (error) {
            toast.error('Unable to load collaboration opportunities.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const filteredPosts = useMemo(() => {
        if (activeType === 'All') return posts;
        return posts.filter((post) => post.type === activeType);
    }, [activeType, posts]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isAuthenticated) {
            toast.info('Please log in to post collaboration opportunities.');
            return;
        }

        try {
            const payload = {
                ...formData,
                postedBy: formData.postedBy || user?.name || 'Business Contributor'
            };

            await collaborationService.createPost(payload);
            toast.success('Collaboration post published successfully.');

            setFormData({
                type: 'Collective Project',
                title: '',
                description: '',
                location: '',
                contact: '',
                postedBy: ''
            });

            fetchPosts();
        } catch (error) {
            toast.error('Could not publish the collaboration post.');
        }
    };

    if (loading) {
        return <Loader text="Loading collaboration section..." />;
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
            <div className="max-w-6xl mx-auto space-y-6">
                <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-6 shadow-sm">
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <FiBriefcase className="text-primary-600" /> Business Collaboration Section
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                        Businesspersons can share collective projects, fertilizer distribution programs, sustainable initiatives, and community support activities.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                    <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-5 shadow-sm h-fit">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                            <FiPlusCircle className="text-primary-600" /> Post Opportunity
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-3">
                            <div>
                                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Type</label>
                                <select
                                    name="type"
                                    value={formData.type}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                >
                                    {types.map((type) => (
                                        <option key={type} value={type}>{type}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Title</label>
                                <input
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Description</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows="4"
                                    required
                                    className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Location</label>
                                <input
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Contact</label>
                                <input
                                    name="contact"
                                    value={formData.contact}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Organization / Businessperson (optional)</label>
                                <input
                                    name="postedBy"
                                    value={formData.postedBy}
                                    onChange={handleChange}
                                    placeholder={user?.name || 'Enter business/organization name'}
                                    className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-2.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-medium"
                            >
                                Publish Post
                            </button>
                        </form>
                    </div>

                    <div className="lg:col-span-3 space-y-4">
                        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-4 shadow-sm">
                            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Filter opportunities</p>
                            <div className="flex flex-wrap gap-2">
                                {['All', ...types].map((type) => (
                                    <button
                                        key={type}
                                        onClick={() => setActiveType(type)}
                                        className={`px-3 py-1.5 text-sm rounded-full ${
                                            activeType === type
                                                ? 'bg-primary-600 text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600'
                                        }`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {filteredPosts.map((post) => (
                            <article key={post.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-5 shadow-sm">
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <p className="text-xs uppercase font-semibold text-primary-600">{post.type}</p>
                                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-1">{post.title}</h3>
                                    </div>
                                    <span className="text-xs text-gray-500 dark:text-gray-400">{new Date(post.createdAt).toLocaleDateString()}</span>
                                </div>

                                <p className="text-sm text-gray-600 dark:text-gray-400 mt-3">{post.description}</p>

                                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-gray-700 dark:text-gray-300">
                                    <p className="flex items-center gap-2"><FiMapPin className="text-primary-600" /> {post.location}</p>
                                    <p className="flex items-center gap-2"><FiMail className="text-primary-600" /> {post.contact}</p>
                                    <p className="flex items-center gap-2"><FiUsers className="text-primary-600" /> {post.postedBy}</p>
                                </div>
                            </article>
                        ))}

                        {filteredPosts.length === 0 && (
                            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 p-8 text-center text-gray-600 dark:text-gray-400 shadow-sm">
                                No collaboration opportunities found for this category.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BusinessCollaboration;