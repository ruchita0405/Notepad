import Note from "../model/notes.js";

async function getAllNotes(_, res) {
  try{
    const note = await Note.find().sort({ createdAt: -1 }); // newest first
    res.status(200).json(note);
  }
  catch(error){
    console.error("Error fetching notes:", error);
    res.status(500).json({ message: "Internal Server error", error: error.message });
  }
}

async function getNotesById(req, res) {
  try{
    const id = req.params.id;
    const note = await Note.findById(id);

    if(!note){
      return res.status(404).json({ message: "Note not found" });
    }    
    
    res.status(200).json(note);
  }
  catch(error){
    console.error("Error fetching note by ID:", error);
    res.status(500).json({ message: "Internal Server error", error: error.message });
  } 
}

async function createNote(req, res) {
  try{
    const {title, description} = req.body;
    const newNote = new Note({title: title, description: description});

    await newNote.save();
    res.status(201).json({ message: "Note created successfully" , note: newNote });
  }
  catch(error){
     console.error("Error fetching notes:", error);
      res.status(500).json({ message: "Internal Server error", error: error.message });
  }
}

async function updateNote(req, res) {
  
  try{
    const id = req.params.id;
    const { title, description } = req.body;
    const updatedNote = await Note.findByIdAndUpdate(id, { title, description }, { new: true });

    // console.log(req.body);
    // console.log("Updated Note:", updatedNote);

    if(!updatedNote){
      return res.status(404).json({ message: "Note not found" });
    }

    res.status(200).json({ message: "Note updated successfully", updatedNote });     


  }
  catch(error){
     console.error("Error updating note:", error);
      res.status(500).json({ message: "Internal Server error", error: error.message });
  }
}

async function deleteNote(req, res) {
  try{
    const id = req.params.id;
    const deletedNote = await Note.findByIdAndDelete(id);

    if(!deletedNote){
      return res.status(404).json({ message: "Note not found" });
    } 

    res.status(200).json({ message: "Note deleted successfully" });
  }
  catch(error){
    console.error("Error deleting note:", error);
      res.status(500).json({ message: "Internal Server error", error: error.message });
  }
}

export { 
  getAllNotes,
  getNotesById,
  createNote,
  updateNote,
  deleteNote
};
