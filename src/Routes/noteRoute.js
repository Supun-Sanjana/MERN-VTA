import express from "express";
import { createNote, deleteNote, getAllNotes, getNoteByTitle ,updateNote} from "../Controller/createNote.js";

const noteRoute = express.Router();

noteRoute.post("/", createNote);
noteRoute.get("/", getAllNotes);
noteRoute.get("/:title", getNoteByTitle);
noteRoute.put("/:title", updateNote);
noteRoute.delete("/:title", deleteNote);

export default noteRoute