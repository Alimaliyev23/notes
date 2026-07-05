const { noteService } = require("../services/note.service");

const getNotes = async (req, res) => {
  let list = await noteService.getNotes();
  res.json(list);
};
const getNote = async (req, res) => {
  let item = await noteService.getNote(req.params.id);
  if (!item) return res.status(404).json({ error: "note is not found" });
  res.json(item);
};

const createNote = async (req, res) => {
  const body = req.body;

  const { title, content } = body;
  let result = await noteService.createNote({ title, content });

  if (!result) return res.status(400).json({ error: "cannot create a note" });

  res.json({ message: "note created succsesfully", note: result });
};

const updateNote = async (req, res) => {
  const body = req.body;
  const id = req.params.id;

  const { title, content } = body;

  let result = await noteService.updateNote(id, { title, content });
  if (!result) {
    return res
      .status(404)
      .json({ error: "Not tapılmadı və ya yenilənə bilmədi" });
  }
  res.json({ message: "Not uğurla yeniləndi", note: result });
};

const deleteNote = async (req, res) => {
  const id = req.params.id;

  let result = await noteService.deleteNote(id);
  if (!result) {
    return res.status(404).json({ error: "Silmək istədiyiniz not tapılmadı!" });
  }
  res.json({ message: "Not uğurla silindi", note: result });
};

const noteController = {
  getNotes,
  getNote,
  createNote,
  updateNote,
  deleteNote,
};

module.exports = { noteController };
