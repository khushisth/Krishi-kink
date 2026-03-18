import api from './api';

export const contactService = {
    // Submit contact form
    submit: async (contactData) => {
        const response = await api.post('/contact', contactData);
        return response.data;
    },

    // Get all messages (Admin)
    getAll: async (params = {}) => {
        const response = await api.get('/contact', { params });
        return response.data;
    },

    // Get single message (Admin)
    getById: async (id) => {
        const response = await api.get(`/contact/${id}`);
        return response.data;
    },

    // Update message (Admin)
    update: async (id, messageData) => {
        const response = await api.put(`/contact/${id}`, messageData);
        return response.data;
    },

    // Delete message (Admin)
    delete: async (id) => {
        const response = await api.delete(`/contact/${id}`);
        return response.data;
    }
};

export default contactService;
