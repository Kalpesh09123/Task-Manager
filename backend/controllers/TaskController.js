const taskModel = require("../models/task_model");

const createTask = async (req,res) =>{
    const data = req.body;
    try{
        const model = new taskModel(data);
        await model.save();
        res.status(201).json({message:"task created", success:true}, model);
    }catch{
        res.status(500).json({message: 'failed to create task'});
    }
}

const fetchAllTask = async (req,res) =>{
    try{
        const data = await taskModel.find({});
        res.status(200).json(data);
    }catch{
        res.status(500).json({message: 'failed to get tasks'});
    }
}

const updateTaskById = async (req,res) =>{
    try{
        const id = req.params.id; 
        const body = req.body;
        const obj = {$set: {...body}};
        await taskModel.findByIdAndUpdate(id, obj);
        res.status(200).json({message: 'task updated', success:true });
    }catch{
        res.status(500).json({message: 'failed to update task'});
    }
}

const deleteTaskById = async (req,res) =>{
    try{
        const id = req.params.id;
        await taskModel.findByIdAndDelete(id);
        res.status(201).json({message: "task has been deleted"});
    }catch{
        res.status(500).json({message: 'failed to delete task'});
    }
}

module.exports ={
    createTask,
    fetchAllTask,
    updateTaskById,
    deleteTaskById
}