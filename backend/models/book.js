const mongoose = require("mongoose")

const bookSchema = mongoose.Schema({
    time:{type:String , reuired:true},
    location:{type:String , requred:true},
    date:{type:Date, required:true},
})

module.exports = mongoose.model("book" , bookSchema)