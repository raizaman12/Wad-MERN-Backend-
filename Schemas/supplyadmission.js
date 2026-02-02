const mongoose = require('mongoose')


const supplyadmissionSchema = new mongoose.Schema ({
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
}
})

const SupplyAdmission = mongoose.model ('SupplyAdmission', supplyadmissionSchema, 'supplyadmission');

module. exports = SupplyAdmission;