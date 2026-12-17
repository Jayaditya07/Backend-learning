const mongoose = require('mongoose')

async function connectDB(){
    
    await mongoose.connect("mongodb+srv://jayadityasinghrathore007_db_user:PZWDewJrqBcMs6R8@yt-complete-backend.fnvd8lv.mongodb.net/helley")

    console.log('Connected to DB');

}

module.exports = connectDB