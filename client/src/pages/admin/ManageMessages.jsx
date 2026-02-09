import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiCheck, FiTrash2 } from 'react-icons/fi';
import { toast } from 'react-toastify';
import contactService from '../../services/contactService';
import Loader from '../../components/common/Loader';
import './AdminPages.css';

const ManageMessages = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedMessage, setSelectedMessage] = useState(null);

    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        try {
            const response = await contactService.getAll();
            setMessages(response.data || []);
        } catch (error) {
            toast.error('Failed to load messages');
        } finally {
            setLoading(false);
        }
    };

    const handleMarkRead = async (id) => {
        try {
            await contactService.markAsRead(id);
            toast.success('Message marked as read');
            fetchMessages();
        } catch (error) {
            toast.error('Failed to update message');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this message?')) {
            try {
                await contactService.delete(id);
                toast.success('Message deleted successfully');
                setSelectedMessage(null);
                fetchMessages();
            } catch (error) {
                toast.error('Failed to delete message');
            }
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) return <Loader text="Loading messages..." />;

    return (
        <div className="admin-page">
            <div className="admin-container">
                <div className="admin-header">
                    <Link to="/admin" className="back-link">
                        <FiArrowLeft /> Back to Dashboard
                    </Link>
                    <h1>Contact Messages</h1>
                </div>

                <div className="messages-layout">
                    {/* Messages List */}
                    <div className="messages-list">
                        {messages.length === 0 ? (
                            <div className="no-messages">No messages yet</div>
                        ) : (
                            messages.map(message => (
                                <div 
                                    key={message.id} 
                                    className={`message-item ${!message.is_read ? 'unread' : ''} ${selectedMessage?.id === message.id ? 'selected' : ''}`}
                                    onClick={() => setSelectedMessage(message)}
                                >
                                    <div className="message-header">
                                        <strong>{message.name}</strong>
                                        <span className="message-date">{formatDate(message.created_at)}</span>
                                    </div>
                                    <div className="message-subject">{message.subject}</div>
                                    <div className="message-preview">{message.message.substring(0, 50)}...</div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Message Detail */}
                    <div className="message-detail">
                        {selectedMessage ? (
                            <>
                                <div className="message-detail-header">
                                    <h2>{selectedMessage.subject}</h2>
                                    <div className="message-actions">
                                        {!selectedMessage.is_read && (
                                            <button 
                                                className="btn btn-secondary btn-sm"
                                                onClick={() => handleMarkRead(selectedMessage.id)}
                                            >
                                                <FiCheck /> Mark as Read
                                            </button>
                                        )}
                                        <button 
                                            className="btn btn-secondary btn-sm"
                                            onClick={() => handleDelete(selectedMessage.id)}
                                        >
                                            <FiTrash2 /> Delete
                                        </button>
                                    </div>
                                </div>
                                <div className="message-info">
                                    <p><strong>From:</strong> {selectedMessage.name}</p>
                                    <p><strong>Email:</strong> {selectedMessage.email}</p>
                                    {selectedMessage.phone && (
                                        <p><strong>Phone:</strong> {selectedMessage.phone}</p>
                                    )}
                                    <p><strong>Date:</strong> {formatDate(selectedMessage.created_at)}</p>
                                </div>
                                <div className="message-body">
                                    <p>{selectedMessage.message}</p>
                                </div>
                            </>
                        ) : (
                            <div className="no-selection">
                                <p>Select a message to view details</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManageMessages;
