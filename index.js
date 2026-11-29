const qrcode = require('qrcode-terminal');
const { Client, LocalAuth, Buttons } = require('whatsapp-web.js');
const chatgptController = require('./controllers/chatgptController');
const messageController = require('./controllers/messageController');
const botController = require('./controllers/botController');
const messageLimiter = require('./utils/messageLimiter');

// Inicializar cliente de WhatsApp con autenticación persistente
const client = new Client({
    authStrategy: new LocalAuth(),
});

// Mostrar el QR para escanear con WhatsApp
client.on('qr', (qr) => {
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('¡Cliente listo para enviar mensajes!');
});

// Escuchar mensajes entrantes
client.on('message', async (message) => {
    const numero = message.from;
    const mensaje = message.body;

    // Si el bot está apagado, no responde
    if (!botController.botEncendido()) return;

    // Verificar si es un mensaje para encender/apagar
    if (mensaje === process.env.CLAVE_CONTROL && numero === process.env.NUMERO_ADMIN) {
        await botController.enviarBotonesEncendidoApagado(client, numero);
        return;
    }

    // Manejar el estado del bot (encender/apagar)
    const respuestaEstado = botController.manejarEstado(mensaje);
    if (respuestaEstado) {
        await client.sendMessage(numero, respuestaEstado);
        return;
    }

    // Verificar límite de mensajes
    if (!messageLimiter.verificarLimite(numero)) {
        await client.sendMessage(numero, 'Has alcanzado el límite de mensajes diarios.');
        return;
    }

    // Manejar solicitudes de archivos (PDFs, imágenes, etc.)
    if (messageController.esSolicitudArchivo(mensaje)) {
        await messageController.manejarSolicitudArchivo(client, numero, mensaje);
        return;
    }

    // Enviar mensaje a ChatGPT y obtener respuesta
    const respuestaChatGPT = await chatgptController.enviarMensajeChatGPT(mensaje, numero);
    await message.reply(respuestaChatGPT);
});

client.initialize();
