const Admin = require('../models/Admin');
const asyncHandler = require('../utils/asyncHandler');
const { signToken } = require('../utils/jwt');

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email et mot de passe requis' });
  }
  const admin = await Admin.findOne({ email: email.toLowerCase() }).select('+password');
  if (!admin) return res.status(401).json({ message: 'Identifiants invalides' });
  const ok = await admin.comparePassword(password);
  if (!ok) return res.status(401).json({ message: 'Identifiants invalides' });
  const token = signToken({ id: admin._id, email: admin.email });
  res.json({
    token,
    admin: { id: admin._id, email: admin.email, name: admin.name },
  });
});

exports.me = asyncHandler(async (req, res) => {
  res.json({ admin: req.admin });
});

exports.updateProfile = asyncHandler(async (req, res) => {
  const { name, email } = req.body;
  if (name !== undefined) req.admin.name = name;
  if (email !== undefined) req.admin.email = email.toLowerCase();
  await req.admin.save();
  res.json({ admin: req.admin });
});

exports.changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    return res.status(400).json({ message: 'Champs requis manquants' });
  }
  if (String(newPassword).length < 8) {
    return res.status(400).json({ message: 'Le nouveau mot de passe doit contenir au moins 8 caractères' });
  }
  const admin = await Admin.findById(req.admin._id).select('+password');
  const ok = await admin.comparePassword(currentPassword);
  if (!ok) return res.status(400).json({ message: 'Mot de passe actuel incorrect' });
  admin.password = newPassword;
  await admin.save();
  res.json({ message: 'Mot de passe mis à jour' });
});
