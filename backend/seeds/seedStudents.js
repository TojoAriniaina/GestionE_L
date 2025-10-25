const mongoose = require('mongoose');
const Student = require('../models/Student');
const User = require('../models/User');
require('dotenv').config();

const seedStudents = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/student-management-system';
    await mongoose.connect(mongoUri);

    // Get all student users
    const studentUsers = await User.find({ role: 'student' });

    console.log('🌱 Création des profils étudiants...\n');

    const studentProfiles = [
      // Alice Bernard
      {
        email: 'alice@student.com',
        studentId: 'L3INFO001',
        class: 'L3 Informatique',
        dateOfBirth: new Date('2000-05-15'),
        phone: '+261 34 12 345 67',
        address: '123 Rue de la Victoire',
        city: 'Antananarivo',
        postalCode: '101',
        country: 'Madagascar',
        status: 'active',
        enrollmentDate: new Date('2023-09-01'),
        photo: '/api/photos/alice.jpg'
      },
      // Bob Thomas
      {
        email: 'bob@student.com',
        studentId: 'L3INFO002',
        class: 'L3 Informatique',
        dateOfBirth: new Date('1999-08-22'),
        phone: '+261 34 23 456 78',
        address: '456 Avenue des Étudiants',
        city: 'Antananarivo',
        postalCode: '101',
        country: 'Madagascar',
        status: 'active',
        enrollmentDate: new Date('2023-09-01'),
        photo: '/api/photos/bob.jpg'
      },
      // Claire Petit
      {
        email: 'claire@student.com',
        studentId: 'L3INFO003',
        class: 'L3 Informatique',
        dateOfBirth: new Date('2001-03-10'),
        phone: '+261 34 34 567 89',
        address: '789 Boulevard de l\'Université',
        city: 'Antananarivo',
        postalCode: '101',
        country: 'Madagascar',
        status: 'active',
        enrollmentDate: new Date('2023-09-01'),
        photo: '/api/photos/claire.jpg'
      },
      // David Robert
      {
        email: 'david@student.com',
        studentId: 'L3INFO004',
        class: 'L3 Informatique',
        dateOfBirth: new Date('2000-11-30'),
        phone: '+261 34 45 678 90',
        address: '321 Rue des Sciences',
        city: 'Antananarivo',
        postalCode: '101',
        country: 'Madagascar',
        status: 'active',
        enrollmentDate: new Date('2023-09-01'),
        photo: '/api/photos/david.jpg'
      },
      // Emma Richard
      {
        email: 'emma@student.com',
        studentId: 'L3INFO005',
        class: 'L3 Informatique',
        dateOfBirth: new Date('1999-07-18'),
        phone: '+261 34 56 789 01',
        address: '654 Avenue de la Technologie',
        city: 'Antananarivo',
        postalCode: '101',
        country: 'Madagascar',
        status: 'active',
        enrollmentDate: new Date('2023-09-01'),
        photo: '/api/photos/emma.jpg'
      },
      // François Durand
      {
        email: 'francois@student.com',
        studentId: 'L2INFO001',
        class: 'L2 Informatique',
        dateOfBirth: new Date('2001-09-05'),
        phone: '+261 34 67 890 12',
        address: '987 Rue de l\'Innovation',
        city: 'Antananarivo',
        postalCode: '101',
        country: 'Madagascar',
        status: 'active',
        enrollmentDate: new Date('2023-09-01'),
        photo: '/api/photos/francois.jpg'
      },
      // Gabrielle Simon
      {
        email: 'gabrielle@student.com',
        studentId: 'L2INFO002',
        class: 'L2 Informatique',
        dateOfBirth: new Date('2002-01-25'),
        phone: '+261 34 78 901 23',
        address: '147 Boulevard du Savoir',
        city: 'Antananarivo',
        postalCode: '101',
        country: 'Madagascar',
        status: 'active',
        enrollmentDate: new Date('2023-09-01'),
        photo: '/api/photos/gabrielle.jpg'
      },
      // Henri Laurent
      {
        email: 'henri@student.com',
        studentId: 'M1INFO001',
        class: 'Master 1 Informatique',
        dateOfBirth: new Date('1998-12-08'),
        phone: '+261 34 89 012 34',
        address: '258 Rue de la Recherche',
        city: 'Antananarivo',
        postalCode: '101',
        country: 'Madagascar',
        status: 'active',
        enrollmentDate: new Date('2023-09-01'),
        photo: '/api/photos/henri.jpg'
      },
      // Isabelle Michel
      {
        email: 'isabelle@student.com',
        studentId: 'M1INFO002',
        class: 'Master 1 Informatique',
        dateOfBirth: new Date('1999-04-14'),
        phone: '+261 34 90 123 45',
        address: '369 Avenue de l\'Excellence',
        city: 'Antananarivo',
        postalCode: '101',
        country: 'Madagascar',
        status: 'active',
        enrollmentDate: new Date('2023-09-01'),
        photo: '/api/photos/isabelle.jpg'
      }
    ];

    for (const profileData of studentProfiles) {
      const user = await User.findOne({ email: profileData.email });

      if (user) {
        const existingStudent = await Student.findOne({ user: user._id });

        if (!existingStudent) {
          const student = new Student({
            user: user._id,
            studentId: profileData.studentId,
            class: profileData.class,
            dateOfBirth: profileData.dateOfBirth,
            phone: profileData.phone,
            address: profileData.address,
            city: profileData.city,
            postalCode: profileData.postalCode,
            country: profileData.country,
            status: profileData.status,
            enrollmentDate: profileData.enrollmentDate,
            photo: profileData.photo
          });

          await student.save();
          console.log(`✅ Profil créé: ${user.firstName} ${user.lastName} - ${profileData.studentId}`);
        } else {
          console.log(`⚠️ Profil existe déjà: ${profileData.email}`);
        }
      } else {
        console.log(`❌ Utilisateur non trouvé: ${profileData.email}`);
      }
    }

    console.log('\n📋 Profils étudiants créés avec données complètes:');
    console.log('   - Informations personnelles (nom, email, téléphone)');
    console.log('   - Informations académiques (numéro étudiant, classe, statut)');
    console.log('   - Adresse complète (adresse, ville, code postal, pays)');
    console.log('   - Date de naissance et date d\'inscription');
    console.log('   - Photo de profil');

    console.log('\n🌱 Seeding profils étudiants terminé');
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur seeding profils étudiants:', error);
    process.exit(1);
  }
};

seedStudents();
