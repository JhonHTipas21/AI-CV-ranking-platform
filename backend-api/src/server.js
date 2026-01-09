const app = require('./app');
const { loadEnv } = require('./config/env');

const config = loadEnv();

app.listen(config.port, () => {
  console.log(`API escuchando en puerto ${config.port}`);
});
