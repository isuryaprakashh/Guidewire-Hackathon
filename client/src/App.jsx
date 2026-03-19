import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Premium from './pages/Premium';
import Claims from './pages/Claims';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        
        {/* Worker Only Routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute requiredRole="worker">
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/premium" element={
          <ProtectedRoute requiredRole="worker">
            <Premium />
          </ProtectedRoute>
        } />
        <Route path="/claims" element={
          <ProtectedRoute requiredRole="worker">
            <Claims />
          </ProtectedRoute>
        } />
        
        {/* Admin Only Routes */}
        <Route path="/admin" element={
          <ProtectedRoute requiredRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        } />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
