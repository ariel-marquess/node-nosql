const express = require('express');
const connection = require('./config/db');
const routes = require('./routes/userRoutes');
const app = express();
const port = 3000;

connection().then();
app.use(express.json());
app.use('/users', routes);

app.listen(port, () => console.log(`Servidor em execução em: http://localhost:${port}`));