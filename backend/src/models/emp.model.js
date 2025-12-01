// backend/src/models/emp.model.js

const mongoose = require('mongoose');

const EmployeeSchema = new mongoose.Schema(
  {
    first_name: {
      type: String,
      required: true,
      trim: true,
    },
    last_name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    position: {
      type: String,
      required: true,
      trim: true,
    },
    salary: {
      type: Number,
      min: 0,              // optional but must be >= 0
    },
    date_of_joining: {
      type: Date,         // optional
    },
    department: {
      type: String,
      required: true,
      trim: true,
    },

    // uploaded file name only, ex: "1712345678_avatar.png"
    // Frontend should load via: http://localhost:8090/uploads/<filename>
    profile_picture: {
      type: String,
    },
  },
  {
    timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
  }
);

module.exports = mongoose.model('Employee', EmployeeSchema);
