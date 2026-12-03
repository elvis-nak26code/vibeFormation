const Visit = require('../models/Visit');
const Registration = require('../models/Registration');

const dayKey = (d) => d.toISOString().slice(0, 10);

async function getVisitStats(days = 30) {
  const since = new Date();
  since.setDate(since.getDate() - days + 1);
  since.setHours(0, 0, 0, 0);

  const [totalVisits, uniqueVisitorsAgg, daily, pages, sources] = await Promise.all([
    Visit.countDocuments(),
    Visit.distinct('anonymousId'),
    Visit.aggregate([
      { $match: { visitedAt: { $gte: since } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$visitedAt' } },
          visits: { $sum: 1 },
          uniques: { $addToSet: '$anonymousId' },
        },
      },
      { $project: { _id: 1, visits: 1, uniqueVisitors: { $size: '$uniques' } } },
      { $sort: { _id: 1 } },
    ]),
    Visit.aggregate([
      { $group: { _id: '$page', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]),
    Visit.aggregate([
      { $group: { _id: { $ifNull: ['$source', 'direct'] }, count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]),
  ]);

  return {
    totalVisits,
    uniqueVisitors: uniqueVisitorsAgg.length,
    daily: daily.map((d) => ({ date: d._id, visits: d.visits, uniqueVisitors: d.uniqueVisitors })),
    pages: pages.map((p) => ({ page: p._id, count: p.count })),
    sources: sources.map((s) => ({ source: s._id || 'direct', count: s.count })),
  };
}

async function getRegistrationStats(days = 30) {
  const since = new Date();
  since.setDate(since.getDate() - days + 1);
  since.setHours(0, 0, 0, 0);

  const [total, byStatus, byLevel, byTech, daily] = await Promise.all([
    Registration.countDocuments(),
    Registration.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Registration.aggregate([{ $group: { _id: '$programmingLevel', count: { $sum: 1 } } }]),
    Registration.aggregate([
      { $unwind: '$technologies' },
      { $group: { _id: '$technologies', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]),
    Registration.aggregate([
      { $match: { createdAt: { $gte: since } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]),
  ]);

  const statusMap = Object.fromEntries(byStatus.map((s) => [s._id, s.count]));
  return {
    total,
    new: statusMap.new || 0,
    contacted: statusMap.contacted || 0,
    confirmed: statusMap.confirmed || 0,
    rejected: statusMap.rejected || 0,
    byLevel: byLevel.map((l) => ({ level: l._id, count: l.count })),
    byTechnology: byTech.map((t) => ({ technology: t._id, count: t.count })),
    daily: daily.map((d) => ({ date: d._id, count: d.count })),
  };
}

async function getPublicStats() {
  const [reg, visits] = await Promise.all([
    Registration.countDocuments(),
    getVisitStats(30),
  ]);
  return {
    registrations: reg,
    totalVisits: visits.totalVisits,
    uniqueVisitors: visits.uniqueVisitors,
  };
}

module.exports = { getVisitStats, getRegistrationStats, getPublicStats };
