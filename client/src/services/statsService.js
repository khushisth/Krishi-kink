import api from './api';

export const statsService = {
    // Get all stats
    getAll: async () => {
        const response = await api.get('/stats');
        return response.data;
    },

    // Create stat
    create: async (statData) => {
        const response = await api.post('/stats', statData);
        return response.data;
    },

    // Update stat
    update: async (id, statData) => {
        const response = await api.put(`/stats/${id}`, statData);
        return response.data;
    },

    // Delete stat
    delete: async (id) => {
        const response = await api.delete(`/stats/${id}`);
        return response.data;
    }
};

export default statsService;
