const Grade = require('../models/Grade');
const User = require('../models/User');

exports.getStudentGrades = async (req, res) => {
  try {
    const { studentId } = req.params;

    // Check permissions: student can only see their own grades, teachers/admins can see all
    if (req.userRole === 'student' && req.userId !== studentId) {
      return res.status(403).json({ message: 'Accès non autorisé' });
    }

    const grades = await Grade.find({ student: studentId })
      .populate('teacher', 'firstName lastName')
      .sort({ date: -1 });

    res.json(grades);
  } catch (error) {
    res.status(500).json({ message: 'Erreur récupération notes', error: error.message });
  }
};

exports.getAllGrades = async (req, res) => {
  try {
    if (req.userRole !== 'admin' && req.userRole !== 'teacher') {
      return res.status(403).json({ message: 'Accès non autorisé' });
    }

    const grades = await Grade.find()
      .populate('student', 'firstName lastName email')
      .populate('teacher', 'firstName lastName')
      .sort({ date: -1 });

    res.json(grades);
  } catch (error) {
    res.status(500).json({ message: 'Erreur récupération notes', error: error.message });
  }
};

exports.addGrade = async (req, res) => {
  try {
    if (req.userRole !== 'admin' && req.userRole !== 'teacher') {
      return res.status(403).json({ message: 'Accès non autorisé' });
    }

    const { student, subject, grade, coefficient, type, comments } = req.body;

    const newGrade = new Grade({
      student,
      subject,
      grade,
      coefficient,
      type,
      comments,
      teacher: req.userId
    });

    await newGrade.save();

    const populatedGrade = await Grade.findById(newGrade._id)
      .populate('student', 'firstName lastName email')
      .populate('teacher', 'firstName lastName');

    res.status(201).json(populatedGrade);
  } catch (error) {
    res.status(500).json({ message: 'Erreur ajout note', error: error.message });
  }
};

exports.updateGrade = async (req, res) => {
  try {
    if (req.userRole !== 'admin' && req.userRole !== 'teacher') {
      return res.status(403).json({ message: 'Accès non autorisé' });
    }

    const { id } = req.params;
    const updates = req.body;

    const grade = await Grade.findByIdAndUpdate(id, updates, { new: true })
      .populate('student', 'firstName lastName email')
      .populate('teacher', 'firstName lastName');

    if (!grade) {
      return res.status(404).json({ message: 'Note non trouvée' });
    }

    res.json(grade);
  } catch (error) {
    res.status(500).json({ message: 'Erreur mise à jour note', error: error.message });
  }
};

exports.deleteGrade = async (req, res) => {
  try {
    if (req.userRole !== 'admin' && req.userRole !== 'teacher') {
      return res.status(403).json({ message: 'Accès non autorisé' });
    }

    const { id } = req.params;
    const grade = await Grade.findByIdAndDelete(id);

    if (!grade) {
      return res.status(404).json({ message: 'Note non trouvée' });
    }

    res.json({ message: 'Note supprimée' });
  } catch (error) {
    res.status(500).json({ message: 'Erreur suppression note', error: error.message });
  }
};

exports.getGradeStats = async (req, res) => {
  try {
    const { studentId } = req.params;

    if (req.userRole === 'student' && req.userId !== studentId) {
      return res.status(403).json({ message: 'Accès non autorisé' });
    }

    const grades = await Grade.find({ student: studentId });

    if (grades.length === 0) {
      return res.json({ average: 0, totalGrades: 0, subjects: [] });
    }

    // Calculate weighted average
    let totalWeighted = 0;
    let totalCoefficients = 0;
    const subjectStats = {};

    grades.forEach(grade => {
      const weighted = grade.grade * grade.coefficient;
      totalWeighted += weighted;
      totalCoefficients += grade.coefficient;

      if (!subjectStats[grade.subject]) {
        subjectStats[grade.subject] = { grades: [], total: 0, count: 0 };
      }
      subjectStats[grade.subject].grades.push(grade.grade);
      subjectStats[grade.subject].total += grade.grade;
      subjectStats[grade.subject].count += 1;
    });

    const average = totalCoefficients > 0 ? (totalWeighted / totalCoefficients).toFixed(2) : 0;

    // Calculate subject averages
    const subjects = Object.keys(subjectStats).map(subject => ({
      subject,
      average: (subjectStats[subject].total / subjectStats[subject].count).toFixed(2),
      count: subjectStats[subject].count
    }));

    res.json({
      average: parseFloat(average),
      totalGrades: grades.length,
      subjects
    });
  } catch (error) {
    res.status(500).json({ message: 'Erreur calcul statistiques', error: error.message });
  }
};
