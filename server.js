
const app = require('./src/app');

const connectDB = require('./src/config/database'); 

const express = require('express');



connectDB();



const PORT =3000 


app.listen(PORT,()=>{ 
    console.log(`server is running on:http://localhost:${PORT}/api/movies`) ;
})