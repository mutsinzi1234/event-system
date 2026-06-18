const mongoose = require("mongoose")

const eventSchema = mongoose.Schema({
    name:{type:String, required:true},
    title:{type:String, required:true},
    date:{type:Date, required:true}

})

module.exports = mongoose.model("event" , eventSchema) 