import React, { useState, useEffect } from 'react';
import { useUser } from '../../contexts/UserContext';
import { fetchAPI } from '../../services/api';
import './StudentProfile.css';

export default function StudentProfile() {
  const { user } = useUser();
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadStudentProfile();
  }, []);

  const loadStudentProfile = async () => {
    try {
      setLoading(true);
      // Assuming we can get student data by user ID
      const data = await fetchAPI(`/students/user/${user._id}`);
      setStudentData(data);
    } catch (err) {
      setError('Erreur chargement profil étudiant');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <p>Chargement du profil...</p>;
  }

  if (error) {
    return <p style={{ color: 'red' }}>{error}</p>;
  }

  if (!studentData) {
    return <p>Aucune donnée trouvée pour ce profil.</p>;
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>Mon Profil</h1>
      </div>

      <div className="profile-content">
        <div className="profile-photo-section">
          <div className="profile-photo">
            <img
              src={studentData.photo || '/default-avatar.png'}
              alt="Photo de profil"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/150x150?text=Photo';
              }}
            />
          </div>
          <button className="change-photo-btn">Changer la photo</button>
        </div>

        <div className="profile-info-section">
          <div className="info-group">
            <h3>Informations Personnelles</h3>
            <div className="info-row">
              <label>Prénom:</label>
              <span>{user.firstName}</span>
            </div>
            <div className="info-row">
              <label>Nom:</label>
              <span>{user.lastName}</span>
            </div>
            <div className="info-row">
              <label>Email:</label>
              <span>{user.email}</span>
            </div>
            <div className="info-row">
              <label>Téléphone:</label>
              <span>{studentData.phone || 'Non spécifié'}</span>
            </div>
            <div className="info-row">
              <label>Date de naissance:</label>
              <span>{studentData.birthDate ? new Date(studentData.birthDate).toLocaleDateString('fr-FR') : 'Non spécifiée'}</span>
            </div>
          </div>

          <div className="info-group">
            <h3>Informations Académiques</h3>
            <div className="info-row">
              <label>Numéro étudiant:</label>
              <span>{studentData.studentId}</span>
            </div>
            <div className="info-row">
              <label>Classe:</label>
              <span>{studentData.class}</span>
            </div>
            <div className="info-row">
              <label>Statut:</label>
              <span className={`status-${studentData.status}`}>
                {studentData.status === 'active' ? 'Actif' :
                 studentData.status === 'inactive' ? 'Inactif' :
                 studentData.status === 'graduated' ? 'Diplômé' :
                 studentData.status === 'suspended' ? 'Suspendu' : studentData.status}
              </span>
            </div>
            <div className="info-row">
              <label>Date d'inscription:</label>
              <span>{studentData.enrollmentDate ? new Date(studentData.enrollmentDate).toLocaleDateString('fr-FR') : 'Non spécifiée'}</span>
            </div>
          </div>

          <div className="info-group">
            <h3>Adresse</h3>
            <div className="info-row">
              <label>Adresse:</label>
              <span>{studentData.address || 'Non spécifiée'}</span>
            </div>
            <div className="info-row">
              <label>Ville:</label>
              <span>{studentData.city || 'Non spécifiée'}</span>
            </div>
            <div className="info-row">
              <label>Code postal:</label>
              <span>{studentData.postalCode || 'Non spécifié'}</span>
            </div>
            <div className="info-row">
              <label>Pays:</label>
              <span>{studentData.country || 'Non spécifié'}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="profile-actions">
        <button className="edit-profile-btn">Modifier le profil</button>
        <button className="change-password-btn">Changer le mot de passe</button>
      </div>
    </div>
  );
}
