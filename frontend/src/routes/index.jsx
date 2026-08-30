import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectIsAuthenticated, selectIsAdmin, selectIsSeller } from '../features/authSlice'
import LoadingSpinner from '../components/common/LoadingSpinner'

// Layout
import MainLayout from '../components/layout/MainLayout'
import AdminLayout from '../components/layout/AdminLayout'
import SellerLayout from '../components/layout/SellerLayout'

// Lazy load all pages
const HomePage = lazy(() => import('../pages/customer/HomePage'))
const ProductListingPage = lazy(() => import('../pages/customer/ProductListingPage'))
const ProductDetailPage = lazy(() => import('../pages/customer/ProductDetailPage'))
const CartPage = lazy(() => import('../pages/customer/CartPage'))
const WishlistPage = lazy(() => import('../pages/customer/WishlistPage'))
const CheckoutPage = lazy(() => import('../pages/customer/CheckoutPage'))
const OrderConfirmationPage = lazy(() => import('../pages/customer/OrderConfirmationPage'))
const OrderHistoryPage = lazy(() => import('../pages/customer/OrderHistoryPage'))
const OrderDetailPage = lazy(() => import('../pages/customer/OrderDetailPage'))
const ProfilePage = lazy(() => import('../pages/customer/ProfilePage'))
const CategoriesPage = lazy(() => import('../pages/customer/CategoriesPage'))

// Auth pages
const LoginPage = lazy(() => import('../pages/auth/LoginPage'))
const RegisterPage = lazy(() => import('../pages/auth/RegisterPage'))
const ForgotPasswordPage = lazy(() => import('../pages/auth/ForgotPasswordPage'))
const ResetPasswordPage = lazy(() => import('../pages/auth/ResetPasswordPage'))

// Admin pages
const DashboardPage = lazy(() => import('../pages/admin/DashboardPage'))
const ProductManagementPage = lazy(() => import('../pages/admin/ProductManagementPage'))
const CategoryManagementPage = lazy(() => import('../pages/admin/CategoryManagementPage'))
const OrderManagementPage = lazy(() => import('../pages/admin/OrderManagementPage'))
const UserManagementPage = lazy(() => import('../pages/admin/UserManagementPage'))
const AnalyticsPage = lazy(() => import('../pages/admin/AnalyticsPage'))

// Seller pages
const SellerDashboardPage = lazy(() => import('../pages/seller/SellerDashboardPage'))
const SellerProductManagementPage = lazy(() => import('../pages/seller/SellerProductManagementPage'))
const SellerOrderManagementPage = lazy(() => import('../pages/seller/SellerOrderManagementPage'))

// Page loader
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-white dark:bg-dark-900">
    <LoadingSpinner size="lg" />
  </div>
)

// ============ Route Guards ============

function ProtectedRoute({ children }) {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return children
}

function AdminRoute({ children }) {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const isAdmin = useSelector(selectIsAdmin)
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (!isAdmin) {
    return <Navigate to="/" replace />
  }

  return children
}

function SellerRoute({ children }) {
  const isAuthenticated = useSelector(selectIsAuthenticated)
  const isSeller = useSelector(selectIsSeller)
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  if (!isSeller) {
    return <Navigate to="/" replace />
  }

  return children
}

function PublicOnlyRoute({ children }) {
  const isAuthenticated = useSelector(selectIsAuthenticated)

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return children
}

// ============ App Routes ============

function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* ——— Public Routes with MainLayout ——— */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductListingPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/cart" element={<CartPage />} />

          {/* Protected Customer Routes */}
          <Route path="/wishlist" element={
            <ProtectedRoute><WishlistPage /></ProtectedRoute>
          } />
          <Route path="/checkout" element={
            <ProtectedRoute><CheckoutPage /></ProtectedRoute>
          } />
          <Route path="/order-confirmation/:orderId" element={
            <ProtectedRoute><OrderConfirmationPage /></ProtectedRoute>
          } />
          <Route path="/orders" element={
            <ProtectedRoute><OrderHistoryPage /></ProtectedRoute>
          } />
          <Route path="/orders/:orderId" element={
            <ProtectedRoute><OrderDetailPage /></ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute><ProfilePage /></ProtectedRoute>
          } />
        </Route>

        {/* ——— Auth Routes (Public Only) ——— */}
        <Route path="/login" element={
          <PublicOnlyRoute><LoginPage /></PublicOnlyRoute>
        } />
        <Route path="/register" element={
          <PublicOnlyRoute><RegisterPage /></PublicOnlyRoute>
        } />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password/:token" element={<ResetPasswordPage />} />

        {/* ——— Admin Routes ——— */}
        <Route path="/admin" element={
          <AdminRoute><AdminLayout /></AdminRoute>
        }>
          <Route index element={<DashboardPage />} />
          <Route path="products" element={<ProductManagementPage />} />
          <Route path="categories" element={<CategoryManagementPage />} />
          <Route path="orders" element={<OrderManagementPage />} />
          <Route path="users" element={<UserManagementPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
        </Route>

        {/* ——— Seller Routes ——— */}
        <Route path="/seller" element={
          <SellerRoute><SellerLayout /></SellerRoute>
        }>
          <Route index element={<SellerDashboardPage />} />
          <Route path="products" element={<SellerProductManagementPage />} />
          <Route path="orders" element={<SellerOrderManagementPage />} />
        </Route>

        {/* ——— 404 ——— */}
        <Route path="*" element={
          <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-dark-900">
            <div className="text-center px-4">
              <h1 className="text-8xl font-black gradient-text mb-4">404</h1>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Page Not Found</h2>
              <p className="text-slate-500 dark:text-slate-400 mb-8">
                The page you're looking for doesn't exist or has been moved.
              </p>
              <a href="/" className="btn-primary">Go Back Home</a>
            </div>
          </div>
        } />
      </Routes>
    </Suspense>
  )
}

export default AppRoutes
