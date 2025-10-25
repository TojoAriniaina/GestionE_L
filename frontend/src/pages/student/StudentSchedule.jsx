import React, { useState, useEffect } from 'react';
import { useUser } from '../../contexts/UserContext';
import { fetchAPI } from '../../services/api';

export default function StudentSchedule() {
  const { user } = useUser();
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedClass, setSelectedClass] = useState('L3 Info'); // Default class

  const days = [
    { key: 'monday', label: 'Lundi' },
    { key: 'tuesday', label: 'Mardi' },
    { key: 'wednesday', label: 'Mercredi' },
    { key: 'thursday', label: 'Jeudi' },
    { key: 'friday', label: 'Vendredi' },
    { key: 'saturday', label: 'Samedi' }
  ];

  useEffect(() => {
    loadSchedule();
  }, [selectedClass]);

  const loadSchedule = async () => {
    try {
      setLoading(true);
      const data = await fetchAPI(`/schedules/class/${encodeURIComponent(selectedClass)}`);
      setSchedules(data);
    } catch (err) {
      setError('Erreur lors du chargement de l\'emploi du temps');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getScheduleForDay = (day) => {
    return schedules
      .filter(schedule => schedule.day === day)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  };

  const formatTime = (time) => {
    return time.substring(0, 5); // HH:MM format
  };

  if (loading) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <div>Chargement de l'emploi du temps...</div>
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
      <h1>Emploi du Temps</h1>

      {/* Class Selector */}
      <div style={{ marginBottom: '30px' }}>
        <label style={{ marginRight: '10px', fontWeight: 'bold' }}>
          Classe:
        </label>
        <select
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          style={{
            padding: '8px 12px',
            borderRadius: '4px',
            border: '1px solid #dee2e6',
            fontSize: '1em'
          }}
        >
          <option value="L1 Info">L1 Informatique</option>
          <option value="L2 Info">L2 Informatique</option>
          <option value="L3 Info">L3 Informatique</option>
          <option value="M1 Info">M1 Informatique</option>
          <option value="M2 Info">M2 Informatique</option>
        </select>
      </div>

      {/* Weekly Schedule */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px'
      }}>
        {days.map(({ key, label }) => {
          const daySchedules = getScheduleForDay(key);

          return (
            <div key={key} style={{
              border: '1px solid #dee2e6',
              borderRadius: '8px',
              overflow: 'hidden'
            }}>
              <div style={{
                backgroundColor: '#f8f9fa',
                padding: '15px',
                borderBottom: '1px solid #dee2e6',
                fontWeight: 'bold',
                textAlign: 'center'
              }}>
                {label}
              </div>

              <div style={{ minHeight: '200px' }}>
                {daySchedules.length === 0 ? (
                  <div style={{
                    padding: '40px 20px',
                    textAlign: 'center',
                    color: '#6c757d'
                  }}>
                    Aucun cours
                  </div>
                ) : (
                  daySchedules.map((schedule) => (
                    <div key={schedule._id} style={{
                      padding: '15px',
                      borderBottom: '1px solid #f8f9fa',
                      backgroundColor: 'white'
                    }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '8px'
                      }}>
                        <h4 style={{ margin: 0, fontSize: '1.1em' }}>
                          {schedule.subject}
                        </h4>
                        <span style={{
                          backgroundColor: '#007bff',
                          color: 'white',
                          padding: '2px 8px',
                          borderRadius: '12px',
                          fontSize: '0.8em',
                          fontWeight: 'bold'
                        }}>
                          {formatTime(schedule.startTime)} - {formatTime(schedule.endTime)}
                        </span>
                      </div>

                      <div style={{
                        fontSize: '0.9em',
                        color: '#6c757d',
                        marginBottom: '5px'
                      }}>
                        Salle: {schedule.room}
                      </div>

                      <div style={{
                        fontSize: '0.9em',
                        color: '#495057'
                      }}>
                        {schedule.teacher?.firstName} {schedule.teacher?.lastName}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div style={{
        marginTop: '30px',
        padding: '20px',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        border: '1px solid #dee2e6'
      }}>
        <h3 style={{ marginTop: 0 }}>Légende</h3>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <span style={{
              backgroundColor: '#007bff',
              color: 'white',
              padding: '2px 8px',
              borderRadius: '12px',
              fontSize: '0.8em'
            }}>
              HH:MM
            </span>
            <span>Heure du cours</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <span style={{ color: '#6c757d' }}>Salle: XXX</span>
            <span>Numéro de salle</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <span style={{ color: '#495057' }}>Nom Enseignant</span>
            <span>Professeur responsable</span>
          </div>
        </div>
      </div>
    </div>
  );
}
