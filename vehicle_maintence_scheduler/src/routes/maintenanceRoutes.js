const express = require('express');
const Log = require('../../../logging_middleware/log')

const router = express.Router();

const {
    optimizeMaintenance
} = require('../controllers/maintenanceController');

router.get('/optimize', (req, res, next) => {
    Log("backend", "info", "route", "GET /optimize called");
    next();
}, optimizeMaintenance);

module.exports = router;