const express = require('express');
const app = express();
const cors = require('cors');
const mongoose = require("mongoose");

const Todo = require("./models/model")
let todos = require('./todos');

mongoose.connect('mongodb+srv://moradtao2000_db_user:moradmorad@cluster0.dknwiej.mongodb.net/todo-list?appName=Cluster0').then(()=>{
  console.log('Connected Server Started')
}).catch(e=>{
    console.log(e)
})
 app.use(cors());
 app.use(express.json());
// let allTodos = todos.todos;


app.get('/todos',async(req,res)=>{
   const alltod = await Todo.find();
    res.json(alltod);
    console.log(alltod)
})
app.post('/todos',async(req,res)=>{

    // todos = [...todos,...req.body]
//  allTodos.push(req.body);
if (!req.body || !req.body.todo) {
      return res.status(400).json({ message: "Invalid todo" });
}

//      res.json(allTodos);
//     console.log(allTodos);
//     console.log(req.body);


const newTodo = new Todo(req.body);

await newTodo.save();
res.status(200).json(newTodo)
console.log(newTodo)
})
app.delete("/todos/:todoId",async(req,res)=>{
   const todoId = req.params.todoId;
   
//    console.log(todoId);

//    const deletedItem = allTodos.map(e=>e.id !== todoId);

//    console.log(deletedItem);
   
//     allTodos = allTodos.filter(e=>e.id !== todoId);
// res.json({ message: `Todo ${JSON.stringify(deletedItem)} deleted` });
const deletedCourse = await Todo.deleteOne({_id:todoId});
console.log(deletedCourse);
res.status(200).json(deletedCourse);

})

 app.listen(5000,()=>{
    console.log('this is listening on port 5000');
 })

