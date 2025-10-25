import { useState, useEffect } from 'react';
import { fetchAPI } from '../../services/api';
import StudentForm from './StudentForm';

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterClass, setFilterClass] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      setLoading(true);
      const data = await fetchAPI('/students');
      setStudents(data);
    } catch (err) {
      setError('Erreur chargement étudiants');
    } finally {
      setLoading(false);
    }
  };

  const handleAddStudent = () => {
    setEditingStudent(null);
    setShowForm(true);
  };

  const handleEditStudent = (student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  const handleDeleteStudent = async (studentId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cet étudiant ?')) {
      return;
    }

    try {
      await fetchAPI(`/students/${studentId}`, { method: 'DELETE' });
      setStudents(students.filter(s => s._id !== studentId));
    } catch (err) {
      setError('Erreur suppression étudiant');
    }
  };

  const handleSaveStudent = (savedStudent) => {
    if (editingStudent) {
      // Update existing student
      setStudents(students.map(s => s._id === savedStudent._id ? savedStudent : s));
    } else {
      // Add new student
      setStudents([savedStudent, ...students]);
    }
    setShowForm(false);
  };

  const filteredStudents = students.filter(student => {
    const matchesSearch = !searchTerm ||
      `${student.user.firstName} ${student.user.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesClass = !filterClass || student.class === filterClass;
    const matchesStatus = !filterStatus || student.status === filterStatus;

    return matchesSearch && matchesClass && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#28a745';
      case 'inactive': return '#6c757d';
      case 'graduated': return '#007bff';
      case 'suspended': return '#dc3545';
      default: return '#6c757d';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active': return 'Actif';
      case 'inactive': return 'Inactif';
      case 'graduated': return 'Diplômé';
      case 'suspended': return 'Suspendu';
      default: return status;
    }
  };

  if (loading) {
    return <p>Chargement des étudiants...</p>;
  }

  return (
    <div>
      <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Gestion des Étudiants</h2>
        <button
          onClick={handleAddStudent}
          style={{
            padding: '10px 20px',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Ajouter Étudiant
        </button>
      </div>

      {error && <p style={{ color: 'red', marginBottom: '20px' }}>{error}</p>}

      {/* Filters */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Rechercher par nom, email ou numéro..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '8px', minWidth: '200px' }}
        />

        <select
          value={filterClass}
          onChange={(e) => setFilterClass(e.target.value)}
          style={{ padding: '8px' }}
        >
          <option value="">Toutes les classes</option>
          <option value="L1 Informatique">L1 Informatique</option>
          <option value="L2 Informatique">L2 Informatique</option>
          <option value="L3 Informatique">L3 Informatique</option>
          <option value="Master 1">Master 1</option>
          <option value="Master 2">Master 2</option>
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          style={{ padding: '8px' }}
        >
          <option value="">Tous les statuts</option>
          <option value="active">Actif</option>
          <option value="inactive">Inactif</option>
          <option value="graduated">Diplômé</option>
          <option value="suspended">Suspendu</option>
        </select>
      </div>

      {/* Students Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8f9fa' }}>
              <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>Numéro</th>
              <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>Nom</th>
              <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>Email</th>
              <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>Classe</th>
              <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>Statut</th>
              <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map(student => (
              <tr key={student._id} style={{ borderBottom: '1px solid #dee2e6' }}>
                <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>{student.studentId}</td>
                <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                  {student.user.firstName} {student.user.lastName}
                </td>
                <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>{student.user.email}</td>
                <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>{student.class}</td>
                <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    color: 'white',
                    backgroundColor: getStatusColor(student.status),
                    fontSize: '12px'
                  }}>
                    {getStatusText(student.status)}
                  </span>
                </td>
                <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                  <button
                    onClick={() => handleEditStudent(student)}
                    style={{
                      padding: '6px 12px',
                      marginRight: '5px',
                      backgroundColor: '#ffc107',
                      color: 'black',
                      border: 'none',
                      borderRadius: '3px',
                      cursor: 'pointer'
                    }}
                  >
                    Modifier
                  </button>
                  <button
                    onClick={() => handleDeleteStudent(student._id)}
                    style={{
                      padding: '6px 12px',
                      backgroundColor: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '3px',
                      cursor: 'pointer'
                    }}
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredStudents.length === 0 && (
        <p style={{ textAlign: 'center', marginTop: '20px' }}>
          {students.length === 0 ? 'Aucun étudiant trouvé.' : 'Aucun étudiant ne correspond aux critères de recherche.'}
        </p>
      )}

      {/* Student Form Modal */}
      {showForm && (
        <StudentForm
          student={editingStudent}
          onClose={() => setShowForm(false)}
          onSave={handleSaveStudent}
        />
      )}
    </div>
  );
}
