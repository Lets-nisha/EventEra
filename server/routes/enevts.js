const express = requie('express');
const router = express.Router();
const {protect, admin} = require('../middleware/authMiddleware')

//Get All Events 

// router.get('./', async(req, res)=>{

// })