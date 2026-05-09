require("dotenv").config();
const express = require('express')
const maintenanceRoutes = require('./routes/maintenanceRoutes');

const app = express()

app.use(express.json())
app.use('/api/maintenance', maintenanceRoutes);


module.exports = app;