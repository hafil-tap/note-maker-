// smartnotes-api/models/Note.js
const mongoose = require('mongoose');

const NoteSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    title: { 
        type: String, 
        required: true,
        trim: true,
    },
    content: { 
        type: String, 
        required: true,
    },
    tags: { // For basic filtering and search
        type: [String],
        default: [],
    },

    documentUrl: { 
        type: String, 
        default: null,
    },
}, { timestamps: true });
    // documentUrl field is omitted for simplified MVP


// **CRITICAL STEP: Create the Compound Text Index**
// This indexes the title, content, and tags fields for the smart search
NoteSchema.index({ 
    title: 'text', 
    content: 'text', 
    tags: 'text' 
});

module.exports = mongoose.model('Note', NoteSchema);