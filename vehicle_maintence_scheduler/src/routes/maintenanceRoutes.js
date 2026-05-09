const express = require('express');

const router = express.Router();

const {
    optimizeMaintenance
} = require('../controllers/maintenanceController');

router.get('/optimize', optimizeMaintenance);

module.exports = router;