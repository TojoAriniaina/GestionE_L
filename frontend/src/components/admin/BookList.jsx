import { useState, useEffect } from 'react';
import { fetchAPI } from '../../services/api';
import BookForm from './BookForm';

export default function BookList() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async () => {
    try {
      setLoading(true);
      const data = await fetchAPI('/books');
      setBooks(data);
    } catch (err) {
      setError('Erreur chargement livres');
    } finally {
      setLoading(false);
    }
  };

  const handleAddBook = () => {
    setEditingBook(null);
    setShowForm(true);
  };

  const handleEditBook = (book) => {
    setEditingBook(book);
    setShowForm(true);
  };

  const handleDeleteBook = async (bookId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer ce livre ?')) {
      return;
    }

    try {
      await fetchAPI(`/books/${bookId}`, { method: 'DELETE' });
      setBooks(books.filter(b => b._id !== bookId));
    } catch (err) {
      setError('Erreur suppression livre');
    }
  };

  const handleSaveBook = (savedBook) => {
    if (editingBook) {
      // Update existing book
      setBooks(books.map(b => b._id === savedBook._id ? savedBook : b));
    } else {
      // Add new book
      setBooks([savedBook, ...books]);
    }
    setShowForm(false);
  };

  const filteredBooks = books.filter(book => {
    const matchesSearch = !searchTerm ||
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.isbn.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = !filterCategory || book.category === filterCategory;
    const matchesStatus = !filterStatus || book.status === filterStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'available': return '#28a745';
      case 'borrowed': return '#ffc107';
      case 'reserved': return '#007bff';
      case 'maintenance': return '#6c757d';
      case 'lost': return '#dc3545';
      default: return '#6c757d';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'available': return 'Disponible';
      case 'borrowed': return 'Emprunté';
      case 'reserved': return 'Réservé';
      case 'maintenance': return 'Maintenance';
      case 'lost': return 'Perdu';
      default: return status;
    }
  };

  if (loading) {
    return <p>Chargement des livres...</p>;
  }

  return (
    <div>
      <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Gestion des Livres</h2>
        <button
          onClick={handleAddBook}
          style={{
            padding: '10px 20px',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Ajouter Livre
        </button>
      </div>

      {error && <p style={{ color: 'red', marginBottom: '20px' }}>{error}</p>}

      {/* Filters */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Rechercher par titre, auteur ou ISBN..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '8px', minWidth: '200px' }}
        />

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          style={{ padding: '8px' }}
        >
          <option value="">Toutes les catégories</option>
          <option value="Informatique">Informatique</option>
          <option value="Mathématiques">Mathématiques</option>
          <option value="Physique">Physique</option>
          <option value="Chimie">Chimie</option>
          <option value="Biologie">Biologie</option>
          <option value="Littérature">Littérature</option>
          <option value="Histoire">Histoire</option>
          <option value="Autre">Autre</option>
        </select>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          style={{ padding: '8px' }}
        >
          <option value="">Tous les statuts</option>
          <option value="available">Disponible</option>
          <option value="borrowed">Emprunté</option>
          <option value="reserved">Réservé</option>
          <option value="maintenance">En maintenance</option>
          <option value="lost">Perdu</option>
        </select>
      </div>

      {/* Books Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8f9fa' }}>
              <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>Titre</th>
              <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>Auteur</th>
              <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>ISBN</th>
              <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>Catégorie</th>
              <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>Statut</th>
              <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>Exemplaires</th>
              <th style={{ padding: '12px', textAlign: 'left', border: '1px solid #dee2e6' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBooks.map(book => (
              <tr key={book._id} style={{ borderBottom: '1px solid #dee2e6' }}>
                <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>{book.title}</td>
                <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>{book.author}</td>
                <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>{book.isbn}</td>
                <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>{book.category}</td>
                <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    color: 'white',
                    backgroundColor: getStatusColor(book.status),
                    fontSize: '12px'
                  }}>
                    {getStatusText(book.status)}
                  </span>
                </td>
                <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                  {book.availableCopies}/{book.copies}
                </td>
                <td style={{ padding: '12px', border: '1px solid #dee2e6' }}>
                  <button
                    onClick={() => handleEditBook(book)}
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
                    onClick={() => handleDeleteBook(book._id)}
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

      {filteredBooks.length === 0 && (
        <p style={{ textAlign: 'center', marginTop: '20px' }}>
          {books.length === 0 ? 'Aucun livre trouvé.' : 'Aucun livre ne correspond aux critères de recherche.'}
        </p>
      )}

      {/* Book Form Modal */}
      {showForm && (
        <BookForm
          book={editingBook}
          onClose={() => setShowForm(false)}
          onSave={handleSaveBook}
        />
      )}
    </div>
  );
}
