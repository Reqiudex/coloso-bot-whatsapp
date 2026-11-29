const archivoHandler = require('../utils/archivoHandler');

// Verificar si el mensaje es una solicitud de archivo
function esSolicitudArchivo(mensaje) {
    const keywords = ['catalogo', 'imagen'];
    return keywords.some(keyword => mensaje.toLowerCase().includes(keyword));
}

// Manejar la solicitud de archivos
async function manejarSolicitudArchivo(client, numero, mensaje) {
    if (mensaje.toLowerCase().includes('catalogo')) {
        await archivoHandler.enviarArchivo(client, numero, 'catalogo');
    } else if (mensaje.toLowerCase().includes('imagen')) {
        await archivoHandler.enviarArchivo(client, numero, 'imagen');
    }
}

module.exports = { esSolicitudArchivo, manejarSolicitudArchivo };
