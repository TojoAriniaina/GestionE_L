const mongoose = require('mongoose');
const Grade = require('../models/Grade');
const User = require('../models/User');
require('dotenv').config();

const seedGrades = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/student-management-system';
    await mongoose.connect(mongoUri);

    // Get users
    const student = await User.findOne({ email: 'alice@student.com' });
    const teacher = await User.findOne({ email: 'teacher@school.com' });

    if (!student || !teacher) {
      console.log('❌ Utilisateurs non trouvés');
      return;
    }

    const grades = [
      {
        student: student._id,
        subject: 'Algorithmique',
        grade: 16,
        coefficient: 2,
        type: 'exam',
        teacher: teacher._id,
        comments: 'Très bon travail sur les algorithmes de tri'
      },
      {
        student: student._id,
        subject: 'Base de Données',
        grade: 14,
        coefficient: 1.5,
        type: 'exam',
        teacher: teacher._id,
        comments: 'Bonnes connaissances SQL'
      },
      {
        student: student._id,
        subject: 'Programmation Web',
        grade: 18,
        coefficient: 2,
        type: 'project',
        teacher: teacher._id,
        comments: 'Excellente réalisation du projet React'
      },
      {
        student: student._id,
        subject: 'Réseaux',
        grade: 12,
        coefficient: 1,
        type: 'exam',
        teacher: teacher._id,
        comments: 'Réviser les protocoles TCP/IP'
      },
      {
        student: student._id,
        subject: 'Mathématiques',
        grade: 15,
        coefficient: 1.5,
        type: 'assignment',
        teacher: teacher._id,
        comments: 'Bon raisonnement logique'
      }
    ];

    for (const gradeData of grades) {
      const existingGrade = await Grade.findOne({
        student: gradeData.student,
        subject: gradeData.subject,
        type: gradeData.type
      });

      if (!existingGrade) {
        const grade = new Grade(gradeData);
        await grade.save();
        console.log(`✅ Note ajoutée: ${gradeData.subject} - ${gradeData.grade}/20`);
      } else {
        console.log(`⚠️ Note existe déjà: ${gradeData.subject}`);
      }
    }

    console.log('🌱 Seeding notes terminé');
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur seeding notes:', error);
    process.exit(1);
  }
};

seedGrades();
