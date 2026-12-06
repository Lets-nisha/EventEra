const mongoose = require("mongoose");

const eventShema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    discription:{
         type: String,
        required: true
    },
    date:{
         type: Date,
        required: true
    },
    location:{
         type: String,
        required: true
    },
    category:{
         type: String,
        required: true
    },
    totalSeats:{
         type: Number,
        required: true
    },
    availableSeats:{
         type: Number,
        required: true
    },
    ticketPrice:{
         type: Number,
        required: true
    },
    imageUrl:{
         type: String,
        required: true
    },
    createdAtBy:{
         type: mongoose.Schema.Types.ObjectId,
         ref: 'User',
        required: true
    }
})