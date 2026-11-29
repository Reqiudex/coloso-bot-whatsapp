const { OpenAI } = require('openai');

// Inicializar OpenAI con la clave de la API
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

module.exports = openai;
