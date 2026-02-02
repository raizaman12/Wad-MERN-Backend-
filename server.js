
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const db=require('./db')


// Routes
const studentRoutes = require('./routes/student/studentRoutes');
const adminRoutes = require('./routes/admin/adminRoutes');

const app = express();



app.use(bodyParser.json());



// mongoose.connect('mongodb://localhost:27017/Examination')
// .then(() => console.log('MongoDB Connected'))
// .catch(err => console.log(err));

// APIs
app.use('/api/student', studentRoutes);
app.use('/api/admin', adminRoutes);



// Server
const PORT = 3002;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
