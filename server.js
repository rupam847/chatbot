const express = require("express");
const cors = require("cors");
// const path = require("path");
const app = express();
const PORT = 3000;
const HOST = 'localhost';
const botRoutes = require('./src/routes/botRoutes');

app.use(cors());
app.use(express.json());

// API Routes
app.use('/api', botRoutes);

// Serve frontend
// app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, () => {
    console.log(`Server running on http://${HOST}:${PORT}`);
});

process.on('uncaughtException', (err) => {
    console.error('Uncaught exception:', err);
    process.exit(1);  // Force the process to exit after logging the error
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('Unhandled rejection:', reason);
    process.exit(1);  // Force the process to exit after logging the error
});