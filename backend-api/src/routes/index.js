const express = require('express');
const vacanciesRoutes = require('./vacancies.routes');

const router = express.Router();

router.use('/vacantes', vacanciesRoutes);

module.exports = router;
