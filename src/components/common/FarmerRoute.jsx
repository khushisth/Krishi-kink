import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Loader from './Loader';

const FarmerRoute = ({ children }) => {
    const { isAuthenticated, isFarmer, isAdmin, loading } = useAuth();

    if (loading) {
        return <Loader text="Checking authorization..." />;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Allow both farmers and admins
    if (!isFarmer && !isAdmin) {
        return <Navigate to="/" replace />;
    }

    return children;
};

export default FarmerRoute;
