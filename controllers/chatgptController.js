const openai = require('../config/openaiConfig');

let conversaciones = {}; // Para almacenar el historial de mensajes

async function enviarMensajeChatGPT(mensaje, numero) {
    try {
        if (!conversaciones[numero]) {
            conversaciones[numero] = [];
        }

        conversaciones[numero].push({ role: 'user', content: mensaje });

        const respuesta = await openai.chat.completions.create({
            model: 'gpt-4',
            messages: [
                { role: 'system', content: 'Eres un asistente AI que sigue los protocolos.' },
                ...conversaciones[numero].slice(-5) // Usar los últimos 5 mensajes
            ]
        });

        const respuestaBot = respuesta.choices[0].message.content;
        conversaciones[numero].push({ role: 'assistant', content: respuestaBot });
        return respuestaBot;
    } catch (error) {
        console.error('Error con ChatGPT:', error);
        return 'Lo siento, no pude procesar tu solicitud en este momento.';
    }
}

module.exports = { enviarMensajeChatGPT };
