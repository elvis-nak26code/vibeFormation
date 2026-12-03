const Visit = require('../models/Visit');
const asyncHandler = require('../utils/asyncHandler');

exports.track = asyncHandler(async (req, res) => {
  const { anonymousId, sessionId, page, source } = req.body;
  if (!anonymousId || !page) {
    return res.status(400).json({ message: 'anonymousId et page requis' });
  }
  // avoid counting duplicate page view for same anonymous+page in a short window? keep simple:
  // count as visit but we can dedupe unique visitors by distinct anonymousId in analytics.
  await Visit.create({
    anonymousId: String(anonymousId).slice(0, 100),
    sessionId: sessionId ? String(sessionId).slice(0, 100) : undefined,
    page: String(page).slice(0, 200),
    source: source ? String(source).slice(0, 300) : 'direct',
    visitedAt: new Date(),
  });
  res.status(201).json({ ok: true });
});
