const express = require('express');
const router = express.Router();

const {
  addstudent,
  login,
  authenticateToken,
  applyfinal,
  applysupply,
  Getfinalslip,
  Getsupplyslip,
  Getfinalresult,
  Getsupplyresult
} = require('../../controllers/studentController');



router.post('/register', addstudent);
router.post('/login', login);



router.post('/finalrollnumberslip', authenticateToken, applyfinal);
router.post('/supplyrollnumberslip', authenticateToken, applysupply);



router.get('/finalrollnumberslip', authenticateToken, Getfinalslip);
router.get('/supplyrollnumberslip', authenticateToken, Getsupplyslip);

router.get('/finalresult', authenticateToken, Getfinalresult);
router.get('/supplyresult', authenticateToken, Getsupplyresult);

module.exports = router;
