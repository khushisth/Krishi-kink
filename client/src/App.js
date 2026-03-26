import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import AdminRoute from './components/common/AdminRoute';
import ProtectedRoute from './components/common/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import WeatherInformation from './pages/WeatherInformation';
import BusinessCollaboration from './pages/BusinessCollaboration';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import FarmerDashboard from './pages/FarmerDashboard';
import FarmerHelpChat from './pages/FarmerHelpChat';
import FarmerTrainings from './pages/FarmerTrainings';
import NotFound from './pages/NotFound';

// Admin Pages
import Dashboard from './pages/admin/Dashboard';
import ManageProducts from './pages/admin/ManageProducts';
import ManageCategories from './pages/admin/ManageCategories';
import ManageTeam from './pages/admin/ManageTeam';
import ManageStories from './pages/admin/ManageStories';
import ManageMessages from './pages/admin/ManageMessages';
import ManageStats from './pages/admin/ManageStats';
import ManageUsers from './pages/admin/ManageUsers';

function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <CartProvider>
          <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
            <Navbar />
            <main className="flex-1 pt-16">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:id" element={<ProductDetail />} />
                <Route path="/about" element={<AboutUs />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/weather" element={<WeatherInformation />} />
                <Route path="/collaboration" element={<BusinessCollaboration />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
                <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
                <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
                <Route path="/farmer" element={<ProtectedRoute allowedRoles={['farmer', 'admin']}><FarmerDashboard /></ProtectedRoute>} />
                <Route path="/farmer/help" element={<ProtectedRoute allowedRoles={['farmer', 'admin']}><FarmerHelpChat /></ProtectedRoute>} />
                <Route path="/farmer/trainings" element={<ProtectedRoute allowedRoles={['farmer', 'admin']}><FarmerTrainings /></ProtectedRoute>} />
                <Route path="/admin" element={<AdminRoute><Dashboard /></AdminRoute>} />
                <Route path="/admin/products" element={<AdminRoute><ManageProducts /></AdminRoute>} />
                <Route path="/admin/categories" element={<AdminRoute><ManageCategories /></AdminRoute>} />
                <Route path="/admin/team" element={<AdminRoute><ManageTeam /></AdminRoute>} />
                <Route path="/admin/stories" element={<AdminRoute><ManageStories /></AdminRoute>} />
                <Route path="/admin/messages" element={<AdminRoute><ManageMessages /></AdminRoute>} />
                <Route path="/admin/stats" element={<AdminRoute><ManageStats /></AdminRoute>} />
                <Route path="/admin/users" element={<AdminRoute><ManageUsers /></AdminRoute>} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </CartProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}

export default App;
