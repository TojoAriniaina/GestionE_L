import { useState } from 'react';
import { fetchAPI } from '../../services/api';

export default function StudentForm({ student, onClose, onSave }) {
  const [formData, setFormData] = useState({
    firstName: student?.user?.firstName || '',
    lastName: student?.user?.lastName || '',
    email: student?.user?.email || '',
    password: '',
    studentId: student?.studentId || '',
    dateOfBirth: student?.dateOfBirth ? new Date(student.dateOfBirth).toISOString().split('T')[0] : '',
    class: student?.class || '',
    phone: student?.phone || '',
    street: student?.address?.street || '',
    city: student?.address?.city || '',
    postalCode: student?.address?.postalCode || '',
    country: student?.address?.country || '',
    emergencyName: student?.emergencyContact?.name || '',
    emergencyPhone: student?.emergencyContact?.phone || '',
    emergencyRelationship: student?.emergencyContact?.relationship || '',
    status: student?.status || 'active'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const studentData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password || undefined, // Only include password if provided
        studentId: formData.studentId,
        dateOfBirth: formData.dateOfBirth,
        class: formData.class,
        phone: formData.phone,
        address: {
          street: formData.street,
          city: formData.city,
          postalCode: formData.postalCode,
          country: formData.country
        },
        emergencyContact: {
          name: formData.emergencyName,
          phone: formData.emergencyPhone,
          relationship: formData.emergencyRelationship
        },
        status: formData.status
      };

      let result;
      if (student) {
        // Update existing student
        result = await fetchAPI(`/students/${student._id}`, {
          method: 'PUT',
          body: JSON.stringify(studentData)
        });
      } else {
        // Create new student
        result = await fetchAPI('/students', {
          method: 'POST',
          body: JSON.stringify(studentData)
        });
      }

      onSave(result.student);
      onClose();
    } catch (err) {
      setError(err.message || 'Erreur lors de la sauvegarde');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '8px',
        width: '90%',
        maxWidth: '600px',
        maxHeight: '90vh',
        overflowY: 'auto'
      }}>
        <h2>{student ? 'Modifier Étudiant' : 'Ajouter Étudiant'}</h2>

        {error && <p style={{ color: 'red', marginBottom: '10px' }}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label>Prénom *</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              />
            </div>

            <div>
              <label>Nom *</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              />
            </div>
          </div>

          <div>
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
            />
          </div>

          {!student && (
            <div>
              <label>Mot de passe *</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required={!student}
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              />
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label>Numéro Étudiant *</label>
              <input
                type="text"
                name="studentId"
                value={formData.studentId}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              />
            </div>

            <div>
              <label>Date de naissance *</label>
              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label>Classe *</label>
              <select
                name="class"
                value={formData.class}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              >
                <option value="">Sélectionner une classe</option>
                <option value="L1 Informatique">L1 Informatique</option>
                <option value="L2 Informatique">L2 Informatique</option>
                <option value="L3 Informatique">L3 Informatique</option>
                <option value="Master 1">Master 1</option>
                <option value="Master 2">Master 2</option>
              </select>
            </div>

            <div>
              <label>Téléphone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              />
            </div>
          </div>

          <div>
            <label>Adresse</label>
            <input
              type="text"
              name="street"
              placeholder="Rue"
              value={formData.street}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
            />
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '10px' }}>
              <input
                type="text"
                name="city"
                placeholder="Ville"
                value={formData.city}
                onChange={handleChange}
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              />
              <input
                type="text"
                name="postalCode"
                placeholder="Code postal"
                value={formData.postalCode}
                onChange={handleChange}
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              />
            </div>
          </div>

          <div>
            <label>Contact d'urgence</label>
            <input
              type="text"
              name="emergencyName"
              placeholder="Nom"
              value={formData.emergencyName}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <input
                type="tel"
                name="emergencyPhone"
                placeholder="Téléphone"
                value={formData.emergencyPhone}
                onChange={handleChange}
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              />
              <input
                type="text"
                name="emergencyRelationship"
                placeholder="Relation"
                value={formData.emergencyRelationship}
                onChange={handleChange}
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              />
            </div>
          </div>

          <div>
            <label>Statut</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              style={{ width: '100%', padding: '8px', marginBottom: '20px' }}
            >
              <option value="active">Actif</option>
              <option value="inactive">Inactif</option>
              <option value="graduated">Diplômé</option>
              <option value="suspended">Suspendu</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '10px 20px',
                backgroundColor: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: '10px 20px',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              {loading ? 'Sauvegarde...' : (student ? 'Modifier' : 'Ajouter')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
