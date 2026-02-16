const express = require('express');
const router = express.Router();
const Note = require('../models/note');

// GET /notes
router.get('/notes', async (req, res) => {
  const notes = await Note.find();
  if (!notes || notes.length === 0) return res.status(404).json({ error: 'No notes found' });
  res.status(200).json(notes);
});

// GET /note/:id
router.get('/note/:id', async (req, res) => {
  const note = await Note.findById(req.params.id);
  if (!note) return res.status(404).json({ error: 'Note not found' });
  res.status(200).json(note);
});

// GET /note/read/:title
router.get('/note/read/:title', async (req, res) => {
  const note = await Note.findOne({ title: req.params.title });
  if (!note) return res.status(404).json({ error: 'Note not found' });
  res.status(200).json(note);
});

// POST /note
router.post('/note', async (req, res) => {
  try {
    const note = await Note.create(req.body);
    res.status(201).json(note);
  } catch (err) {
    res.status(409).json({ error: 'Duplicate title or invalid data' });
  }
});

// DELETE /note/:id
router.delete('/note/:id', async (req, res) => {
  try {
    const deleted = await Note.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(409).json({ error: 'Note not found' });
    res.status(204).send();
  } catch (err) {
    res.status(409).json({ error: 'Delete error' });
  }
});

// PUT /note/:id
router.put('/note/:id', async (req, res) => {
  try {
    const updated = await Note.findByIdAndUpdate(
      req.params.id,
      { ...req.body, changed: new Date() },
      { new: true }
    );
    if (!updated) return res.status(409).json({ error: 'Note not found' });
    res.status(204).send();
  } catch (err) {
    res.status(409).json({ error: 'Update error' });
  }
});

module.exports = router;