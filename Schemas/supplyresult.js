const mongoose = require('mongoose')


const supplyresultSchema = new mongoose.Schema ({
studentId: {
type: mongoose.Schema.Types.ObjectId,
ref: "Student",   
required: true
},
typeofresult: {
type: Number, required: true
},
Subject1: {
type: Number, required: true
},
Subject2: {
type: Number, required: true
}
})

const Supplyresult = mongoose.model ('Supplyresult', supplyresultSchema, 'supplyresult');

module. exports = Supplyresult;