require('dotenv').config();

function loadEnv() {
  return {
    port: process.env.PORT || 3000,
    cvParserUrl: process.env.CV_PARSER_URL || 'http://localhost:8000'
  };
}

module.exports = { loadEnv };
