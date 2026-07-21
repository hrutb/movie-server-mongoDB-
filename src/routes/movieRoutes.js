const express = require('express');

const router =express.Router();

const{ 
        sendMovies,sendMovieById,
        updateMovie,
        deleteMovie,
        createMovie
  
 }=require('../controller/movieController');






router.get('/',sendMovies); 
router.get('/:id',sendMovieById);
router.post('/', createMovie); 
router.delete('/',deleteMovie);
router.patch('/',updateMovie); 




module.exports = router;

    



