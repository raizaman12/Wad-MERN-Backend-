const mongoose = require('mongoose')


const supplyrollnumberslipSchema = new mongoose.Schema ({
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
}

})

const Supplyrollnumber= mongoose.model ('Supplyrollnumber', supplyrollnumberslipSchema, 'supplyrollnumberslip');

module. exports = Supplyrollnumber;