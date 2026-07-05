const { Router } = require("express");
const { noteController } = require("../controllers/note.controller");

const noteRouter = Router();

noteRouter.get("/", noteController.getNotes);
noteRouter.get("/:id", noteController.getNote);
noteRouter.post("/", noteController.createNote);
noteRouter.put("/:id", noteController.updateNote);
noteRouter.delete("/:id", noteController.deleteNote);

module.exports = noteRouter;
