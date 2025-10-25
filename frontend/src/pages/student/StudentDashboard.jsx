import React, { useState } from 'react';
import { useUser } from '../../contexts/UserContext';
import { useNavigation } from '../../contexts/NavigationContext';
import StudentProfile from './StudentProfile';
import './StudentDashboard.css'; // Import the new CSS file

export default function StudentDashboard() {
  const { user, logout } = useUser();
  const { updateBreadcrumbs } = useNavigation();
  const [activeMenu, setActiveMenu] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'profile', label: 'Mon Profil', highlighted: true, color: 'profile' },
    { id: 'grades', label: 'Mes Notes', highlighted: true, color: 'grades' },
    { id: 'schedule', label: 'Emploi du Temps' },
    { id: 'library', label: 'Bibliothèque', highlighted: true, color: 'library' },
  ];

  return (
    <div className="app">
      <Sidebar
        menuItems={menuItems}
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
        user={user}
        logout={logout}
        updateBreadcrumbs={updateBreadcrumbs}
      />
      <MainContent activeMenu={activeMenu} />
    </div>
  );
}

// Composant Sidebar
function Sidebar({ menuItems, activeMenu, setActiveMenu, user, logout, updateBreadcrumbs }) {
  return (
    <div className="sidebar">
      <div className="user-info">
        <h2>Bonjour {user?.firstName}</h2>
        <p>Rôle Étudiant</p>
      </div>

      <ul className="menu">
        {menuItems.map(item => (
          <li
            key={item.id}
            className={`menu-item ${activeMenu === item.id ? 'active' : ''} ${item.color || ''}`}
            onClick={() => {
              setActiveMenu(item.id);
              if (item.id === 'grades') {
                window.location.href = '/grades';
              } else if (item.id === 'schedule') {
                window.location.href = '/schedule';
              } else {
                updateBreadcrumbs([{ label: 'Accueil', path: '/' }, { label: item.label, path: `/${item.id}` }]);
              }
            }}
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
      case 'grades': return 'Mes Notes';
      case 'schedule': return 'Emploi du Temps';
      case 'library': return 'Bibliothèque';
      case 'dashboard': return 'Tableau de Bord';
      default: return 'Dashboard';
    }
  };

  const renderContent = () => {
    switch(activeMenu) {
      case 'profile':
        return <StudentProfileContent />;
      case 'grades':
        return <StudentGradesContent />;
      case 'schedule':
        return <StudentScheduleContent />;
      case 'library':
        return <StudentLibraryContent />;
      case 'dashboard':
      default:
        return <DashboardContent />;
    }
  };

  return (
    <div className="main-content">
      <div className="header">
        <h1>Tableau de Bord Étudiant</h1>
        <div className="date">24 Octobre 2025</div>
      </div>

      {activeMenu === 'dashboard' && (
        <div className="stats">
          <div className="stat-card">
            <h3>Livres empruntés</h3>
            <div className="value">0</div>
          </div>
          <div className="stat-card">
            <h3>Réservations</h3>
            <div className="value">0</div>
          </div>
          <div className="stat-card">
            <h3>Moyenne générale</h3>
            <div className="value">--</div>
          </div>
        </div>
      )}

      <div className="content-area">
        <h2>{getContentTitle()}</h2>
        {renderContent()}
      </div>
    </div>
  );
}

// Composants de contenu spécifiques
function StudentProfileContent() {
  return <StudentProfile />;
}

function StudentGradesContent() {
  return (
    <div>
      <p>Interface de consultation des notes avec fonctionnalités d'accès et de consultation.</p>
    </div>
  );
}

function StudentScheduleContent() {
  return (
    <div>
      <p>Interface de consultation de l'emploi du temps avec fonctionnalités d'accès et de consultation.</p>
    </div>
  );
}

function StudentLibraryContent() {
  return (
    <div>
      <p>Interface de gestion de la bibliothèque avec fonctionnalités d'accès et de consultation.</p>
    </div>
  );
}

function DashboardContent() {
  return (
    <div>
      <p>Bienvenue sur votre tableau de bord étudiant. Utilisez le menu de gauche pour naviguer entre les différentes sections.</p>
    </div>
  );
}
