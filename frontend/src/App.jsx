import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { SettingsProvider } from './context/SettingsContext';
import { ToastProvider } from './context/ToastContext';
import { ConfirmProvider } from './context/ConfirmContext';

// Customer Components
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductDetailPage from './pages/ProductDetailPage';
import OrderFormPage from './pages/OrderFormPage';
import OrderPreviewWhatsAppPage from './pages/OrderPreviewWhatsAppPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import PlantingGuidePage from './pages/PlantingGuidePage';
import FarmProfilePage from './pages/FarmProfilePage';
import PaymentConfirmPage from './pages/PaymentConfirmPage';

// Admin Components
import AdminLayout from './components/admin/AdminLayout';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminProductListPage from './pages/admin/AdminProductListPage';
import AdminProductEditPage from './pages/admin/AdminProductEditPage';
import AdminStockPricePage from './pages/admin/AdminStockPricePage';
import AdminPlantingGuidePage from './pages/admin/AdminPlantingGuidePage';
import AdminBusinessInfoPage from './pages/admin/AdminBusinessInfoPage';
import AdminProfilePage from './pages/admin/AdminProfilePage';
import AdminOrdersPage from './pages/admin/AdminOrdersPage';
import AdminReportsPage from './pages/admin/AdminReportsPage';

// Customer Layout Wrapper
function CustomerLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

// Protected Route for Admin
function ProtectedAdminRoute() {
  const { token, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F9F7F2]">
        <div className="w-10 h-10 border-4 border-[#1B4D3E] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  return <AdminLayout />;
}

export default function App() {
  return (
    <AuthProvider>
      <SettingsProvider>
        <CartProvider>
          <ToastProvider>
            <ConfirmProvider>
              <BrowserRouter>
                <Routes>
                  {/* Public Customer Pages */}
                  <Route element={<CustomerLayout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/katalog" element={<CatalogPage />} />
                    <Route path="/produk/:slug" element={<ProductDetailPage />} />
                    <Route path="/checkout" element={<OrderFormPage />} />
                    <Route path="/order-preview" element={<OrderPreviewWhatsAppPage />} />
                    <Route path="/order-success" element={<OrderSuccessPage />} />
                    <Route path="/panduan" element={<PlantingGuidePage />} />
                    <Route path="/profil" element={<FarmProfilePage />} />
                    <Route path="/profil-kebun" element={<FarmProfilePage />} />
                    <Route path="/konfirmasi-pembayaran" element={<PaymentConfirmPage />} />
                  </Route>

                  {/* Admin Login */}
                  <Route path="/admin/login" element={<AdminLoginPage />} />

                  {/* Protected Admin Routes */}
                  <Route path="/admin" element={<ProtectedAdminRoute />}>
                    <Route index element={<Navigate to="/admin/dashboard" replace />} />
                    <Route path="dashboard" element={<AdminDashboardPage />} />
                    <Route path="produk" element={<AdminProductListPage />} />
                    <Route path="produk/tambah" element={<AdminProductEditPage />} />
                    <Route path="produk/edit/:id" element={<AdminProductEditPage />} />
                    <Route path="stok-harga" element={<AdminStockPricePage />} />
                    <Route path="panduan-tanam" element={<AdminPlantingGuidePage />} />
                    <Route path="info-usaha" element={<AdminBusinessInfoPage />} />
                    <Route path="profil-usaha" element={<Navigate to="/admin/info-usaha" replace />} />
                    <Route path="profil" element={<AdminProfilePage />} />
                    <Route path="pesanan" element={<AdminOrdersPage />} />
                    <Route path="laporan" element={<AdminReportsPage />} />
                  </Route>

                  {/* Fallback */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </BrowserRouter>
            </ConfirmProvider>
          </ToastProvider>
        </CartProvider>
      </SettingsProvider>
    </AuthProvider>
  );
}
