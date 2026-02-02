const mongoose = require('mongoose')


const finalresultSchema = new mongoose.Schema ({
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
},
Subject3: {
type: Number, required: true
},
Subject4: {
type: Number, required: true
}
})

const Finalresult = mongoose.model ('Finalresult', finalresultSchema, 'finalresult');

module. exports = Finalresult;