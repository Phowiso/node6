const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
  title: { type: String, required: true, unique: true },
  content: { type: String, required: true },
  created: { type: Date, default: Date.now },
  changed: { type: Date, default: Date.now }
});

noteSchema.pre('save', function(next) {
  if (this.isModified()) {
    this.changed = new Date();
  }
  next();
});

module.exports = mongoose.model('Note', noteSchema);