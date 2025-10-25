const Borrowing = require('../models/Borrowing');
const Book = require('../models/Book');

exports.getAllBorrowings = async (req, res) => {
  try {
    const borrowings = await Borrowing.find()
      .populate('user', 'firstName lastName email')
      .populate('book', 'title author');
    res.json(borrowings);
  } catch (error) {
    res.status(500).json({ message: 'Erreur récupération emprunts', error: error.message });
  }
};

exports.getBorrowingById = async (req, res) => {
  try {
    const borrowing = await Borrowing.findById(req.params.id)
      .populate('user', 'firstName lastName email')
      .populate('book', 'title author');
    if (!borrowing) {
      return res.status(404).json({ message: 'Emprunt non trouvé' });
    }
    res.json(borrowing);
  } catch (error) {
    res.status(500).json({ message: 'Erreur récupération emprunt', error: error.message });
  }
};

exports.borrowBook = async (req, res) => {
  try {
    const { bookId, dueDate } = req.body;
    const userId = req.userId;

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Livre non trouvé' });
    }

    if (book.availableCopies <= 0) {
      return res.status(400).json({ message: 'Livre non disponible' });
    }

    const existingBorrowing = await Borrowing.findOne({
      user: userId,
      book: bookId,
      status: 'borrowed'
    });

    if (existingBorrowing) {
      return res.status(400).json({ message: 'Vous avez déjà emprunté ce livre' });
    }

    const borrowing = new Borrowing({
      user: userId,
      book: bookId,
      dueDate: new Date(dueDate)
    });

    await borrowing.save();
    await borrowing.populate('user', 'firstName lastName email');
    await borrowing.populate('book', 'title author');

    book.availableCopies -= 1;
    await book.save();

    res.status(201).json(borrowing);
  } catch (error) {
    res.status(500).json({ message: 'Erreur emprunt livre', error: error.message });
  }
};

exports.returnBook = async (req, res) => {
  try {
    const borrowing = await Borrowing.findById(req.params.id);
    if (!borrowing) {
      return res.status(404).json({ message: 'Emprunt non trouvé' });
    }

    if (borrowing.user.toString() !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({ message: 'Non autorisé' });
    }

    borrowing.returnDate = new Date();
    borrowing.status = 'returned';

    // Calculate fine if overdue
    if (borrowing.returnDate > borrowing.dueDate) {
      const daysOverdue = Math.ceil((borrowing.returnDate - borrowing.dueDate) / (1000 * 60 * 60 * 24));
      borrowing.fine = daysOverdue * 0.5; // 0.5€ per day
    }

    await borrowing.save();

    const book = await Book.findById(borrowing.book);
    book.availableCopies += 1;
    await book.save();

    res.json(borrowing);
  } catch (error) {
    res.status(500).json({ message: 'Erreur retour livre', error: error.message });
  }
};

exports.getUserBorrowings = async (req, res) => {
  try {
    const borrowings = await Borrowing.find({ user: req.userId })
      .populate('book', 'title author')
      .sort({ borrowDate: -1 });
    res.json(borrowings);
  } catch (error) {
    res.status(500).json({ message: 'Erreur récupération emprunts utilisateur', error: error.message });
  }
};
