const Schedule = require('../models/Schedule');

exports.getAllSchedules = async (req, res) => {
  try {
    const schedules = await Schedule.find()
      .populate('teacher', 'firstName lastName')
      .sort({ day: 1, startTime: 1 });

    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: 'Erreur récupération emplois du temps', error: error.message });
  }
};

exports.getScheduleByClass = async (req, res) => {
  try {
    const { className } = req.params;
    const schedules = await Schedule.find({ class: className })
      .populate('teacher', 'firstName lastName')
      .sort({ day: 1, startTime: 1 });

    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: 'Erreur récupération emploi du temps classe', error: error.message });
  }
};

exports.getScheduleByTeacher = async (req, res) => {
  try {
    const { teacherId } = req.params;

    // Check permissions: teacher can only see their own schedule, admins can see all
    if (req.userRole === 'teacher' && req.userId !== teacherId) {
      return res.status(403).json({ message: 'Accès non autorisé' });
    }

    const schedules = await Schedule.find({ teacher: teacherId })
      .sort({ day: 1, startTime: 1 });

    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: 'Erreur récupération emploi du temps enseignant', error: error.message });
  }
};

exports.addSchedule = async (req, res) => {
  try {
    if (req.userRole !== 'admin') {
      return res.status(403).json({ message: 'Accès non autorisé' });
    }

    const schedule = new Schedule(req.body);
    await schedule.save();

    const populatedSchedule = await Schedule.findById(schedule._id)
      .populate('teacher', 'firstName lastName');

    res.status(201).json(populatedSchedule);
  } catch (error) {
    res.status(500).json({ message: 'Erreur ajout emploi du temps', error: error.message });
  }
};

exports.updateSchedule = async (req, res) => {
  try {
    if (req.userRole !== 'admin') {
      return res.status(403).json({ message: 'Accès non autorisé' });
    }

    const { id } = req.params;
    const schedule = await Schedule.findByIdAndUpdate(id, req.body, { new: true })
      .populate('teacher', 'firstName lastName');

    if (!schedule) {
      return res.status(404).json({ message: 'Emploi du temps non trouvé' });
    }

    res.json(schedule);
  } catch (error) {
    res.status(500).json({ message: 'Erreur mise à jour emploi du temps', error: error.message });
  }
};

exports.deleteSchedule = async (req, res) => {
  try {
    if (req.userRole !== 'admin') {
      return res.status(403).json({ message: 'Accès non autorisé' });
    }

    const { id } = req.params;
    const schedule = await Schedule.findByIdAndDelete(id);

    if (!schedule) {
      return res.status(404).json({ message: 'Emploi du temps non trouvé' });
    }

    res.json({ message: 'Emploi du temps supprimé' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur suppression emploi du temps', error: error.message });
  }
};
