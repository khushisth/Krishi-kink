import api from './api';

export const newsletterService = {
    // Subscribe
    subscribe: async (email) => {
        const response = await api.post('/newsletter/subscribe', { email });
        return response.data;
    },

    // Unsubscribe
    unsubscribe: async (email) => {
        const response = await api.post('/newsletter/unsubscribe', { email });
        return response.data;
    },

    // Get all subscribers (Admin)
    getAll: async (params = {}) => {
        const response = await api.get('/newsletter', { params });
        return response.data;
    },

    // Delete subscriber (Admin)
    delete: async (id) => {
        const response = await api.delete(`/newsletter/${id}`);
        return response.data;
    }
};

export default newsletterService;
