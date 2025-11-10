// smartnotes-api/routes/noteRoutes.js
const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
    getNotes,
    createNote,
    updateNote, //day3
    deleteNote, //day 3
    searchNotes // Day 4
} = require('../controllers/noteController');

// Routes accessible to authenticated users only
router.route('/search') // NEW ROUTE: /api/notes/search
    .get(protect, searchNotes);


router.route('/')
    .get(protect, getNotes)      // GET /api/notes (Read All)
    .post(protect, createNote);  // POST /api/notes (Create)

router.route('/:id')
    .put(protect, updateNote)    // PUT /api/notes/:id (Update)
    .delete(protect, deleteNote); //


module.exports = router;