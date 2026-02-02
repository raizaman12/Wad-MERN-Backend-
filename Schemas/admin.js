const mongoose = require('mongoose')


const adminSchema = new mongoose.Schema ({
id: {
        type: Number, required: true
        },

Name: {
type: String, required: true
},

password: {
    type: String, required: true
    },
address: {
type: String
},
CNIC:{
    type:String,required:true
}


})

const Admin = mongoose.model ('Admin', adminSchema, 'admin');

module. exports = Admin;