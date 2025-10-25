const express = require('express');
const router = express.Router();
const reservationController = require('../controllers/reservationController');
const auth = require('../middleware/auth');

router.get('/', auth, reservationController.getAllReservations);
router.get('/:id', auth, reservationController.getReservationById);
router.post('/', auth, reservationController.createReservation);
router.put('/:id/cancel', auth, reservationController.cancelReservation);
router.put('/:id/fulfill', auth, reservationController.fulfillReservation);
router.get('/user/me', auth, reservationController.getUserReservations);

module.exports = router;
