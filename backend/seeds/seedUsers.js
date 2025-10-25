const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

const seedUsers = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/student-management-system';
    await mongoose.connect(mongoUri);

    // Utilisateurs de test avec exemples
    const users = [
      // Administrateurs
      {
        firstName: 'Jean',
        lastName: 'Dupont',
        email: 'admin@school.com',
        password: 'admin123',
        role: 'admin'
      },
      {
        firstName: 'Marie',
        lastName: 'Martin',
        email: 'admin2@school.com',
        password: 'admin123',
        role: 'admin'
      },

      // Enseignants
      {
        firstName: 'Pierre',
        lastName: 'Dubois',
        email: 'teacher@school.com',
        password: 'teacher123',
        role: 'teacher'
      },
      {
        firstName: 'Sophie',
        lastName: 'Garcia',
        email: 'teacher2@school.com',
        password: 'teacher123',
        role: 'teacher'
      },
      {
        firstName: 'Michel',
        lastName: 'Leroy',
        email: 'teacher3@school.com',
        password: 'teacher123',
        role: 'teacher'
      },

      // Étudiants - L3 Informatique
      {
        firstName: 'Alice',
        lastName: 'Bernard',
        email: 'alice@student.com',
        password: 'student123',
        role: 'student'
      },
      {
        firstName: 'Bob',
        lastName: 'Thomas',
        email: 'bob@student.com',
        password: 'student123',
        role: 'student'
      },
      {
        firstName: 'Claire',
        lastName: 'Petit',
        email: 'claire@student.com',
        password: 'student123',
        role: 'student'
      },
      {
        firstName: 'David',
        lastName: 'Robert',
        email: 'david@student.com',
        password: 'student123',
        role: 'student'
      },
      {
        firstName: 'Emma',
        lastName: 'Richard',
        email: 'emma@student.com',
        password: 'student123',
        role: 'student'
      },

      // Étudiants - L2 Informatique
      {
        firstName: 'François',
        lastName: 'Durand',
        email: 'francois@student.com',
        password: 'student123',
        role: 'student'
      },
      {
        firstName: 'Gabrielle',
        lastName: 'Simon',
        email: 'gabrielle@student.com',
        password: 'student123',
        role: 'student'
      },

      // Étudiants - Master 1
      {
        firstName: 'Henri',
        lastName: 'Laurent',
        email: 'henri@student.com',
        password: 'student123',
        role: 'student'
      },
      {
        firstName: 'Isabelle',
        lastName: 'Michel',
        email: 'isabelle@student.com',
        password: 'student123',
        role: 'student'
      }
    ];

    console.log('🌱 Création des utilisateurs de test...\n');

    for (const userData of users) {
      const existingUser = await User.findOne({ email: userData.email });

      if (!existingUser) {
        const user = new User(userData);
        await user.save();
        console.log(`✅ ${userData.role.toUpperCase()}: ${userData.firstName} ${userData.lastName} - ${userData.email}`);
      } else {
        console.log(`⚠️ Utilisateur existe déjà: ${userData.email}`);
      }
    }

    console.log('\n📋 Comptes de test créés:');
    console.log('\n👑 ADMINISTRATEURS:');
    console.log('   admin@school.com / admin123');
    console.log('   admin2@school.com / admin123');

    console.log('\n👨‍🏫 ENSEIGNANTS:');
    console.log('   teacher@school.com / teacher123');
    console.log('   teacher2@school.com / teacher123');
    console.log('   teacher3@school.com / teacher123');

    console.log('\n👨‍🎓 ÉTUDIANTS:');
    console.log('   alice@student.com / student123');
    console.log('   bob@student.com / student123');
    console.log('   claire@student.com / student123');
    console.log('   david@student.com / student123');
    console.log('   emma@student.com / student123');
    console.log('   francois@student.com / student123');
    console.log('   gabrielle@student.com / student123');
    console.log('   henri@student.com / student123');
    console.log('   isabelle@student.com / student123');

    console.log('\n🎓 Exemples d\'emploi du temps créés pour L3 Info avec teacher@school.com');
    console.log('📚 Matières: Algorithmique, Base de Données, Programmation Web, Réseaux, Mathématiques');
    console.log('🏫 Salles: Salle 101, 102, 103, 104, 201');
    console.log('📅 Semestre: S1 - Année: 2024-2025');

    console.log('\n🌱 Seeding utilisateurs terminé');
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur seeding utilisateurs:', error);
    process.exit(1);
  }
};

seedUsers();
