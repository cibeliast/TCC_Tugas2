const Note = require('../schemas/Note.js');

// Read
const getAllNotes = async (req, res) => {
    try {
        const allNotes = await Note.findAll();
        res.status(200).json({
            message: "Notes retrieved successfully",
            data: allNotes
        });
    } catch (error) {
        res.status(500).json({
            message: "Error retrieving notes",
            error: error.message,
        });
    }
};

// Get by id
const getNoteById = async (req, res) => {
    const { id } = req.params;

    try {
        const note = await Note.findByPk(id);

        if (!note) {
            return res.status(404).json({
                message: "Note not found",
            });
        }

        res.status(200).json({
            message: "Note retrieved successfully",
            data: note,
        });

    } catch (error) {
        res.status(500).json({
            message: "Error retrieving note",
            error: error.message,
        });
    }
};

// Create
const createNote = async (req, res) => {
    const { judul, isi } = req.body;
    try {
        const newNote = await Note.create({ judul, isi });
        res.status(201).json({
            message: "Note created successfully",
            data: newNote,
        });
    } catch (error) {
        res.status(400).json({
            message: "Validation error",
            error: error.message,
        });
    }
};

// Update
const updateNote = async (req, res) => {
    const { id } = req.params;
    const { judul, isi } = req.body;

    try {
        const note = await Note.findByPk(id); 

        if (!note) {
            return res.status(404).json({
                message: "Note not found",
            });
        }

        await Note.update({ judul, isi }, { where: { id } });
        
        const updatedNote = await Note.findByPk(id);

        res.status(200).json({
            message: "Note updated successfully",
            data: updatedNote,
        });
    } catch (error) {
        res.status(500).json({
            message: "Error updating note",
            error: error.message,
        });
    }
};

// Delete
const deleteNote = async (req, res) => {
    const { id } = req.params;

    try {
        const note = await Note.findByPk(id);
        if (!note) {
            return res.status(404).json({
                message: "Note not found",
            });
        }

        await Note.destroy({ where: { id } });
        res.status(200).json({
            message: "Note deleted successfully",
            data: note, 
        });
    } catch (error) {
        res.status(500).json({
            message: "Error deleting note",
            error: error.message,
        });
    }
};

module.exports = {
    getAllNotes,
    getNoteById,
    createNote,
    updateNote,
    deleteNote,
};