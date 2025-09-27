const express= require('express');
const todoRoutes =require('./routes/todo.route');
const cors = require('cors');
const app= express();

const corsOptions = {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
};
app.use(cors(corsOptions));

const dotenv=require('dotenv');
dotenv.config();

const connectToDB= require('./config/db.js');
connectToDB();

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use('/api/todos',todoRoutes);


app.listen(3000);