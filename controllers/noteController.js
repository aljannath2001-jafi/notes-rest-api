// In-memory notes array
let notes = [
    {
        id: 1,
        title: "Node.js Basics",
        content: "Node.js is a JavaScript runtime environment.",
        category: "Learning"
    },
    {
        id: 2,
        title: "Express Routing",
        content: "Express helps us create REST APIs.",
        category: "Coding"
    },
    {
        id: 3,
        title: "Daily Goals",
        content: "Practice JavaScript and complete assignments.",
        category: "Personal"
    }
];

// GET - All notes
const getAllNotes = (req, res) => {
    res.status(200).json(notes);
};

// GET - Single note
const getNoteById = (req, res) => {
    const id = Number(req.params.id);
    const note = notes.find(note => note.id === id);

    if (!note) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    res.status(200).json(note);
};

// POST - Create a new note
const createNote = (req, res) => {
    const { title, content, category } = req.body || {};

    if (!title || !content || !category) {
        return res.status(400).json({
            message: "Title, content and category are required"
        });
    }

    const newNote = {
        id: Date.now(),
        title,
        content,
        category
    };

    notes.push(newNote);

    res.status(201).json({
        message: "Note created successfully",
        note: newNote
    });
};

// PUT - Update a note
const updateNote = (req, res) => {
    const id = Number(req.params.id);
    const note = notes.find(note => note.id === id);

    if (!note) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    const { title, content, category } = req.body;

    note.title = title ?? note.title;
    note.content = content ?? note.content;
    note.category = category ?? note.category;

    res.status(200).json({
        message: "Note updated successfully",
        note
    });
};

// DELETE - Remove a note
const deleteNote = (req, res) => {
    const id = Number(req.params.id);
    const index = notes.findIndex(note => note.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    notes.splice(index, 1);

    res.status(200).json({
        message: "Note deleted successfully"
    });
};

// Export controller functions
module.exports = {
    getAllNotes,
    getNoteById,
    createNote,
    updateNote,
    deleteNote
};