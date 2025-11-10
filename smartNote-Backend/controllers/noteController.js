// smartnotes-api/controllers/noteController.js
const Note = require('../models/Note');

// @desc    Get all notes for a user
// @route   GET /api/notes
exports.getNotes = async (req, res) => {
    try {
        // Sort by createdAt in descending order (-1) to show newest first
        const notes = await Note.find({ userId: req.user._id })
            .sort({ createdAt: -1 })
            .select('-__v'); // Clean up the response data
            
        res.json(notes);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error fetching notes' });
    }
};

// @desc    Create a new note
// @route   POST /api/notes
exports.createNote = async (req, res) => {
    const { title, content, tags ,documentUrl } = req.body;

    try {
        const newNote = await Note.create({
            title,
            content,
            tags,
            documentUrl,
            userId: req.user._id, // Assign the authenticated user's ID
        });

        res.status(201).json(newNote);
    } catch (err) {
        console.error(err);
        res.status(400).json({ message: 'Invalid note data received' });
    }
};

// (Update, Delete, and Search functions will be added on Day 3 and Day 4)
exports.updateNote = async (req, res) => {
    const { title, content, tags, documentUrl} = req.body;
    try {
        let note = await Note.findById(req.params.id);

        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }

        // **SECURITY CHECK: Ensure the authenticated user owns the note**
        if (note.userId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized to update this note' });
        }

        // Update fields
        note.title = title || note.title;
        note.content = content || note.content;
        note.tags = tags || note.tags;
        
        const updatedNote = await note.save();
        res.json(updatedNote);

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error updating note' });
    }
};

// @desc    Delete a note
// @route   DELETE /api/notes/:id
exports.deleteNote = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id);

        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }

        // **SECURITY CHECK: Ensure the authenticated user owns the note**
        if (note.userId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized to delete this note' });
        }

        await Note.deleteOne({ _id: req.params.id }); // Use deleteOne or remove()
        res.json({ message: 'Note removed' });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error deleting note' });
    }


};

exports.searchNotes = async (req, res) => {
    const { q } = req.query; // Get the search query from the URL parameter 'q'
    
    if (!q) {
        return res.status(400).json({ message: 'Query parameter "q" is required for search' });
    }

    try {
        // Use the $text operator on the pre-created index
        const notes = await Note.find({ 
            userId: req.user._id, // IMPORTANT: Restrict search to the authenticated user
            $text: { $search: q } 
        })
        .select('-__v') // Optionally hide Mongoose version key
        .sort({ score: { $meta: "textScore" } }); // Sort results by relevance (best match first)

        res.json(notes);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Search error' });
    }
};

