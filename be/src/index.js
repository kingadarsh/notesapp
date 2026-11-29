const express=require("express");
const cors=require('cors');
require("dotenv").config();
const PORT=process.env.PORT;
const {connectDB} =require("./config/database");
const Todo=require('./models/todoSchema');
const { default: mongoose } = require("mongoose");


const app=express();
app.use(cors());
app.use(express.json());



// retrieve one todo
app.get('/access-todo',async (req,res)=>{
    try{
        const todos=await Todo.find({});
        res.status(201).json({
            message:"Successful",
            data:todos
        })
    }
    catch(err){
        res.status(400).json({message:err.message})
    }
});

// retrieve all todo
app.get('/access-todo/:id',async (req,res)=>{
    const {id}=req.params;

    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(400).json({
            message:"The provided id in not valid"
        })
    }

    try{
        const todo= await Todo.find({_id:id}).exec();
        res.status(201).json({
            message:"Successful",
            data:todo,
        })
    }
    catch(err){
        res.status(400).json({message:err.message})
    }
    
});

// create todo
app.post('/create-todo',async (req,res)=>{
    const {title,desc,completed}=req.body;
    try{
        const todo= await Todo.create({
            title,
            desc,
            completed,
        });

        res.status(201).json({
            message:"Saved",
            data:todo
        });
    }

    catch(err){
        res.status(400).json({
            message:err.message
        })
    }
})

// update title
app.put('/major-update-todo/:id',async (req,res)=>{
    const {id}=req.params;
    const {title}=req.body;

    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(400).json({
            message:"The provided id in not valid"
        })
    }

    if(title===""){
        res.status(422).json({
            message:"Title cannot be empty"
        });
    }

    try{
        const todo=await Todo.findByIdAndUpdate(id,{title:title},{returnDocument:'after',runValidators:true});
        res.status(200).json({
            message:"Successfully updated title",
            data:todo
        });

    }catch(err){
        res.status(400).json({
            message:err.message
        })
    }
})

// mark the todo completed
app.patch("/completed-minor-update-todo/:id", async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ message: "Invalid TODO ID" });
    }

    try {
        const todo = await Todo.findById(id);

        if (!todo) {
        return res.status(404).json({ message: "TODO not found" });
        }

        todo.completed = !todo.completed;
        await todo.save();

        res.status(200).json({
        message: "Successfully Update!",
        data: todo,
        });
    } catch (err) {
        res.status(400).json({
        message: err.message,
        });
    }
});

// Delete the todo completely
app.delete('/delete-todo/:id',async (req,res)=>{
    const {id}=req.params;

    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(400).json({
            message:"The provided id in not valid"
        })
    }

    try{
        const todo=await Todo.findByIdAndDelete(id);
        res.status(200).json({
            message:"Deleted Successfully",
            dataDeleted:todo
        })
    }
    catch(err){
        res.status(400).json({
            message:err.message
        })
    }
})


connectDB().then(()=>{
    app.listen(PORT,()=>{
        console.log(`http://localhost:${PORT}`);
    });
});


