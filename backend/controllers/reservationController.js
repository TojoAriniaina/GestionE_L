const Reservation = require('../models/Reservation');
const Book = require('../models/Book');

exports.getAllReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find()
      .populate('user', 'firstName lastName email')
      .populate('book', 'title author');
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: 'Erreur récupération réservations', error: error.message });
  }
};

exports.getReservationById = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id)
      .populate('user', 'firstName lastName email')
      .populate('book', 'title author');
    if (!reservation) {
      return res.status(404).json({ message: 'Réservation non trouvée' });
    }
    res.json(reservation);
  } catch (error) {
    res.status(500).json({ message: 'Erreur récupération réservation', error: error.message });
  }
};

exports.createReservation = async (req, res) => {
  try {
    const { bookId } = req.body;
    const userId = req.userId;

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Livre non trouvé' });
    }

    const existingReservation = await Reservation.findOne({
      user: userId,
      book: bookId,
      status: 'pending'
    });

    if (existingReservation) {
      return res.status(400).json({ message: 'Vous avez déjà réservé ce livre' });
    }

    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 7); // 7 days expiry

    const reservation = new Reservation({
      user: userId,
      book: bookId,
      expiryDate
    });

    await reservation.save();
    await reservation.populate('user', 'firstName lastName email');
    await reservation.populate('book', 'title author');

    res.status(201).json(reservation);
  } catch (error) {
    res.status(500).json({ message: 'Erreur création réservation', error: error.message });
  }
};

exports.cancelReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) {
      return res.status(404).json({ message: 'Réservation non trouvée' });
    }

    if (reservation.user.toString() !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({ message: 'Non autorisé' });
    }

    reservation.status = 'cancelled';
    await reservation.save();

    res.json({ message: 'Réservation annulée' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur annulation réservation', error: error.message });
  }
};

exports.fulfillReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) {
      return res.status(404).json({ message: 'Réservation non trouvée' });
    }

    reservation.status = 'fulfilled';
    await reservation.save();

    res.json({ message: 'Réservation remplie' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur remplissage réservation', error: error.message });
  }
};

exports.getUserReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({ user: req.userId })
      .populate('book', 'title author')
      .sort({ reservationDate: -1 });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: 'Erreur récupération réservations utilisateur', error: error.message });
  }
};
