const { body } = require('express-validator');

const levels = ['beginner', 'some', 'intermediate', 'advanced'];

exports.createRegistrationRules = [
  body('fullName').trim().notEmpty().withMessage('Nom complet requis').isLength({ max: 120 }),
  body('email').trim().notEmpty().withMessage('Email requis').isEmail().withMessage('Email invalide').normalizeEmail(),
  body('phone').trim().notEmpty().withMessage('Téléphone requis').isLength({ min: 8, max: 40 }).withMessage('Téléphone invalide'),
  body('programmingLevel').isIn(levels).withMessage('Niveau invalide'),
  body('technologies').isArray().withMessage('Technologies invalides'),
  body('technologies.*').isString().trim().isLength({ max: 50 }),
  body('expectations').trim().notEmpty().withMessage('Attentes requises').isLength({ max: 2000 }),
  body('motivation').trim().notEmpty().withMessage('Motivation requise').isLength({ max: 2000 }),
  body('consent').isBoolean().custom((v) => v === true).withMessage('Consentement requis'),
];
