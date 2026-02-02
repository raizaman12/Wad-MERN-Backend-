const mongoose = require('mongoose')


const rollnumberslipSchema = new mongoose.Schema ({
studentId: {
type: mongoose.Schema.Types.ObjectId,
ref: "Student",  
required: true
},
rollnumber: {
type: String, required: true
},
Subject1: {
type: String, required: true,
},
createdAt: {
  type: Date,
  default: Date.now
},
Subject2: {
type: String, required: true
},
createdAt: {
  type: Date,
  default: Date.now
},

Subject3: {
type: String, required: true
},
createdAt: {
  type: Date,
  default: Date.now
},
Subject4: {
type: String, required: true
},
createdAt: {
  type: Date,
  default: Date.now
}

})

const Rollnumber= mongoose.model ('Rollnumber', rollnumberslipSchema, 'rollnumberslip');

module. exports = Rollnumber;