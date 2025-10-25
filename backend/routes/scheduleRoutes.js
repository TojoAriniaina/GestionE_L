const express = require('express');
const router = express.Router();
const scheduleController = require('../controllers/scheduleController');
const auth = require('../middleware/auth');

// Get all schedules
router.get('/', auth, scheduleController.getAllSchedules);

// Get schedule by class
router.get('/class/:className', auth, scheduleController.getScheduleByClass);

// Get schedule by teacher
router.get('/teacher/:teacherId', auth, scheduleController.getScheduleByTeacher);

// Add new schedule (admin only)
router.post('/', auth, scheduleController.addSchedule);

// Update schedule (admin only)
router.put('/:id', auth, scheduleController.updateSchedule);

// Delete schedule (admin only)
router.delete('/:id', auth, scheduleController.deleteSchedule);

module.exports = router;
