const vacancies = [];

function createVacancy(data) {
  const id = vacancies.length + 1;
  const vacante = {
    id,
    titulo: data.titulo,
    stackRequerido: data.stackRequerido || [],
    experienciaMinima: data.experienciaMinima || 0
  };
  vacancies.push(vacante);
  return vacante;
}

function getAllVacancies() {
  return vacancies;
}

function getVacancyById(id) {
  return vacancies.find(v => v.id === Number(id)) || null;
}

module.exports = {
  createVacancy,
  getAllVacancies,
  getVacancyById
};
