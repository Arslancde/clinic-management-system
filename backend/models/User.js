const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a name'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please add an email'],
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please add a valid email',
      ],
    },
    password: {
      type: String,
      required: [true, 'Please add a password'],
      minlength: 6,
      select: false,
    },
    role: {
      type: String,
      enum: ['patient', 'doctor', 'admin'],
      default: 'patient',
    },
    phone: {
      type: String,
      required: [true, 'Please add a phone number'],
    },
    // Patient specific fields
    medicalHistory: {
      type: [String],
      default: [],
    },
    // Doctor specific fields
    specialization: {
      type: String,
      enum: ['Cardiology', 'Dermatology', 'Neurology', 'Pediatrics', 'Orthopedics', 'General', 'Other'],
      required: function() {
        return this.role === 'doctor';
      },
    },
    experience: {
      type: Number,
      min: 0,
      max: 50,
      required: function() {
        return this.role === 'doctor';
      },
    },
    fee: {
      type: Number,
      min: 0,
      required: function() {
        return this.role === 'doctor';
      },
    },
    availableDays: {
      type: [String],
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      required: function() {
        return this.role === 'doctor';
      },
    },
    availableTime: {
      start: {
        type: String,
        required: function() {
          return this.role === 'doctor';
        },
      },
      end: {
        type: String,
        required: function() {
          return this.role === 'doctor';
        },
      },
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Encrypt password using bcrypt
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Match user entered password to hashed password in database
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);