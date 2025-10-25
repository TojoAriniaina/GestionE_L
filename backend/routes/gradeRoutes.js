const express = require('express');
const router = express.Router();
const gradeController = require('../controllers/gradeController');
const auth = require('../middleware/auth');

// Get student's grades
router.get('/student/:studentId', auth, gradeController.getStudentGrades);

// Get all grades (admin/teacher only)
router.get('/', auth, gradeController.getAllGrades);

// Get grade statistics for a student
router.get('/stats/:studentId', auth, gradeController.getGradeStats);

// Add new grade (admin/teacher only)
router.post('/', auth, gradeController.addGrade);

// Update grade (admin/teacher only)
router.put('/:id', auth, gradeController.updateGrade);

// Delete grade (admin/teacher only)
router.delete('/:id', auth, gradeController.deleteGrade);

module.exports = router;
