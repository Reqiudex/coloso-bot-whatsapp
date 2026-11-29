# Coloso — Bot de WhatsApp con ChatGPT

> **Proyecto terminado y archivado.** Se usó en producción y ya no recibe actualizaciones. La librería `whatsapp-web.js` dejó de ser viable (los números que la usan son bloqueados por WhatsApp), así que queda como muestra de trabajo.

Bot que atiende chats de WhatsApp y responde con ChatGPT, manteniendo el contexto de cada conversación.

## Qué hace
- Conexión a WhatsApp Web con sesión persistente (QR en la terminal la primera vez).
- Respuestas con OpenAI (GPT-4) usando los últimos 5 mensajes de cada número como contexto.
- Límite de 25 mensajes diarios por número para controlar el costo.
- Envío de archivos (catálogo, imágenes) cuando el cliente los pide.
- Encendido y apagado del bot desde WhatsApp por el administrador, con botones.

## Estructura
```
index.js                      flujo principal de mensajes
config/openaiConfig.js        cliente de OpenAI
controllers/chatgptController.js   conversación con ChatGPT
controllers/messageController.js   pedidos de archivos
controllers/botController.js       encendido / apagado
utils/messageLimiter.js       límite diario por número
```

## Cómo se ejecutaba
1. `npm install`
2. Definir las variables de `config/.env.example` en el entorno (`OPENAI_API_KEY`, `NUMERO_ADMIN`, `CLAVE_CONTROL`).
3. `node index.js` y escanear el QR con WhatsApp.

Tecnologías: Node.js, whatsapp-web.js, OpenAI API.
