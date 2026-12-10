const env = require('./config/env');
const app = require('./app');

app.listen(env.port, () => {
  console.log(`SEFTECH API server running on http://localhost:${env.port}`);
});
