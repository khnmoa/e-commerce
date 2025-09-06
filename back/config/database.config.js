const mongoose = require('mongoose');

const connectDB = async()=>{
    try{
 const conn = await mongoose.connect(process.env.MONGO_URL);
 console.log('Database Connected');
    }
    catch(err){
        console.log(`Database connection error ${err.message}`);
        process.exit(1);
    }
}
module.exports = connectDB;

