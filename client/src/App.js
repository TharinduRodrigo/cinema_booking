import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Home from './pages/Home';
import Booking from './pages/booking/Booking';
import MyBookings from './pages/bookings/MyBookings';
import AboutUs from './pages/about/AboutUs';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/auth/ProtectedRoute';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Layout>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Home />} />
            <Route path="/booking/:movieId" element={<Booking />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/about" element={<AboutUs />} />
          </Routes>
        </Layout>
      </AuthProvider>
    </Router>
  );
}

export default App;
