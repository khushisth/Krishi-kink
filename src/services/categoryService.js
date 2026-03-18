import api from './api';

export const categoryService = {
    // Get all categories
    getAll: async () => {
        const response = await api.get('/categories');
        return response.data;
    },

    // Get single category
    getById: async (id) => {
        const response = await api.get(`/categories/${id}`);
        return response.data;
    },

    // Create category
    create: async (categoryData) => {
        const response = await api.post('/categories', categoryData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    // Update category
    update: async (id, categoryData) => {
        const response = await api.put(`/categories/${id}`, categoryData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data;
    },

    // Delete category
    delete: async (id) => {
        const response = await api.delete(`/categories/${id}`);
        return response.data;
    }
};

export default categoryService;
