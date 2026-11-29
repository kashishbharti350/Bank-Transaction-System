const mongoose = require("mongoose");



function connectDB() {

    mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Database connected successfully");
 })
 .catch(err => {
        console.error("Error connecting to DB",err.message)
    process.exit(1);
    });

}

module.exports = connectDB;