const mongoose = require('mongoose');


const movieSchema = new mongoose.Schema({ 
     
                 title:{ 
                       type:String,
                       required:true,
                       trim:true,
                       minlength:[1,"Title must have atleast 1 character"],
                       maxlenght:[50,'Title must have at most 20 character']

                 },
                 rating:{ 
                        type:Number,
                        required:true,
                        trim:true,

                 },
                 image:{ 
                       type:String,
                       required:true,
                       trim:true
                 },
                 description:{ 
                     type:String,
                     required:true,
                     trim:true,
                     minlength:[6,"Title must have atleast 6 character"],
                     maxlenght:[50,'Title must have at most 20 character']


                 }
           })



module.exports = mongoose.model("Movie", movieSchema);


