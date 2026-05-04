import Todo from "../Models/Todo.js";
export const createTodo = async(req,res)=>{
    const {title,description,isCompleted}=req.body;
    try{
        if(!title || !description){
            res.status(400).json({message:"Title or Description is required."});
        }
        const todo = await Todo.create({
            title,description,isCompleted,user:req.user._id
        });
        res.status(201).json({
           title:todo.title,
           description:todo.description,
           isCompleted:todo.isCompleted
        });
    }catch(error){
        res.status(500).json({message:"Something went wrong"});
    }  
};

export const getTodos = async(req,res)=>{
  try{
     const todos = await Todo.find({user:req.user._id}).sort({createdAt:-1});
     res.status(200).json(todos);
  }catch(error){
     res.status(500).json({message:error.message});
  }
};

export const updateTodo = async(req,res)=>{
  try{
    const todo = await Todo.findById(req.params.id);
    if(!todo){
         res.status(404).json({message:"Todo Not found"});
    }
    if(todo.user != req.user._id){
        res.status(403).json({message:"Not authorized"});
    }
    const {title,description,isCompleted} = req.body;
    if(!title || !description){
        res.status(400).json({message:"Title or description is required."});
    }
    todo.title=title;
    todo.description=description;
    todo.isCompleted=isCompleted ? isCompleted : todo.isCompleted;
    const updatedTodo = await todo.save();
    res.status(200).json(updatedTodo);
  }catch(error){
     res.status(500).json({message:"Something went wrong"})
  }
};

export const deleteTodo = async(req,res)=>{
    try{
        const todo = await Todo.findById(req.params.id);
        if(!todo){
            res.status(404).json({message:"Todo not found."});
        }
        if(todo.user.toString() !=req.user._id.toString()){
            res.status(403).json({message:"Not authorized"});
        }
        await todo.deleteOne();
        res.status(200).json({message:"Todo deleted successfully"});
    }catch(error){
        res.status(500).json({message:`Something went wrong..${error}`});
    }
};