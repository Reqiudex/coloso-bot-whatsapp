const { Buttons } = require('whatsapp-web.js');

let botEncendido = true; // Estado inicial del bot

// Enviar botones de encendido/apagado
async function enviarBotonesEncendidoApagado(client, numero) {
    const botones = new Buttons('Control de Bot', [{ body: 'Encender' }, { body: 'Apagar' }], 'Selecciona una opción:');
    await client.sendMessage(numero, botones);
}

// Manejar el estado del bot según los botones presionados
function manejarEstado(mensaje) {
    if (mensaje === 'Encender') {
        botEncendido = true;
        return 'El bot ha sido encendido.';
    } else if (mensaje === 'Apagar') {
        botEncendido = false;
        return 'El bot ha sido apagado.';
    }
    return null;
}

// Devolver el estado actual del bot
function botEncendido() {
    return botEncendido;
}

module.exports = { enviarBotonesEncendidoApagado, manejarEstado, botEncendido };
