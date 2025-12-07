const db = require('../config/db');

exports.createReport = async (req, res, next) => {
  try {
    const { judul, deskripsi, lokasi } = req.body;
    if (!judul || !deskripsi) return res.status(400).json({ message: 'Missing fields' });
    const [id] = await db('reports').insert({
      user_id: req.user.id,
      judul, deskripsi, lokasi
    });
    const report = await db('reports').where({ id }).first();
    res.status(201).json(report);
  } catch (err) { next(err); }
};

exports.getMyReports = async (req, res, next) => {
  try {
    const rows = await db('reports').where({ user_id: req.user.id }).orderBy('created_at', 'desc');
    res.json(rows);
  } catch (err) { next(err); }
};

exports.getStats = async (req, res, next) => {
  try {
    const counts = await db('reports')
      .select('status')
      .count('* as count')
      .where({ user_id: req.user.id })
      .groupBy('status');
    res.json(counts);
  } catch (err) { next(err); }
};
