const mongoose= require('mongoose');

const toDoSchema= mongoose.Schema({
    text:{
        type:String,
        required:true,
    },
    completed:{
        type: Boolean,
        default: false,
    },
}, {timestamps:true});

module.exports = mongoose.model('todo', toDoSchema);