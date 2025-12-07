const router = require('express').Router();
const { authMiddleware } = require('../middlewares/auth.middleware');
const { createReport, getMyReports, getStats } = require('../controllers/reports.controller');

router.post('/', authMiddleware, createReport);
router.get('/my', authMiddleware, getMyReports);
router.get('/stats', authMiddleware, getStats);

module.exports = router;
