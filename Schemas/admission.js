const mongoose = require('mongoose')


const newadmissionSchema = new mongoose.Schema ({
studentId: {
type: mongoose.Schema.Types.ObjectId,
ref: "Student",  
required: true
},
typeofapply: {
type: String, required: true
},
Subject1: {
type: String, required: true
},
Subject2: {
type: String, required: true
},
Subject3: {
type: String, required: true
},
Subject4: {
type: String, required: true
}




})

const NewAdmission = mongoose.model ('NewAdmission', newadmissionSchema, 'admission');

module. exports = NewAdmission;