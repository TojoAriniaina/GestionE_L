import React, { useState } from 'react';
import { useUser } from '../../contexts/UserContext';
import './TeacherDashboard.css'; // Import the new CSS file

export default function TeacherDashboard() {
  const { user, logout } = useUser();
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'profile', label: 'Mon Profil', highlighted: true, color: 'profile' },
    { id: 'students', label: 'Mes Étudiants', highlighted: true, color: 'students' },
    { id: 'grades', label: 'Gestion Notes', highlighted: true, color: 'grades' },
    { id: 'schedule', label: 'Emploi du Temps' },
    { id: 'library', label: 'Bibliothèque' },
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
      <MainContent activeMenu={activeMenu} />
    </div>
  );
}

// Composant Sidebar
function Sidebar({ menuItems, activeMenu, setActiveMenu, user, logout }) {
  return (
    <div className="sidebar">
      <div className="user-info">
        <h2>Bonjour {user?.firstName}</h2>
        <p>Rôle Professeur</p>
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
function MainContent({ activeMenu }) {
  const getContentTitle = () => {
    switch(activeMenu) {
      case 'profile': return 'Mon Profil';
      case 'students': return 'Mes Étudiants';
      case 'grades': return 'Gestion Notes';
      case 'schedule': return 'Emploi du Temps';
      case 'library': return 'Bibliothèque';
      case 'dashboard': return 'Tableau de Bord';
      default: return 'Dashboard';
    }
  };

  return (
    <div className="main-content">
      <div className="header">
        <h1>Espace Professeur</h1>
        <div className="date">24 Octobre 2025</div>
      </div>

      <div className="stats">
        <div className="stat-card">
          <h3>Étudiants</h3>
          <div className="value">0</div>
        </div>
        <div className="stat-card">
          <h3>Livres empruntés</h3>
          <div className="value">0</div>
        </div>
        <div className="stat-card">
          <h3>Notes à saisir</h3>
          <div className="value">0</div>
        </div>
      </div>

      <div className="content-area">
        <h2>{getContentTitle()}</h2>
        <p>Interface de {getContentTitle().toLowerCase()} avec fonctionnalités de gestion et de consultation.</p>
        {/* Contenu spécifique selon le menu sélectionné */}
      </div>
    </div>
  );
}
