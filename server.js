const express = require('express');
const cors = require('cors');
const QUESTIONS = require('./questions.json');

const app = express();
const port = process.env.PORT || 3000;

// Middleware: Habilita CORS para permitir peticiones de cualquier origen
app.use(cors());

// Endpoint: Ruta GET que devuelve las preguntas en formato JSON
app.get('/api/questions', (req, res) => {
    res.json(QUESTIONS);
});

// Iniciar el servidor
app.listen(port, () => {
    console.log(`API escuchando en puerto ${port}`);
});

module.exports = app;