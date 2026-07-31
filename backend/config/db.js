const mongoose = require("mongoose");

mongoose.connect(`${process.env.MONGO_URI}/task_manager`)
.then(()=>{
    console.log("mongodb");
})
.catch((err)=>{
    console.log(err);
});

module.exports = mongoose.connection;