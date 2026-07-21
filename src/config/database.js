const mongoose = require('mongoose');


//------DataBase Connection--------


async function connectDB(){ 
      try{ 
         await   mongoose.connect(`mongodb+srv://hrutwikbaraskar_db_user:lA4udnEJQBj8iMa0@cluster0.ebydb2f.mongodb.net/`);
      
         console.log('MongoDB is connected')
         
      }catch(err){
         console.log(err.message) 
           process.exit
      }
}




module.exports = connectDB ;