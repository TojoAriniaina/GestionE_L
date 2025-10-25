const express = require('express');
const router = express.Router();
const borrowingController = require('../controllers/borrowingController');
const auth = require('../middleware/auth');

router.get('/', auth, borrowingController.getAllBorrowings);
router.get('/:id', auth, borrowingController.getBorrowingById);
router.post('/', auth, borrowingController.borrowBook);
router.put('/:id/return', auth, borrowingController.returnBook);
router.get('/user/me', auth, borrowingController.getUserBorrowings);

module.exports = router;
