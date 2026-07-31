const mongoose = require("mongoose");

const tastSchema = new mongoose.Schema({
    taskName : {
        type : String,
        required : true
    },
    isDone : {
        type : Boolean,
        required : true
    },
})

module.exports = mongoose.model('task', tastSchema);