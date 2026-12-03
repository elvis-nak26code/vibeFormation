const Registration = require('../models/Registration');
const asyncHandler = require('../utils/asyncHandler');

exports.create = asyncHandler(async (req, res) => {
  const existing = await Registration.findOne({ email: req.body.email.toLowerCase() });
  if (existing) {
    return res.status(409).json({ message: 'Une inscription avec cet email existe déjà.' });
  }
  const reg = await Registration.create({
    fullName: req.body.fullName,
    email: req.body.email,
    phone: req.body.phone,
    programmingLevel: req.body.programmingLevel,
    technologies: req.body.technologies || [],
    expectations: req.body.expectations,
    motivation: req.body.motivation,
    consent: true,
  });
  res.status(201).json({ message: 'Inscription enregistrée avec succès.', id: reg._id });
});

exports.list = asyncHandler(async (req, res) => {
  const page = Math.max(parseInt(req.query.page || '1', 10), 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit || '10', 10), 1), 100);
  const skip = (page - 1) * limit;
  const { status, search, sort = '-createdAt', level } = req.query;

  const filter = {};
  if (status) filter.status = status;
  if (level) filter.programmingLevel = level;
  if (search) {
    const rx = new RegExp(search, 'i');
    filter.$or = [{ fullName: rx }, { email: rx }, { phone: rx }];
  }

  const [items, total] = await Promise.all([
    Registration.find(filter).sort(sort).skip(skip).limit(limit),
    Registration.countDocuments(filter),
  ]);

  res.json({
    items,
    total,
    page,
    pages: Math.ceil(total / limit) || 1,
  });
});

exports.getOne = asyncHandler(async (req, res) => {
  const item = await Registration.findById(req.params.id);
  if (!item) return res.status(404).json({ message: 'Inscription introuvable' });
  res.json(item);
});

exports.update = asyncHandler(async (req, res) => {
  const allowed = ['status', 'fullName', 'phone', 'programmingLevel', 'technologies', 'expectations', 'motivation'];
  const updates = {};
  for (const k of allowed) if (req.body[k] !== undefined) updates[k] = req.body[k];
  const item = await Registration.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
  if (!item) return res.status(404).json({ message: 'Inscription introuvable' });
  res.json(item);
});

exports.remove = asyncHandler(async (req, res) => {
  const item = await Registration.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: 'Inscription introuvable' });
  res.json({ message: 'Inscription supprimée' });
});

exports.exportCsv = asyncHandler(async (req, res) => {
  const items = await Registration.find().sort('-createdAt');
  const header = ['Nom', 'Email', 'Téléphone', 'Niveau', 'Technologies', 'Statut', 'Date'];
  const escape = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const rows = items.map((r) => [
    r.fullName,
    r.email,
    r.phone,
    r.programmingLevel,
    (r.technologies || []).join('; '),
    r.status,
    r.createdAt ? r.createdAt.toISOString() : '',
  ]);
  const csv = [header, ...rows].map((row) => row.map(escape).join(',')).join('\n');
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="inscriptions.csv"');
  res.send('\ufeff' + csv);
});
