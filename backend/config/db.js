const mongoose = require('mongoose');

const connectToDb=()=>{
    mongoose.connect(process.env.MONGO_URL);
}    

module.exports= connectToDb;