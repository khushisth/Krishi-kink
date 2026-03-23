import api from './api';

const cartService = {
    // Get user's cart
    getCart: async () => {
        const response = await api.get('/cart');
        return response.data;
    },

    // Get cart count
    getCartCount: async () => {
        const response = await api.get('/cart/count');
        return response.data;
    },

    // Add item to cart
    addToCart: async (productId, quantity = 1) => {
        const response = await api.post('/cart', { product_id: productId, quantity });
        return response.data;
    },

    // Update cart item quantity
    updateCartItem: async (cartItemId, quantity) => {
        const response = await api.put(`/cart/${cartItemId}`, { quantity });
        return response.data;
    },

    // Remove item from cart
    removeFromCart: async (cartItemId) => {
        const response = await api.delete(`/cart/${cartItemId}`);
        return response.data;
    },

    // Clear cart
    clearCart: async () => {
        const response = await api.delete('/cart');
        return response.data;
    }
};

export default cartService;
