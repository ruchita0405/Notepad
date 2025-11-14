import { PenSquareIcon, Trash2Icon } from 'lucide-react'
import { Link } from 'react-router-dom'
import React from 'react'
import { formatDate } from '../libs/utils'
import api from '../libs/axios.js'


const NoteCard = ({note, setNotes}) => {

  const handeleDelete = async(e, id) => {
    e.preventDefault();  // prevent default beahvior of link and not navigate to note details page
    
    if(!window.confirm("Are you sure you want to delete this note?")){
      return;
    }

    try {
      await api.delete(`/notes/${id}`);
      setNotes((prev) => prev.filter((note) => note._id !== id));
      toast.success("Note deleted successfully");
    
    } catch (error) {
      console.error("Error deleting note:", error);
      toast.error("Failed to delete the note. Please try again.");
    }
  }


  return (
    <div>
      <Link to={`/notes/${note._id}`}
        className='card bg-base-100 hover:shadow-lg transition-all duration-200 border-t-4 border-solid border-[#00FF9D]'>
            <div className='card-body'>
                 <h3 className='card-title text-base-content'>{note.title}</h3>
                 <p className='text-base-content/70 line-clamp-3'>{note.description}</p>
                 <div className='card-actions justify-between items-center mt-4'>
                    <span className='text-sm text-base-content/60'>{formatDate(note.createdAt)}</span>
                    <div className='flex items-center gap-1'>
                        <PenSquareIcon className='size-4 ' />
                        <button className='btn btn-ghost btn-xs text-error' onClick={(e) => handeleDelete(e, note._id)}>
                            <Trash2Icon className='size-4' />
                        </button>
                    </div>
                 </div>
            </div>
      </Link>
    </div>
  )
}

export default NoteCard
