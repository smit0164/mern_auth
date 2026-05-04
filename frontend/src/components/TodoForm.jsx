import React from 'react'
import { useState } from 'react'
import toast from 'react-hot-toast';

const TodoForm = ({AddTodo}) => {
  const[title,setTitle]=useState("");
  const[description,setDescription]=useState("");
  const[isCompleted,setCompleted]=useState(false);
  const submitHandler = async(e)=>{
    e.preventDefault();
    try{
       await AddTodo(title,description,isCompleted);
       setTitle("");
       setDescription("");
       setCompleted(false);
    }catch(error){
       toast.error("something went wrong while adding a todo");
    }
  };
return (
  <div className="flex items-center justify-center bg-gray-100">
    
    <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-md">
      
      {/* Title */}
      <h2 className="text-2xl font-bold text-center mb-6">
        Add New Todo
      </h2>

      <form onSubmit={submitHandler} className="flex flex-col gap-4">
        
        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="text"
          value={description}
          placeholder="Enter description"
          onChange={(e) => setDescription(e.target.value)}
          className="border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={isCompleted}
            onChange={(e) => setCompleted(e.target.checked)}
          />
          Mark as completed
        </label>

        <button
          type="submit"
          className="bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Add Todo
        </button>

      </form>
    </div>

  </div>
);
}

export default TodoForm