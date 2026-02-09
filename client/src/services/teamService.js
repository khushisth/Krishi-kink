import api from './api';

export const teamService = {
    // Get all team members
    getAll: async () => {
        const response = await api.get('/team');
        return response.data;
    },

    // Get public team members (for landing page)
    getPublic: async () => {
        const response = await api.get('/team');
        return response.data;
    },

    // Get single team member
    getById: async (id) => {
        const response = await api.get(`/team/${id}`);
        return response.data;
    },

    // Create team member
    create: async (memberData) => {
        const response = await api.post('/team', memberData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    // Update team member
    update: async (id, memberData) => {
        const response = await api.put(`/team/${id}`, memberData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    // Delete team member
    delete: async (id) => {
        const response = await api.delete(`/team/${id}`);
        return response.data;
    }
};

export default teamService;
