const express = require("express");
const cors = require("cors");
// const path = require("path");
const botRoutes = require('./routes/botRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// API Routes
app.use('/api', botRoutes);

// Serve frontend
// app.use(express.static(path.join(__dirname, "public")));

const PORT = 8080;
const HOST = 'localhost';
app.listen(PORT, () => {
    console.log(`Server running on http://${HOST}:${PORT}`);
});
