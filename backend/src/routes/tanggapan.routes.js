const router = require('express').Router();
const { authMiddleware } = require('../middlewares/auth.middleware');
const { createTanggapan, getByLaporan } = require('../controllers/tanggapan.controller');

router.post('/', authMiddleware, createTanggapan);
router.get('/:laporanId', authMiddleware, getByLaporan);

module.exports = router;
