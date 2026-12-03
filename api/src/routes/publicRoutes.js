const express = require('express');
const router = express.Router();
const registrationController = require('../controllers/registrationController');
const visitController = require('../controllers/visitController');
const dashboardController = require('../controllers/dashboardController');
const validate = require('../middlewares/validate');
const { createRegistrationRules } = require('../validators/registrationValidator');

router.post('/registrations', createRegistrationRules, validate, registrationController.create);
router.post('/visits', visitController.track);
router.get('/public/stats', dashboardController.publicStats);

module.exports = router;
