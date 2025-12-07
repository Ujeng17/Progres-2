const db = require('../config/db');

exports.createTanggapan = async (req, res, next) => {
  try {
    const { laporan_id, tanggapan } = req.body;
    if (!laporan_id || !tanggapan) return res.status(400).json({ message: 'Missing fields' });
    const [id] = await db('tanggapan').insert({
      laporan_id, petugas_id: req.user.id, tanggapan
    });
    const row = await db('tanggapan').where({ id }).first();
    res.status(201).json(row);
  } catch (err) { next(err); }
};

exports.getByLaporan = async (req, res, next) => {
  try {
    const laporanId = req.params.laporanId;
    const rows = await db('tanggapan').where({ laporan_id: laporanId }).orderBy('created_at','asc');
    res.json(rows);
  } catch (err) { next(err); }
};
