const express = require('express');
const pkg = require('./package.json');

const app = express();

app.get('/', (req, res) => {
  res.json({ message: `Hello from ${pkg.name}`, version: pkg.version });
});

app.get('/health', (req, res) => res.send('OK'));

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`${pkg.name} listening on ${PORT}`);
  });
}

module.exports = app;
