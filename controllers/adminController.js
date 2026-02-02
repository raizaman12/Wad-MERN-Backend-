const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const Admin = require('../Schemas/admin');
const Student = require('../Schemas/student');
const Admission = require('../Schemas/admission');
const Finalresult = require('../Schemas/finalresult');
const Rollnumberslip = require('../Schemas/rollnumberslip');
const Supplyadmission = require('../Schemas/supplyadmission');
const Supplyresult = require('../Schemas/supplyresult');
const Supplyrollnumberslip = require('../Schemas/supplyrollnumberslip');

const JWT_SECRET = 'adminsecret';
const saltRounds = 10;


/// ================= CREATE ADMIN =================
const newadmin = async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, saltRounds);

    const admin = await Admin.create({
      id: req.body.id,
      Name: req.body.Name,
      password: hashedPassword,
      address: req.body.address,
      CNIC: req.body.CNIC,
      role: 'admin'
    });

    res.status(201).json(admin);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/// ================= LOGIN =================
const login = async (req, res) => {
  try {
    const { Name, password } = req.body;

    const user = await Admin.findOne({ Name });
    if (!user) return res.status(401).json({ message: 'Invalid admin or password' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid admin or password' });

    const payload = {
      id: user._id,
      role: 'admin'
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });

    res.json({ message: 'Login successful', token });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/// ================= JWT AUTH =================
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

/// ================= GET ADMISSIONS =================
const Getnewadmission = async (req, res) => {
  try {
    const admission = await Admission.find().populate("studentId");
    res.json(admission);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const Getsupplyadmission = async (req, res) => {
  try {
    const supplyadmission = await Supplyadmission.find().populate("studentId");
    res.json(supplyadmission);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/// ================= ROLL SLIPS =================
const makefinalrollnumberslip = async (req, res) => {
  try {
    const studentId = new mongoose.Types.ObjectId(req.body.studentId); // ObjectId convert

    const finalslip = new Rollnumberslip({
      studentId: studentId,
      rollnumber: req.body.rollnumber,
      Subject1: req.body.Subject1,
      Subject2: req.body.Subject2,
      Subject3: req.body.Subject3,
      Subject4: req.body.Subject4
    });

    const response = await finalslip.save();
    res.status(201).json(response);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const makesupplyrollnumberslip = async (req, res) => {
  try {
    const supplyslip = new Supplyrollnumberslip({
      studentId: new mongoose.Types.ObjectId(req.body.studentId),
      rollnumber: req.body.rollnumber,
      Subject1: req.body.Subject1,
      Subject2: req.body.Subject2,
      Subject3: req.body.Subject3,
      Subject4: req.body.Subject4
    });

    const response = await supplyslip.save();
    res.status(201).json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/// ================= RESULTS =================
const makefinalresult = async (req, res) => {
  try {
    const finalresult = new Finalresult({
      studentId: new mongoose.Types.ObjectId(req.body.studentId),
      typeofapply: req.body.typeofapply,
      subjects: req.body.subjects, // array of subjects + marks
      total: req.body.total
    });

    const response = await finalresult.save();
    res.status(201).json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const makesupplyresult = async (req, res) => {
  try {
    const supplyresult = new Supplyresult({
      studentId: new mongoose.Types.ObjectId(req.body.studentId),
      typeofapply: req.body.typeofapply,
      subjects: req.body.subjects,
      total: req.body.total
    });

    const response = await supplyresult.save();
    res.status(201).json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/// ================= EXPORT =================
module.exports = {
  newadmin,
  login,
  authenticateToken,
  Getnewadmission,
  Getsupplyadmission,
  makefinalrollnumberslip,
  makesupplyrollnumberslip,
  makefinalresult,
  makesupplyresult
};
