const mongoose = require('mongoose');
const Schedule = require('../models/Schedule');
const User = require('../models/User');
require('dotenv').config();

const seedSchedules = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/student-management-system';
    await mongoose.connect(mongoUri);

    // Get teacher
    const teacher = await User.findOne({ email: 'teacher@school.com' });

    if (!teacher) {
      console.log('❌ Enseignant non trouvé');
      return;
    }

    const schedules = [
      // Lundi
      {
        subject: 'Algorithmique',
        teacher: teacher._id,
        class: 'L3 Info',
        day: 'monday',
        startTime: '08:00',
        endTime: '10:00',
        room: 'Salle 101',
        semester: 'S1',
        academicYear: '2024-2025'
      },
      {
        subject: 'Base de Données',
        teacher: teacher._id,
        class: 'L3 Info',
        day: 'monday',
        startTime: '10:15',
        endTime: '12:15',
        room: 'Salle 102',
        semester: 'S1',
        academicYear: '2024-2025'
      },

      // Mardi
      {
        subject: 'Programmation Web',
        teacher: teacher._id,
        class: 'L3 Info',
        day: 'tuesday',
        startTime: '08:00',
        endTime: '11:00',
        room: 'Salle 201',
        semester: 'S1',
        academicYear: '2024-2025'
      },
      {
        subject: 'Réseaux',
        teacher: teacher._id,
        class: 'L3 Info',
        day: 'tuesday',
        startTime: '13:00',
        endTime: '15:00',
        room: 'Salle 103',
        semester: 'S1',
        academicYear: '2024-2025'
      },

      // Mercredi
      {
        subject: 'Mathématiques',
        teacher: teacher._id,
        class: 'L3 Info',
        day: 'wednesday',
        startTime: '09:00',
        endTime: '11:00',
        room: 'Salle 104',
        semester: 'S1',
        academicYear: '2024-2025'
      },

      // Jeudi
      {
        subject: 'Algorithmique',
        teacher: teacher._id,
        class: 'L3 Info',
        day: 'thursday',
        startTime: '08:00',
        endTime: '10:00',
        room: 'Salle 101',
        semester: 'S1',
        academicYear: '2024-2025'
      },
      {
        subject: 'Programmation Web',
        teacher: teacher._id,
        class: 'L3 Info',
        day: 'thursday',
        startTime: '10:15',
        endTime: '12:15',
        room: 'Salle 201',
        semester: 'S1',
        academicYear: '2024-2025'
      },

      // Vendredi
      {
        subject: 'Base de Données',
        teacher: teacher._id,
        class: 'L3 Info',
        day: 'friday',
        startTime: '09:00',
        endTime: '11:00',
        room: 'Salle 102',
        semester: 'S1',
        academicYear: '2024-2025'
      },
      {
        subject: 'Réseaux',
        teacher: teacher._id,
        class: 'L3 Info',
        day: 'friday',
        startTime: '13:00',
        endTime: '15:00',
        room: 'Salle 103',
        semester: 'S1',
        academicYear: '2024-2025'
      }
    ];

    for (const scheduleData of schedules) {
      const existingSchedule = await Schedule.findOne({
        subject: scheduleData.subject,
        day: scheduleData.day,
        startTime: scheduleData.startTime,
        class: scheduleData.class
      });

      if (!existingSchedule) {
        const schedule = new Schedule(scheduleData);
        await schedule.save();
        console.log(`✅ Cours ajouté: ${scheduleData.subject} - ${scheduleData.day} ${scheduleData.startTime}`);
      } else {
        console.log(`⚠️ Cours existe déjà: ${scheduleData.subject} - ${scheduleData.day}`);
      }
    }

    console.log('🌱 Seeding emploi du temps terminé');
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur seeding emploi du temps:', error);
    process.exit(1);
  }
};

seedSchedules();
