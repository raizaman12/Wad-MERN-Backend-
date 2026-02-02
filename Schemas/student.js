const mongoose = require('mongoose')


const studentSchema = new mongoose.Schema ({
registrationNumber: {
        type: Number, required: true
        },

Name: {
type: String, required: true
},
FatherName: {
type: String, required: true
},

password: {
    type: String, required: true
    },

age: {
type: Number},
address: {
type: String
},
CNIC:{
    type:String,required:true
}

})

const Student = mongoose.model ('Student', studentSchema, 'student');

module. exports = Student;