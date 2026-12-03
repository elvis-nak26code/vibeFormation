const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth');
const authController = require('../controllers/authController');
const registrationController = require('../controllers/registrationController');
const dashboardController = require('../controllers/dashboardController');

// auth
router.post('/auth/login', authController.login);
router.get('/auth/me', auth, authController.me);
router.patch('/auth/profile', auth, authController.updateProfile);
router.patch('/auth/password', auth, authController.changePassword);

// dashboard & analytics
router.get('/dashboard', auth, dashboardController.dashboard);
router.get('/analytics', auth, dashboardController.analytics);

// registrations
router.get('/registrations/export/csv', auth, registrationController.exportCsv);
router.get('/registrations', auth, registrationController.list);
router.get('/registrations/:id', auth, registrationController.getOne);
router.patch('/registrations/:id', auth, registrationController.update);
router.delete('/registrations/:id', auth, registrationController.remove);

module.exports = router;
