import React, { createContext, useContext, useState } from 'react';

const NavigationContext = createContext();

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
};

export const NavigationProvider = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [breadcrumbs, setBreadcrumbs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(prev => !prev);
  };

  const updateBreadcrumbs = (newBreadcrumbs) => {
    setBreadcrumbs(newBreadcrumbs);
  };

  const addBreadcrumb = (label, path) => {
    setBreadcrumbs(prev => [...prev, { label, path }]);
  };

  const clearBreadcrumbs = () => {
    setBreadcrumbs([]);
  };

  const performSearch = async (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    try {
      // Simulation de recherche
      const mockResults = [
        { type: 'student', title: 'Jean Dupont', subtitle: 'Étudiant - Informatique', id: '1' },
        { type: 'course', title: 'Algorithmique', subtitle: 'Cours - L3', id: '2' },
        { type: 'document', title: 'Rapport de stage', subtitle: 'Document - 2024', id: '3' }
      ];
      
      setSearchResults(mockResults);
    } catch (error) {
      console.error('Erreur de recherche:', error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
  };

  const value = {
    sidebarOpen,
    toggleSidebar,
    breadcrumbs,
    updateBreadcrumbs,
    addBreadcrumb,
    clearBreadcrumbs,
    searchQuery,
    setSearchQuery,
    searchResults,
    isSearching,
    performSearch,
    clearSearch
  };

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
};