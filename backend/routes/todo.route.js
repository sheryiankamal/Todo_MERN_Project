const express =require('express');
const router =express.Router();

const todo = require('../models/todo.js');


router.post('/', async(req,res)=>{
    const newTodo = await todo.create({
        text: req.body.text,
    });
    res.json(newTodo);
});

router.get('/', async(req,res)=>{
    const todos= await todo.find();
    res.json(todos);
});

router.patch('/:id', async(req,res)=>{
    const updatedTodo= await todo.findById(req.params.id);
    if(req.body.text !== undefined){
        updatedTodo.text= req.body.text;
    }
    if(req.body.completed !== undefined){
        updatedTodo.completed= req.body.completed;
    }
    const newTodo= await updatedTodo.save();
    res.json(newTodo);
});

router.delete('/:id', async(req,res)=>{
    const deletedTodo = await todo.findOneAndDelete({_id: req.params.id});
    res.json(deletedTodo);
});

module.exports = router;