
import toast from 'react-hot-toast'
import Navbar from '../components/Navbar.jsx'
import RateLimitingUI from '../components/RateLimitingUI.jsx'
import { useState } from 'react'
import { useEffect } from 'react'
import api from '../libs/axios.js'
import NoteCard from '../components/NoteCard.jsx'
import NotesNotFound from '../components/NotesNotFound.jsx'

const HomePage = () => {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const[loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
         const response = await api.get('/notes');
          // const data = await response.json();
          console.log(response.data);
          setNotes(response.data);
          setIsRateLimited(false);

      } catch (error) {
        console.error('Error fetching notes:', error);
        if(error.response?.status === 429) {
          console.log('Rate limit exceeded: ',error);
          setIsRateLimited(true);
        }
        else {
          toast.error('Failed to fetch notes. Please try again later.');
        }
        
      }
      finally {
        setLoading(false);
      }
      
    }

    fetchNotes();
  }, []);

  return (
    <div>
      <Navbar />

      {isRateLimited && <RateLimitingUI />}

      <div className='max-w-7xl mx-auto p-4 mt-6'>
        {/* //when page is empty */}
        {loading && <div className='text-center text-primary py-10'>Loading notes...</div>}  

        {!loading && notes.length === 0 && !isRateLimited && (
          <div className='text-center text-base-content/60 py-10'>No notes found</div>
        )}

        {notes.length == 0 && !isRateLimited && <NotesNotFound /> }

        {notes.length > 0 && !isRateLimited && (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {notes.map((note) => (
             
                <NoteCard key={note._id} note={note} setNotes = {setNotes}/>
  
            ))} 

          </div>
        )}
        
      </div>
    </div>
  )
}

export default HomePage
