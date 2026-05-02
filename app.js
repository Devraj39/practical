const express = require('express');
const app = express();

app.use(express.json());

const userRoutes = require('./routes/userRoutes');


app.get('/',(req,res)=>{
    res.end("hello");
})

app.use('/users', userRoutes);



module.exports = app;

