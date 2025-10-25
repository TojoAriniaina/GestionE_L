const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const auth = require('../middleware/auth');

// All routes require authentication
router.use(auth);

// Get all students
router.get('/', studentController.getAllStudents);

// Get student by ID
router.get('/:id', studentController.getStudentById);

// Get student by user ID
router.get('/user/:userId', studentController.getStudentByUserId);

// Create new student
router.post('/', studentController.createStudent);

// Update student
router.put('/:id', studentController.updateStudent);

// Delete student
router.delete('/:id', studentController.deleteStudent);

// Upload document for student
router.post('/:id/documents', studentController.uploadDocument);

module.exports = router;
