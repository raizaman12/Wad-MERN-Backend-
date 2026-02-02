const express = require('express');
const router = express.Router();

const {
  newadmin,
  login,
  authenticateToken,
  Getnewadmission,
  makefinalrollnumberslip,
  makesupplyrollnumberslip,
  makefinalresult,
  makesupplyresult
} = require('../../controllers/adminController');

// routes
router.post('/newadmin', newadmin);
router.post('/login', login);

/* Protected */
router.get("/getadmissionreq",authenticateToken,Getnewadmission);

('/finalrollnumberslip', authenticateToken, makefinalrollnumberslip);
router.post('/finalrollnumberslip', authenticateToken, makefinalrollnumberslip);
router.post('/supplyrollnumberslip', authenticateToken, makesupplyrollnumberslip);
router.post('/finalresult', authenticateToken, makefinalresult);
router.post('/supplyresult', authenticateToken, makesupplyresult);

module.exports = router;
