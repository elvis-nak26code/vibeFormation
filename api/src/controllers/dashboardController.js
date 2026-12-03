const asyncHandler = require('../utils/asyncHandler');
const { getVisitStats, getRegistrationStats, getPublicStats } = require('../services/analyticsService');

exports.dashboard = asyncHandler(async (req, res) => {
  const [visits, registrations] = await Promise.all([getVisitStats(30), getRegistrationStats(30)]);
  res.json({ visits, registrations });
});

exports.analytics = asyncHandler(async (req, res) => {
  const days = Math.min(Math.max(parseInt(req.query.days || '30', 10), 1), 365);
  const visits = await getVisitStats(days);
  res.json(visits);
});

exports.publicStats = asyncHandler(async (req, res) => {
  const stats = await getPublicStats();
  res.json(stats);
});
