import api from './api';

export const storyService = {
    // Get all stories
    getAll: async (params = {}) => {
        const response = await api.get('/stories', { params });
        return response.data;
    },

    // Get featured stories
    getFeatured: async (limit = 4) => {
        const response = await api.get('/stories/featured', { params: { limit } });
        return response.data;
    },

    // Get single story
    getById: async (id) => {
        const response = await api.get(`/stories/${id}`);
        return response.data;
    },

    // Create story
    create: async (storyData) => {
        const response = await api.post('/stories', storyData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    // Update story
    update: async (id, storyData) => {
        const response = await api.put(`/stories/${id}`, storyData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    // Delete story
    delete: async (id) => {
        const response = await api.delete(`/stories/${id}`);
        return response.data;
    }
};

export default storyService;
