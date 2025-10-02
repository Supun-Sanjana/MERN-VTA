import Note from "../Model/Note.js";

//create note
export function createNote(req, res){
    const {title, discription} = req.body;

    if (!title) {
        res.status(403).json({
            message:"Title is required"
        })
    }

    const note = new Note(req.body)
    note.save().then(
        ()=>{
            res.status(200).json({
                message:"Note saved"
            })
        }
    ).catch((err)=>{
        console.log(err.message);
    })

}

//get all notes
export function getAllNotes(req, res){
    Note.find().then(
        (notes)=>{
            res.status(200).json(notes)
        }
    ).catch((err)=>{
        console.log(err.message);
    })
}

//get not by title
export function getNoteByTitle(req, res){
    const title = req.params.title;

    Note.findOne({title}).then(
        (note)=>{
            res.status(200).json(note)
        }
    ).catch((err)=>{
        console.log(err.message);
    })
}

//update note
export function updateNote(req, res) {
    const { title } = req.params;

    Note.findOneAndUpdate(
        { title },          // filter
        req.body,           // update
        { new: true }       // return updated document
    )
    .then((note) => {
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json(note);
    })
    .catch((err) => {
        console.error(err.message);
        res.status(500).json({ message: "Server error" });
    });
}

//delete note
export function deleteNote(req,res){
    const title = req.params.title;

    Note.findOneAndDelete({title}).then(
        ()=>{
            res.status(200).json({
                message:"Note deleted"
            })
        }
    ).catch((err)=>{
        console.log(err.message);
    })
}