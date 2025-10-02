import mongoose from "mongoose";

const NoteSchema = mongoose.Schema({
    title: {
        type: String,
        required: true

    }, discription: {
        type: String,

    }

})

const Note = mongoose.model("Note", NoteSchema)
export default Note