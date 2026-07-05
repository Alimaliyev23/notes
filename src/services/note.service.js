const { noteModel } = require("../models/note.model");

const getNotes = async () => {
  let list = await noteModel.find();
  return list;
};

const getNote = async (id) => {
  let item = await noteModel.findById(id);
  return item;
};

const createNote = async (params) => {
  let note = await noteModel.create({
    title: params.title,
    content: params.content,
  });

  return note;
};

const updateNote = async (id, params) => {
  let updatedItem = await noteModel.findByIdAndUpdate(
    id,
    {
      title: params.title,
      content: params.content,
    },
    { new: true },
  );
  return updatedItem;
};

const deleteNote = async (id) => {
  let deletedItem = await noteModel.findByIdAndDelete(id);

  return deletedItem;
};

const noteService = {
  getNotes,
  getNote,
  updateNote,
  deleteNote,
  createNote,
};

module.exports = { noteService };
