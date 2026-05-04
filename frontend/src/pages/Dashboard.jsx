import React from 'react'
import API from '../api/axios'
import TodoForm from '../components/TodoForm'
import toast from 'react-hot-toast'
import { useState,useEffect } from 'react'
import {Trash2 } from 'lucide-react'
import {useAuth} from '../context/AuthContext'
import {useNavigate} from 'react-router'
const Dashboard = () => {
  const[todos,setTodo]=useState([]);
  const {user} = useAuth();
  const navigate=useNavigate();
  const AddTodo = async(title,description,isCompleted=false)=>{
      try{
          await API.post('/todos',{title,description,isCompleted});
          toast.success('Todo created successfully');
          setTodo([...todos,{title,description,isCompleted}]);
      }catch(error){
       toast.error(`${error}`);
      }
  }
 useEffect(() => {
  const fetchTodos = async () => {
    try {
      const res = await API.get('/todos');
      setTodo(res.data);
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to fetch todos");
    }
  };
  fetchTodos();
}, []);

const handleDelete =async(id)=>{
   try{
      await API.delete(`/todos/${id}`);
      toast.success('deleted successfully');
      setTodo(prev=>prev.filter(p=>p._id!=id));
  }catch(error){
      toast.error(error);
  }
};
const handleLogout = async()=>{
   try{
      await API.post('auth/logout');
      navigate('/login');
      toast.success("Successfully logout.");
   }catch(error){
    toast.error('Error while in logout');
   }
};
return (
  <div className="min-h-screen bg-gray-100 flex flex-col">

    {/* Navbar */}
    <nav className="w-full bg-white shadow-md px-6 py-3 flex items-center justify-between">
      <h1 className="text-xl font-semibold text-blue-600">
        TodoApp
      </h1>

      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-700">
          {user ? `${user.name} - ${user.email}` : "No user"}
        </span>

        {user ? (
          <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-1.5 rounded-lg hover:bg-red-600 transition">
            Logout
          </button>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-500 text-white px-4 py-1.5 rounded-lg hover:bg-blue-600 transition"
          >
            Login
          </button>
        )}
      </div>
    </nav>

    {/* Main Content */}
    <div className="flex flex-col md:flex-row gap-6 p-6 w-full max-w-6xl mx-auto">

      {/* Left - Todo Form */}
      <div className="w-full md:w-1/3">
        <TodoForm AddTodo={AddTodo} />
      </div>

      {/* Right - Todo List */}
      <div className="w-full md:w-2/3">
        {todos.length > 0 ? (
          <div className="flex flex-col gap-4">
            {todos.map((todo) => (
              <div
                key={todo._id}
                className="bg-white p-4 rounded-xl shadow flex justify-between items-start"
              >
                <div>
                  <h3 className="font-semibold text-gray-800">
                    {todo.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {todo.description}
                  </p>
                </div>

                <button
                  onClick={() => handleDelete(todo._id)}
                  className="text-red-500 hover:text-red-700 transition"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center">
            There are no todos.
          </p>
        )}
      </div>

    </div>
  </div>
);
}

export default Dashboard