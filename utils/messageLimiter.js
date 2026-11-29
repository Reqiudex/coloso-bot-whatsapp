const limiteMensajes = 25;
let contadorMensajes = {}; // Contador de mensajes por número

function verificarLimite(numero) {
    if (!contadorMensajes[numero]) {
        contadorMensajes[numero] = 0;
    }

    if (contadorMensajes[numero] >= limiteMensajes) {
        return false;
    }

    contadorMensajes[numero]++;
    return true;
}

// Resetear el contador cada 24 horas
setInterval(() => {
    contadorMensajes = {};
}, 24 * 60 * 60 * 1000); // Cada 24 horas

module.exports = { verificarLimite };
