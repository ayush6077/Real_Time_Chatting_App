import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // We are assuming 127.0.0.1:5000 is our backend port.
  const api = axios.create({
    baseURL: 'http://127.0.0.1:5000/api',
  });

  useEffect(() => {
    const checkUser = () => {
      const storedUser = localStorage.getItem('chatUser');
      const storedToken = localStorage.getItem('chatToken');
      
      if (storedUser && storedToken) {
        setUser(JSON.parse(storedUser));
        api.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
      }
      setLoading(false);
    };
    checkUser();
  }, []);

  const login = async (username, password) => {
    try {
      const res = await api.post('/auth/login', { username, password });
      localStorage.setItem('chatToken', res.data.token);
      localStorage.setItem('chatUser', JSON.stringify(res.data.user));
      setUser(res.data.user);
      api.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
      return { success: true };
    } catch (err) {
      console.error('Login error:', err);
      const errorMsg = err.response?.data?.message || err.message || 'Login failed due to network or server error.';
      return { success: false, message: errorMsg };
    }
  };

  const register = async (username, password, profilePicFile) => {
    try {
      const formData = new FormData();
      formData.append('username', username);
      formData.append('password', password);
      if (profilePicFile) {
        formData.append('profilePic', profilePicFile);
      }

      const res = await api.post('/auth/register', formData);
      localStorage.setItem('chatToken', res.data.token);
      localStorage.setItem('chatUser', JSON.stringify(res.data.user));
      setUser(res.data.user);
      api.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
      return { success: true };
    } catch (err) {
      console.error('Registration error:', err);
      // Better fallback message if network error
      const errorMsg = err.response?.data?.message || err.message || 'Registration failed due to network or server error.';
      return { success: false, message: errorMsg };
    }
  };

  const logout = () => {
    localStorage.removeItem('chatToken');
    localStorage.removeItem('chatUser');
    setUser(null);
    delete api.defaults.headers.common['Authorization'];
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, api }}>
      {children}
    </AuthContext.Provider>
  );
};
