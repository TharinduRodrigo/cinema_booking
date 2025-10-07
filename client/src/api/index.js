import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to add the auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      // Log the token being sent (for debugging)
      console.log('Sending request with token:', token.substring(0, 20) + '...');
    } else {
      console.warn('No token found in localStorage');
    }
    return config;
  },
  (error) => {
    console.error('Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Add a response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // For 401 errors, just remove the token but let the components handle redirect
      if (error.response.status === 401) {
        localStorage.removeItem('token');
      }
      return Promise.reject(error.response);
    }
    return Promise.reject(error);
  }
);

// Auth API calls
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getCurrentUser: () => api.get('/auth/me'),
};

// Movies API calls
export const moviesAPI = {
  getAllMovies: () => api.get('/movies'),
  getMovie: (id) => api.get(`/movies/${id}`),
  // Add more movie-related API calls as needed
};

// Bookings API calls
export const bookingsAPI = {
  createBooking: (bookingData) => api.post('/bookings', bookingData),
  getUserBookings: () => api.get('/bookings/my-bookings'),
  cancelBooking: (bookingId) => api.delete(`/bookings/${bookingId}`),
  updateBooking: (bookingId, updateData) => api.put(`/bookings/${bookingId}`, updateData),
};

export default api;