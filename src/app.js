const express = require('express');
const cors = require('cors');
const botRoutes = require('./routes/botRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', botRoutes);

module.exports = app;