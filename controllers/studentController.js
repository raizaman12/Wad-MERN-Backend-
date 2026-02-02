const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');

const Admin = require('../Schemas/admin');
const Student = require('../Schemas/student');
const Admission = require('../Schemas/admission');
const Supplyadmission = require('../Schemas/supplyadmission');
const Supplyresult = require('../Schemas/supplyresult');
const Supplyrollnumberslip = require('../Schemas/supplyrollnumberslip');
const Rollnumberslip = require('../Schemas/rollnumberslip');
const Finalresult = require('../Schemas/finalresult');

const JWT_SECRET = 'secret';
const saltRounds = 10;

/// ================= ADD STUDENT =================
const addstudent = async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, saltRounds);

    const student = await Student.create({
      registrationNumber: req.body.registrationNumber,
      Name: req.body.Name,
      FatherName: req.body.FatherName,
      password: hashedPassword,
      age: req.body.age,
      address: req.body.address,
      CNIC: req.body.CNIC,
      role: 'student'
    });

    res.status(201).json(student);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/// ================= LOGIN =================
const login = async (req, res) => {
  try {
    const { Name, password } = req.body;

    const user = await Student.findOne({ Name });
    if (!user) return res.status(401).json({ message: 'Invalid student or password' });

    // TEMPORARY: plain text comparison (update later with bcrypt)
    const isMatch = (password === user.password);  
    if (!isMatch) return res.status(401).json({ message: 'Invalid student or password' });

    const payload = {
      id: user._id,
      role: 'student'
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });

    res.json({ message: 'Login successful', token });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/// ================= AUTH MIDDLEWARE =================
const authenticateToken = (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    if (!authHeader) return res.status(403).json({ message: 'No token provided' });

    const token = authHeader.split(' ')[1];

    jwt.verify(token, JWT_SECRET, (err, user) => {
      if (err) return res.status(403).json({ message: 'Invalid token' });

      req.user = user;
      next();
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/// ================= APPLY FINAL =================
const applyfinal = async (req, res) => {
  try {
    const newapply = new Admission({
      studentId: new mongoose.Types.ObjectId(req.user.id), // ObjectId convert
      typeofapply: req.body.typeofapply,
      Subject1: req.body.Subject1,
      Subject2: req.body.Subject2,
      Subject3: req.body.Subject3,
      Subject4: req.body.Subject4,
      status: 'pending'
    });

    const response = await newapply.save();
    res.status(201).json(response);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/// ================= APPLY SUPPLY =================
const applysupply = async (req, res) => {
  try {
    const supplyapply = new Supplyadmission({
      studentId: new mongoose.Types.ObjectId(req.user.id),
      subject1: req.body.subject1,
      subject2: req.body.subject2,
      status: 'pending'
    });

    const response = await supplyapply.save();
    res.status(201).json(response);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/// ================= SLIPS =================
const Getfinalslip = async (req, res) => {
  try {
    const finalslip = await Rollnumberslip.find({
      studentId: new mongoose.Types.ObjectId(req.user.id)  
    }).populate("studentId");
    res.json(finalslip);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const Getsupplyslip = async (req, res) => {
  try {
    const supplyslip = await Supplyrollnumberslip.find({ studentId: req.user.id }).populate("studentId");
    res.json(supplyslip);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/// ================= RESULTS =================
const Getfinalresult = async (req, res) => {
  try {
    const finalresult = await Finalresult.find({ studentId: req.user.id }).populate("studentId");
    res.json(finalresult);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const Getsupplyresult = async (req, res) => {
  try {
    const supplyresult = await Supplyresult.find({ studentId: req.user.id }).populate("studentId");
    res.json(supplyresult);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/// ================= EXPORT =================
module.exports = {
  addstudent,
  login,
  authenticateToken,
  applyfinal,
  applysupply,
  Getfinalslip,
  Getsupplyslip,
  Getfinalresult,
  Getsupplyresult
};
