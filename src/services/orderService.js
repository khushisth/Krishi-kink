import api from './api';

const orderService = {
    // Create order from cart
    createOrder: async (orderData) => {
        const response = await api.post('/orders', orderData);
        return response.data;
    },

    // Get user's orders
    getOrders: async (params = {}) => {
        const response = await api.get('/orders', { params });
        return response.data;
    },

    // Get single order details
    getOrderById: async (orderId) => {
        const response = await api.get(`/orders/${orderId}`);
        return response.data;
    },

    // Cancel order
    cancelOrder: async (orderId) => {
        const response = await api.put(`/orders/${orderId}/cancel`);
        return response.data;
    },

    // Get farmer's orders
    getFarmerOrders: async (params = {}) => {
        const response = await api.get('/orders/farmer/orders', { params });
        return response.data;
    },

    // Update order status (farmer/admin)
    updateOrderStatus: async (orderId, status) => {
        const response = await api.put(`/orders/${orderId}/status`, { status });
        return response.data;
    },

    // Get all orders (admin)
    getAllOrders: async (params = {}) => {
        const response = await api.get('/orders/admin/all', { params });
        return response.data;
    }
};

export default orderService;
