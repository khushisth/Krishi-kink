import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import cartService from '../services/cartService';

const CartContext = createContext();

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState({ items: [], itemCount: 0, subtotal: '0.00', total: '0.00' });
    const [cartCount, setCartCount] = useState(0);
    const [loading, setLoading] = useState(false);
    const { isAuthenticated, isCustomer } = useAuth();

    // Fetch cart data
    const fetchCart = useCallback(async () => {
        if (!isAuthenticated) {
            setCart({ items: [], itemCount: 0, subtotal: '0.00', total: '0.00' });
            setCartCount(0);
            return;
        }

        try {
            setLoading(true);
            const response = await cartService.getCart();
            if (response.success) {
                setCart(response.data);
                setCartCount(response.data.items.reduce((sum, item) => sum + item.quantity, 0));
            }
        } catch (error) {
            console.error('Error fetching cart:', error);
        } finally {
            setLoading(false);
        }
    }, [isAuthenticated]);

    // Fetch cart count only
    const fetchCartCount = useCallback(async () => {
        if (!isAuthenticated) {
            setCartCount(0);
            return;
        }

        try {
            const response = await cartService.getCartCount();
            if (response.success) {
                setCartCount(response.count);
            }
        } catch (error) {
            console.error('Error fetching cart count:', error);
        }
    }, [isAuthenticated]);

    // Add to cart
    const addToCart = async (productId, quantity = 1) => {
        if (!isAuthenticated) {
            throw new Error('Please login to add items to cart');
        }

        try {
            const response = await cartService.addToCart(productId, quantity);
            if (response.success) {
                setCartCount(response.cartCount);
                return response;
            }
        } catch (error) {
            throw error;
        }
    };

    // Update cart item
    const updateCartItem = async (cartItemId, quantity) => {
        try {
            const response = await cartService.updateCartItem(cartItemId, quantity);
            if (response.success) {
                await fetchCart();
            }
            return response;
        } catch (error) {
            throw error;
        }
    };

    // Remove from cart
    const removeFromCart = async (cartItemId) => {
        try {
            const response = await cartService.removeFromCart(cartItemId);
            if (response.success) {
                await fetchCart();
            }
            return response;
        } catch (error) {
            throw error;
        }
    };

    // Clear cart
    const clearCart = async () => {
        try {
            const response = await cartService.clearCart();
            if (response.success) {
                setCart({ items: [], itemCount: 0, subtotal: '0.00', total: '0.00' });
                setCartCount(0);
            }
            return response;
        } catch (error) {
            throw error;
        }
    };

    // Fetch cart on auth change
    useEffect(() => {
        if (isAuthenticated) {
            fetchCartCount();
        } else {
            setCart({ items: [], itemCount: 0, subtotal: '0.00', total: '0.00' });
            setCartCount(0);
        }
    }, [isAuthenticated, fetchCartCount]);

    const value = {
        cart,
        cartCount,
        loading,
        fetchCart,
        fetchCartCount,
        addToCart,
        updateCartItem,
        removeFromCart,
        clearCart
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};

export default CartContext;
