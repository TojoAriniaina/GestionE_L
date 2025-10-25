import React, { useState, useEffect } from 'react';
import { useUser } from '../../contexts/UserContext';
import { fetchAPI } from '../../services/api';

export default function StudentGrades() {
  const { user } = useUser();
  const [grades, setGrades] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadGrades();
  }, [user]);

  const loadGrades = async () => {
    try {
      setLoading(true);
      const [gradesData, statsData] = await Promise.all([
        fetchAPI(`/grades/student/${user._id}`),
        fetchAPI(`/grades/stats/${user._id}`)
      ]);

      setGrades(gradesData);
      setStats(statsData);
    } catch (err) {
      setError('Erreur lors du chargement des notes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getGradeColor = (grade) => {
    if (grade >= 16) return '#28a745';
    if (grade >= 14) return '#17a2b8';
    if (grade >= 12) return '#ffc107';
    if (grade >= 10) return '#fd7e14';
    return '#dc3545';
  };

  const getGradeTypeLabel = (type) => {
    const labels = {
      exam: 'Examen',
      assignment: 'Devoir',
      project: 'Projet',
      participation: 'Participation'
    };
    return labels[type] || type;
  };

  if (loading) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <div>Chargement des notes...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '20px', textAlign: 'center', color: 'red' }}>
        {error}
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Mes Notes</h1>

      {/* Statistics */}
      {stats && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginBottom: '30px'
        }}>
          <div style={{
            padding: '20px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            textAlign: 'center',
            border: '1px solid #dee2e6'
          }}>
            <h3>Moyenne Générale</h3>
            <p style={{
              fontSize: '2.5em',
              fontWeight: 'bold',
              color: getGradeColor(stats.average),
              margin: '10px 0'
            }}>
              {stats.average}/20
            </p>
          </div>

          <div style={{
            padding: '20px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            textAlign: 'center',
            border: '1px solid #dee2e6'
          }}>
            <h3>Nombre de Notes</h3>
            <p style={{ fontSize: '2.5em', fontWeight: 'bold', margin: '10px 0' }}>
              {stats.totalGrades}
            </p>
          </div>

          <div style={{
            padding: '20px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            textAlign: 'center',
            border: '1px solid #dee2e6'
          }}>
            <h3>Matières</h3>
            <p style={{ fontSize: '2.5em', fontWeight: 'bold', margin: '10px 0' }}>
              {stats.subjects.length}
            </p>
          </div>
        </div>
      )}

      {/* Grades List */}
      <div style={{ marginTop: '30px' }}>
        <h2>Détail des Notes</h2>

        {grades.length === 0 ? (
          <div style={{
            padding: '40px',
            textAlign: 'center',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            border: '1px solid #dee2e6'
          }}>
            <p style={{ fontSize: '1.2em', color: '#6c757d' }}>
              Aucune note disponible pour le moment
            </p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gap: '15px'
          }}>
            {grades.map((grade) => (
              <div key={grade._id} style={{
                padding: '20px',
                backgroundColor: 'white',
                borderRadius: '8px',
                border: '1px solid #dee2e6',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '10px'
                }}>
                  <h3 style={{ margin: 0 }}>{grade.subject}</h3>
                  <span style={{
                    padding: '5px 10px',
                    backgroundColor: getGradeColor(grade.grade),
                    color: 'white',
                    borderRadius: '4px',
                    fontWeight: 'bold',
                    fontSize: '1.2em'
                  }}>
                    {grade.grade}/20
                  </span>
                </div>

                <div style={{
                  display: 'flex',
                  gap: '20px',
                  marginBottom: '10px',
                  fontSize: '0.9em',
                  color: '#6c757d'
                }}>
                  <span>Type: {getGradeTypeLabel(grade.type)}</span>
                  <span>Coefficient: {grade.coefficient}</span>
                  <span>Date: {new Date(grade.date).toLocaleDateString('fr-FR')}</span>
                </div>

                <div style={{ fontSize: '0.9em', color: '#6c757d' }}>
                  Enseignant: {grade.teacher?.firstName} {grade.teacher?.lastName}
                </div>

                {grade.comments && (
                  <div style={{
                    marginTop: '10px',
                    padding: '10px',
                    backgroundColor: '#f8f9fa',
                    borderRadius: '4px',
                    fontStyle: 'italic'
                  }}>
                    "{grade.comments}"
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
