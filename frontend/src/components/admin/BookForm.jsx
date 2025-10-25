import { useState } from 'react';
import { fetchAPI } from '../../services/api';

export default function BookForm({ book, onClose, onSave }) {
  const [formData, setFormData] = useState({
    title: book?.title || '',
    author: book?.author || '',
    isbn: book?.isbn || '',
    category: book?.category || '',
    description: book?.description || '',
    publishedYear: book?.publishedYear || '',
    publisher: book?.publisher || '',
    pages: book?.pages || '',
    language: book?.language || 'Français',
    copies: book?.copies || 1,
    availableCopies: book?.availableCopies || 1,
    status: book?.status || 'available'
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
      const bookData = {
        title: formData.title,
        author: formData.author,
        isbn: formData.isbn,
        category: formData.category,
        description: formData.description,
        publishedYear: parseInt(formData.publishedYear),
        publisher: formData.publisher,
        pages: parseInt(formData.pages),
        language: formData.language,
        copies: parseInt(formData.copies),
        availableCopies: parseInt(formData.availableCopies),
        status: formData.status
      };

      let result;
      if (book) {
        // Update existing book
        result = await fetchAPI(`/books/${book._id}`, {
          method: 'PUT',
          body: JSON.stringify(bookData)
        });
      } else {
        // Create new book
        result = await fetchAPI('/books', {
          method: 'POST',
          body: JSON.stringify(bookData)
        });
      }

      onSave(result.book);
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
        <h2>{book ? 'Modifier Livre' : 'Ajouter Livre'}</h2>

        {error && <p style={{ color: 'red', marginBottom: '10px' }}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label>Titre *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              />
            </div>

            <div>
              <label>Auteur *</label>
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label>ISBN *</label>
              <input
                type="text"
                name="isbn"
                value={formData.isbn}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              />
            </div>

            <div>
              <label>Catégorie *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              >
                <option value="">Sélectionner une catégorie</option>
                <option value="Informatique">Informatique</option>
                <option value="Mathématiques">Mathématiques</option>
                <option value="Physique">Physique</option>
                <option value="Chimie">Chimie</option>
                <option value="Biologie">Biologie</option>
                <option value="Littérature">Littérature</option>
                <option value="Histoire">Histoire</option>
                <option value="Autre">Autre</option>
              </select>
            </div>
          </div>

          <div>
            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
            <div>
              <label>Année de publication</label>
              <input
                type="number"
                name="publishedYear"
                value={formData.publishedYear}
                onChange={handleChange}
                min="1900"
                max={new Date().getFullYear()}
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              />
            </div>

            <div>
              <label>Éditeur</label>
              <input
                type="text"
                name="publisher"
                value={formData.publisher}
                onChange={handleChange}
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              />
            </div>

            <div>
              <label>Pages</label>
              <input
                type="number"
                name="pages"
                value={formData.pages}
                onChange={handleChange}
                min="1"
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
            <div>
              <label>Langue</label>
              <select
                name="language"
                value={formData.language}
                onChange={handleChange}
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              >
                <option value="Français">Français</option>
                <option value="Anglais">Anglais</option>
                <option value="Espagnol">Espagnol</option>
                <option value="Allemand">Allemand</option>
                <option value="Autre">Autre</option>
              </select>
            </div>

            <div>
              <label>Exemplaires totaux</label>
              <input
                type="number"
                name="copies"
                value={formData.copies}
                onChange={handleChange}
                min="1"
                required
                style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              />
            </div>

            <div>
              <label>Exemplaires disponibles</label>
              <input
                type="number"
                name="availableCopies"
                value={formData.availableCopies}
                onChange={handleChange}
                min="0"
                required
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
              <option value="available">Disponible</option>
              <option value="borrowed">Emprunté</option>
              <option value="reserved">Réservé</option>
              <option value="maintenance">En maintenance</option>
              <option value="lost">Perdu</option>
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
                backgroundColor: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              {loading ? 'Sauvegarde...' : (book ? 'Modifier' : 'Ajouter')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
