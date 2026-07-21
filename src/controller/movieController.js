const Movie = require('../model/movieModel');


async function sendMovies(req,res){ 
            try{ 
                const movies = await Movie.find(); 
                 
                 res.status(200).json({ 
                       success:true,
                       data:movies      
                  })
               
                  
                }catch(err){ 
                      res.status(500).json({ 
                            success:false,
                            message:err.message
                      })   
                    }
}  





async function sendMovieById(req,res){ 
                try{ 
                     const movie = await Movie.findById(req.params.id);
                     res.status(200).json({ 
                         success:true,
                         data:movie
                     })
                }catch(err){ 
                     res.status(500).json({ 
                            success:false,
                            message:err.message
                     })
                }
} 



async function createMovie(req,res){ 
      try{ 
          // let movie  = new movie(req.body);
          //     movie.save();
          //     Movie.pre('save');
          
           const movie = await Movie.create(req.body);
         
           res.status(201).json({ 
                  success:true,
                  data:movie
           })
      }catch(e){ 
             if(e.errors=='ValidationError')
              console(e.errors);
             res.status(400).json({ 
                  success:false,
                  message:'Validation failed',
                  error:Object.values(e.errors).map(err=>err.message) // map will return new array  of error message
             })
             
     //     res.status(500).json({ 
     //           success:false,
     //            mesasge:e.errors
     //     })     


      }
}



async function deleteMovie(req,res){ 
  try{ 
         const movie = await Movie.findByIdAndDelete(req.params.id)        
           if(!movie){ 
                res.status(404).json({
                        success:false,
                        message:`movie with id  ${movie} is not found`
                }) 
            }


            res.status(200).json({ 
                    success:true,
                    data:movie
            })

      }catch(err){ 
           res.status(500).json({ 
                success:false,
                message:err.message  
           })
      }
} 



async function updateMovie(req,res){ 
    try{ 
       const movie = await Movie.findByIdAndUpdate(
                   req.params.id,
                   req,body,
                   { 
                   new:true,
                   runValidators:true         
                  })
         
          if(!movie){ 
              res.status(404).json({ 
                   success:true,
                   message:'movie not found'
              })
           }

         res.status(200).json({ 
              success:true,
               data:movie
         })
                

       }catch(err){ 
           res.status(500).json({ 
                success:true,
                message:err.message 
           })
       }
}


module.exports = { 
               sendMovies,sendMovieById,updateMovie,deleteMovie,createMovie
}




//hrutwikbaraskar_db_user
//lA4udnEJQBj8iMa0 


//mongodb+srv://hrutwikbaraskar_db_user:lA4udnEJQBj8iMa0@cluster0.ebydb2f.mongodb.net/    