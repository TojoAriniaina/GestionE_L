import React from 'react';
import { UserProvider } from './contexts/UserContext';
import { NavigationProvider } from './contexts/NavigationContext';
import AppRouter from './components/common/Router';

// ============= API SERVICE =============
const API_BASE_URL = 'http://localhost:5000/api';

export const fetchAPI = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return response.json();
};

// ============= MAIN APP =============
export default function App() {
  return (
    <UserProvider>
      <NavigationProvider>
        <AppRouter />
      </NavigationProvider>
    </UserProvider>
  );
}
