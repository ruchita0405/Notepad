import { ArrowLeftIcon } from 'lucide-react';
import React from 'react'
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import api from '../libs/axios.js';
import toast from 'react-hot-toast';

const CreatePage = () => {
  const[title, setTitle] = useState('');
  const[description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);   // true after submission

  const navigate = useNavigate();

  const handelSubmit = async (e) =>  {
    e.preventDefault();   // prevent page reload
    // console.log('Title:', title);
    // console.log('Description:', description);

    if(!title.trim() || !description.trim()) {
      toast.error('Please provide both title and description');
      return;
    }

    setLoading(true);

    // Simulate API call
    try{
      await api.post('/notes', {
        title,
        description
      })
      toast.success('Note created successfully!');
      navigate("/")
    }
    catch(error) {
      console.error('Error creating note:', error);

      if(error.response.status === 429) {
        toast.error("Slow down! You're creating notes too quickly.", {duration: 4000, icon: '⚠️'});
      }
      else{
        toast.error('Failed to create note.');
      }
    }
    finally{
      setLoading(false);
    }
  }
  
  return (
    <div className='min-h-screen bg-base-200'>
      <div className='contaner mx-auto px-4 py-8'>
        <Link to="/" className='btn btn-ghost mb-6'>
        <ArrowLeftIcon className='size-5' />
        Back to Home
        </Link>

        <div className='card bg-base-100'> 
          <div className='card-body'>
            <h2 className='card-title text-2xl mb-4'>Create a New Note</h2>
            <form onSubmit={handelSubmit}>
              <div className='form-control mb-4'>
                <label className='label'>
                  <span className='label-text'>Title</span>
                </label>
                <input type='text' 
                  placeholder='Note Title'
                  className='input input-bordered w-full' 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              <div className='form-control mb-4'>
                <label className='label'>
                  <span className='label-text'>Description</span>
                </label>
                <textarea 
                  placeholder='Note Description'
                  className='textarea textarea-bordered w-full h-32'
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </div>
              <div className="card-actions justify-end">
                <button type='submit' className='btn btn-primary ' disabled={loading}>
                  {loading ? 'Creating...' : 'Create Note'}
                </button>
              </div>
            </form>
            </div>
        </div>
      </div>

      
    </div>
  )
}

export default CreatePage
