import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiCheck, FiTrash2 } from 'react-icons/fi';
import { toast } from 'react-toastify';
import contactService from '../../services/contactService';
import Loader from '../../components/common/Loader';
import useTranslation from '../../hooks/useTranslation';

const ManageMessages = () => {
    const { t } = useTranslation();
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
            toast.error(t('admin.failed'));
        } finally {
            setLoading(false);
        }
    };

    const handleMarkRead = async (id) => {
        try {
            await contactService.markAsRead(id);
            toast.success(t('admin.markedAsRead'));
            fetchMessages();
        } catch (error) {
            toast.error(t('admin.operationFailed'));
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm(t('admin.confirmDelete'))) {
            try {
                await contactService.delete(id);
                toast.success(t('admin.deleteSuccess'));
                setSelectedMessage(null);
                fetchMessages();
            } catch (error) {
                toast.error(t('admin.deleteFailed'));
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

    if (loading) return <Loader text={t('admin.loading')} />;

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="mb-6">
                <Link to="/admin" className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 mb-4">
                    <FiArrowLeft /> {t('admin.backToDashboard')}
                </Link>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('admin.manageMessages')}</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
                    {messages.length === 0 ? (
                        <div className="p-6 text-center text-gray-500 dark:text-gray-400">{t('admin.noMessages')}</div>
                    ) : (
                        <div className="divide-y divide-gray-200 dark:divide-gray-700">
                            {messages.map(message => (
                                <div 
                                    key={message.id} 
                                    className={`p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${
                                        !message.is_read ? 'bg-primary-50 dark:bg-primary-900/20' : ''
                                    } ${selectedMessage?.id === message.id ? 'bg-gray-100 dark:bg-gray-700' : ''}`}
                                    onClick={() => setSelectedMessage(message)}
                                >
                                    <div className="flex items-center justify-between mb-1">
                                        <strong className="text-sm text-gray-900 dark:text-white">{message.name}</strong>
                                        <span className="text-xs text-gray-500 dark:text-gray-400">{formatDate(message.created_at)}</span>
                                    </div>
                                    <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{message.subject}</div>
                                    <div className="text-xs text-gray-500 dark:text-gray-400 truncate">{message.message.substring(0, 50)}...</div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
                    {selectedMessage ? (
                        <>
                            <div className="flex items-start justify-between mb-6">
                                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{selectedMessage.subject}</h2>
                                <div className="flex items-center gap-2">
                                    {!selectedMessage.is_read && (
                                        <button 
                                            className="px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 inline-flex items-center gap-1"
                                            onClick={() => handleMarkRead(selectedMessage.id)}
                                        >
                                            <FiCheck /> {t('admin.markAsRead')}
                                        </button>
                                    )}
                                    <button 
                                        className="px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 inline-flex items-center gap-1"
                                        onClick={() => handleDelete(selectedMessage.id)}
                                    >
                                        <FiTrash2 /> {t('admin.delete')}
                                    </button>
                                </div>
                            </div>
                            <div className="space-y-2 mb-6 text-sm text-gray-600 dark:text-gray-400">
                                <p><strong>{t('admin.from')}:</strong> {selectedMessage.name}</p>
                                <p><strong>{t('admin.email')}:</strong> {selectedMessage.email}</p>
                                {selectedMessage.phone && (
                                    <p><strong>{t('admin.phone')}:</strong> {selectedMessage.phone}</p>
                                )}
                                <p><strong>{t('admin.date')}:</strong> {formatDate(selectedMessage.created_at)}</p>
                            </div>
                            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{selectedMessage.message}</p>
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center justify-center h-64 text-gray-500 dark:text-gray-400">
                            <p>{t('admin.selectMessage')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ManageMessages;
