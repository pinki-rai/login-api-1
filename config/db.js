const mongoose = require ('mongoose');
const connectDB = async ()=> {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("mongoDB Connected");
    } catch (error) {
        console.log("mongoDB connection failed");
    }
};
module.exports = connectDB;