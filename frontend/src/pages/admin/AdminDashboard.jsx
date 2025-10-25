import React, { useState, useEffect } from 'react';
import { useUser } from '../../contexts/UserContext';
import { fetchAPI } from '../../services/api';
import StudentList from '../../components/admin/StudentList';
import BookList from '../../components/admin/BookList';
import './AdminDashboard.css'; // Import the new CSS file

export default function AdminDashboard() {
  const { user, logout } = useUser();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalBooks: 0,
    activeBorrowings: 0,
    totalReservations: 0
  });
  const [loading, setLoading] = useState(true);
  const [activeMenu, setActiveMenu] = useState('dashboard');

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      // We'll implement these API calls later
      // For now, just set some dummy data
      setStats({
        totalUsers: 150,
        totalBooks: 500,
        activeBorrowings: 45,
        totalReservations: 12
      });
    } catch (error) {
      console.error('Erreur chargement stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'students', label: 'Gestion Étudiants', highlighted: true, color: 'students' },
    { id: 'users', label: 'Gestion Utilisateurs' },
    { id: 'books', label: 'Gestion Livres', highlighted: true, color: 'books' },
    { id: 'loans', label: 'Emprunts' },
    { id: 'reservations', label: 'Réservations' },
    { id: 'reports', label: 'Rapports' },
  ];

  return (
    <div className="app">
      <Sidebar
        menuItems={menuItems}
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
        user={user}
        logout={logout}
      />
      <MainContent
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
        stats={stats}
        loading={loading}
        StudentList={StudentList}
        BookList={BookList}
      />
    </div>
  );
}

// Composant Sidebar
function Sidebar({ menuItems, activeMenu, setActiveMenu, user, logout }) {
  return (
    <div className="sidebar">
      <div className="user-info">
        <h2>Bonjour {user?.firstName}</h2>
        <p>Rôle Administrateur</p>
      </div>

      <ul className="menu">
        {menuItems.map(item => (
          <li
            key={item.id}
            className={`menu-item ${activeMenu === item.id ? 'active' : ''} ${item.color || ''}`}
            onClick={() => setActiveMenu(item.id)}
          >
            <input
              type="checkbox"
              checked={activeMenu === item.id}
              readOnly
            />
            <label className={item.highlighted ? 'highlighted' : ''}>
              {item.label}
            </label>
          </li>
        ))}
        <li className="menu-item logout">
          <input type="checkbox" id="logout" />
          <label htmlFor="logout" onClick={logout}>Déconnexion</label>
        </li>
      </ul>
    </div>
  );
}

// Composant MainContent
function MainContent({ activeMenu, setActiveMenu, stats, loading, StudentList, BookList }) {
  const getContentTitle = () => {
    switch(activeMenu) {
      case 'students': return 'Gestion Étudiants';
      case 'books': return 'Gestion Livres';
      case 'dashboard': return 'Tableau de Bord';
      default: return 'Gestion';
    }
  };

  return (
    <div className="main-content">
      <div className="header">
        <h1>Tableau de Bord Administratif</h1>
        <div className="date">24 Octobre 2025</div>
      </div>

      <div className="stats">
        <div className="stat-card">
          <h3>Étudiants inscrits</h3>
          <div className="value">{stats.totalUsers}</div>
        </div>
        <div className="stat-card">
          <h3>Livres disponibles</h3>
          <div className="value">{stats.totalBooks}</div>
        </div>
        <div className="stat-card">
          <h3>Emprunts en cours</h3>
          <div className="value">{stats.activeBorrowings}</div>
        </div>
        <div className="stat-card">
          <h3>Réservations actives</h3>
          <div className="value">{stats.totalReservations}</div>
        </div>
      </div>

      <div className="content-area">
        <h2>{getContentTitle()}</h2>
        <p>Interface de {getContentTitle().toLowerCase()} avec fonctionnalités d'ajout, modification et suppression.</p>
        {/* Contenu spécifique selon le menu sélectionné */}
        {activeMenu === 'students' && <StudentList />}
        {activeMenu === 'books' && <BookList />}
      </div>
    </div>
  );
}
