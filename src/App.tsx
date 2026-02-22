import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Routes, Route } from "react-router-dom";
import Header from "@/components/layout/Header";
import ProtectedRoute from "@/components/layout/ProtectedRoute";

// Pages
import Landing from "./pages/Landing";
import UserLogin from "./pages/auth/user/Login";
import UserRegister from "./pages/auth/user/Register";
import AdminLogin from "./pages/auth/admin/Login";
import AdminRegister from "./pages/auth/admin/Register";
import Profile from "./pages/user/Profile";
import Settings from "./pages/user/Settings";
import CustomerDashboard from "./pages/user/Dashboard";
import BookGas from "./pages/user/BookGas";
import CustomerHistory from "./pages/user/History";
import Subscriptions from "./pages/user/Subscriptions";
import Notifications from "./pages/user/Notifications";
import Cart from "./pages/user/Cart";
import OrderDetails from "./pages/user/OrderDetails";
import AdminDashboard from "./pages/admin/Dashboard";
import AdminOrders from "./pages/admin/Orders";
import AdminInventory from "./pages/admin/Inventory";
import AdminAnalytics from "./pages/admin/Analytics";
import AdminOrderManagement from "./pages/admin/OrderManagement";
import AdminUsers from "./pages/admin/Users";
import AdminDelivery from "./pages/admin/Delivery";
import AdminComplaints from "./pages/admin/Complaints";
import AdminPromotions from "./pages/admin/Promotions";
import DeliveryDashboard from "./pages/delivery/Dashboard";
import NotFound from "./pages/NotFound";
import Unauthorized from "./pages/Unauthorized";

const App = () => {
  return (
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <div className="min-h-screen bg-background">
        <Header />
        <Routes>
          <Route path="/" element={<Landing />} />
          
          {/* User Auth Routes */}
          <Route path="/login" element={<UserLogin />} />
          <Route path="/auth/user/login" element={<UserLogin />} />
          <Route path="/register" element={<UserRegister />} />
          <Route path="/auth/user/register" element={<UserRegister />} />
          
          {/* Admin Auth Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/auth/admin/login" element={<AdminLogin />} />
          <Route path="/auth/admin/register" element={<AdminRegister />} />
          
          {/* Customer Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute allowedRoles={['customer']}>
              <CustomerDashboard />
            </ProtectedRoute>
          } />
          <Route path="/book" element={
            <ProtectedRoute allowedRoles={['customer']}>
              <BookGas />
            </ProtectedRoute>
          } />
          <Route path="/history" element={
            <ProtectedRoute allowedRoles={['customer']}>
              <CustomerHistory />
            </ProtectedRoute>
          } />
          <Route path="/subscriptions" element={
            <ProtectedRoute allowedRoles={['customer']}>
              <Subscriptions />
            </ProtectedRoute>
          } />
          <Route path="/notifications" element={
            <ProtectedRoute allowedRoles={['customer']}>
              <Notifications />
            </ProtectedRoute>
          } />
          <Route path="/cart" element={
            <ProtectedRoute allowedRoles={['customer']}>
              <Cart />
            </ProtectedRoute>
          } />
          <Route path="/order/:orderId" element={
            <ProtectedRoute allowedRoles={['customer']}>
              <OrderDetails />
            </ProtectedRoute>
          } />
          
          {/* Admin Routes */}
          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="/admin/orders" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminOrderManagement />
            </ProtectedRoute>
          } />
          <Route path="/admin/inventory" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminInventory />
            </ProtectedRoute>
          } />
          <Route path="/admin/analytics" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminAnalytics />
            </ProtectedRoute>
          } />
          <Route path="/admin/users" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminUsers />
            </ProtectedRoute>
          } />
          <Route path="/admin/delivery" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDelivery />
            </ProtectedRoute>
          } />
          <Route path="/admin/complaints" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminComplaints />
            </ProtectedRoute>
          } />
          <Route path="/admin/promotions" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminPromotions />
            </ProtectedRoute>
          } />
          
          {/* Delivery Routes */}
          <Route path="/delivery" element={
            <ProtectedRoute allowedRoles={['delivery']}>
              <DeliveryDashboard />
            </ProtectedRoute>
          } />
          
          {/* Profile and Settings Routes */}
          <Route path="/profile" element={
            <ProtectedRoute allowedRoles={['customer']}>
              <Profile />
            </ProtectedRoute>
          } />
          <Route path="/settings" element={
            <ProtectedRoute allowedRoles={['customer']}>
              <Settings />
            </ProtectedRoute>
          } />
          
          {/* Error Routes */}
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </TooltipProvider>
  );
};

export default App;
