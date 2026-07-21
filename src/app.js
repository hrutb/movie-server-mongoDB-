const express = require('express');

const cors = require('cors');

const movieRoutes  = require('./routes/movieRoutes');

const  app = express();
       app.use(express.json());

       app.use(cors({
           origin:'*',    
           methods:['GET',"POST","PATCH",'PUT','DELETE']
         }));
     
       app.use('/api/movies', movieRoutes)

app.use((req,res)=>{ 
        res.status(404).json({ 
                   success:false,
                   message:'movie route is not found...!'
              })   
})








module.exports= app;