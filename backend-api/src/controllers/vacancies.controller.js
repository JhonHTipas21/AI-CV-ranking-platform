const axios = require('axios');
const { loadEnv } = require('../config/env');
const vacanciesService = require('../services/vacancies.service');
const { computeMatchScore } = require('../services/matching.service');

const config = loadEnv();

async function createVacancy(req, res, next) {
  try {
    const vacante = vacanciesService.createVacancy(req.body);
    res.status(201).json(vacante);
  } catch (err) {
    next(err);
  }
}

async function listVacancies(req, res, next) {
  try {
    res.json(vacanciesService.getAllVacancies());
  } catch (err) {
    next(err);
  }
}

async function parseCvAndMatch(req, res, next) {
  try {
    const { id } = req.params;
    const vacante = vacanciesService.getVacancyById(id);
    if (!vacante) return res.status(404).json({ error: 'Vacante no encontrada' });

    const { cvTexto } = req.body;
    if (!cvTexto) return res.status(400).json({ error: 'cvTexto es requerido' });

    const response = await axios.post(`${config.cvParserUrl}/api/analyze`, { text: cvTexto });

    const cvData = response.data;
    const matchScore = computeMatchScore(vacante, cvData);

    res.json({ vacante, cvAnalizado: cvData, matchScore });
  } catch (err) {
    next(err);
  }
}

module.exports = { createVacancy, listVacancies, parseCvAndMatch };
