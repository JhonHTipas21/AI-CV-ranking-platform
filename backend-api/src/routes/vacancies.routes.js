const express = require('express');
const controller = require('../controllers/vacancies.controller');

const router = express.Router();

router.post('/', controller.createVacancy);
router.get('/', controller.listVacancies);
router.post('/:id/parse-cv', controller.parseCvAndMatch);

module.exports = router;
