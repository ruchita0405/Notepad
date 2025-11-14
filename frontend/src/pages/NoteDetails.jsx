import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../libs/axios.js'
import toast from 'react-hot-toast'
import { LoaderIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ArrowLeftIcon, Trash2Icon } from 'lucide-react'



const NoteDetails = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams(); // Get note ID from URL parameters

  useEffect(() => {
    const fetchNote = async() => {
      try {
        const res = await api.get(`/notes/${id}`);
        setNote(res.data);
      } catch (error) {
        console.error("Error fetching note details:", error)
        toast.error("Failed to fetch note details. Please try again.")
        // navigate('/') // Redirect to home page on error
      }
      finally {
        setLoading(false)
      } 
    };
     fetchNote() 
  }, [id]);

  const handeleDelete = async() => {
    if(!window.confirm("Are you sure you want to delete this note?")){
      return;
    }
    try {
      await api.delete(`/notes/${id}`);
      toast.success("Note deleted successfully");
      navigate('/'); // Redirect to home page after deletion
    } catch (error) {
      console.error("Error deleting note:", error);
      toast.error("Failed to delete the note. Please try again.");
    } 
  }

  const handleSave = async() => {
    if(!note.title.trim() || !note.description.trim()) {
      toast.error("Title and Description cannot be empty.");
      return;
    }
    setSaving(true);

    try {
      await api.put(`/notes/${id}`, note);
      toast.success("Note updated successfully");
      navigate('/'); // Redirect to home page after saving
    } catch (error) {
      console.error("Error updating note:", error);
      toast.error("Failed to update the note. Please try again.");
    }
    finally{
      setSaving(false);
    }
  }

  if(loading) {
    return (
      <div className='text-center text-primary py-10'>
        <LoaderIcon className='inline-block mr-2 animate-spin' />
        Loading note details...</div>

    )
  }

  return (
    <div className='min-h-screen bg-base-200'>
      <div className='container mx-auto px-4 py-8'>
        <div className='max-w-2xl mx-auto'>
           <div className='flex items-center justify-between ]'>
            <Link to='/' className='btn btn-ghost mb-4'>
            <ArrowLeftIcon className='size-4 mr-2' />
            Back to Notes
            </Link>
            <button onClick={handeleDelete} className='btn btn-error btm-outline'>
              <Trash2Icon className='size-4 mr-2' />
              Delete Note
            </button>
          </div>
          <div className='card bg-base-100 shadow-md'>
            <div className='card-body'>
              <div className='form-control mb-4'>
                <label className='label'>
                  <span className='label-text'>Title</span>
                </label>
                <input
                  type='text'
                  className='input input-bordered w-full'
                  value={note.title}
                  onChange={(e) => setNote({ ...note, title: e.target.value})}
                  />
              </div>

              <div className='form-control mb-4'>
                <label className='label'>
                  <span className='label-text'>Description</span>
                </label>
                <textarea
                  placeholder='Write your note here...'
                  className='textarea textarea-bordered w-full h-40'
                  value={note.description}
                  onChange={(e) => setNote({ ...note, description: e.target.value})}
                  ></textarea>
              </div>

              <div className='card-actions justify-end'>
                <button className='btn btn-primary' disabled={saving} onClick={handleSave}>
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>
            </div>
            </div>
        </div>
      </div>
      
    </div>
  )
}

export default NoteDetails
