const mongoose = require ("mongoose");
const connectDB = async() => {
    try{
        await mongoose.connect("mongodb://localhost:27017/study");
        console.log("mongodb connected");
    }catch (error) {
        console.error(error);
        process.exitCode(1);

    }
}
module.exports = connectDB;
