function computeMatchScore(vacante, cvData) {
    const skillsVacante = (vacante.stackRequerido || []).map(s => s.toLowerCase());
    const skillsCv = (cvData.stack || []).map(s => s.toLowerCase());
  
    const matches = skillsVacante.filter(s => skillsCv.includes(s)).length;
    const skillScore = skillsVacante.length ? matches / skillsVacante.length : 0;
  
    const expVacante = vacante.experienciaMinima || 0;
    const expCv = cvData.experienciaTotal || 0;
    const expScore = expVacante ? Math.min(expCv / expVacante, 1) : 1;
  
    return Math.round(((skillScore * 0.7) + (expScore * 0.3)) * 100);
  }
  
  module.exports = { computeMatchScore };
  