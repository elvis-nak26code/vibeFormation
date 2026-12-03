const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 180,
    },
    phone: { type: String, required: true, trim: true, maxlength: 40 },
    programmingLevel: {
      type: String,
      required: true,
      enum: ['beginner', 'some', 'intermediate', 'advanced'],
    },
    technologies: [{ type: String, trim: true, maxlength: 50 }],
    expectations: { type: String, required: true, trim: true, maxlength: 2000 },
    motivation: { type: String, required: true, trim: true, maxlength: 2000 },
    consent: { type: Boolean, required: true },
    status: {
      type: String,
      enum: ['new', 'contacted', 'confirmed', 'rejected'],
      default: 'new',
    },
  },
  { timestamps: true }
);

registrationSchema.index({ email: 1 }, { unique: true });

module.exports = mongoose.model('Registration', registrationSchema);
