const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  studentId: { type: String, required: true, unique: true },
  dateOfBirth: { type: Date, required: true },
  address: {
    street: String,
    city: String,
    postalCode: String,
    country: String
  },
  phone: String,
  emergencyContact: {
    name: String,
    phone: String,
    relationship: String
  },
  enrollmentDate: { type: Date, default: Date.now },
  class: { type: String, required: true }, // e.g., "L3 Informatique", "Master 1"
  status: { type: String, enum: ['active', 'inactive', 'graduated', 'suspended'], default: 'active' },
  profilePicture: String, // URL to profile picture
  documents: [{
    name: String,
    url: String,
    uploadDate: { type: Date, default: Date.now }
  }],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

studentSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Student', studentSchema);
