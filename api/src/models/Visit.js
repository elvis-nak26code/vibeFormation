const mongoose = require('mongoose');

const visitSchema = new mongoose.Schema(
  {
    anonymousId: { type: String, required: true, index: true },
    sessionId: { type: String, index: true },
    page: { type: String, required: true, trim: true, maxlength: 200 },
    source: { type: String, trim: true, maxlength: 300, default: 'direct' },
    visitedAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: false }
);

visitSchema.index({ anonymousId: 1, visitedAt: 1 });
visitSchema.index({ page: 1, visitedAt: 1 });

module.exports = mongoose.model('Visit', visitSchema);
