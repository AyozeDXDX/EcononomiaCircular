# API Pública de Preguntas: Economía Circular

Bienvenido a la documentación de la API de Preguntas sobre Economía Circular. Este proyecto provee un servicio REST sencillo que devuelve un conjunto de preguntas y respuestas tipo test en formato JSON, ideal para ser integrado en juegos de preguntas, aplicaciones educativas o pruebas de concepto.

## Despliegue

La API se encuentra desplegada y accesible públicamente en la siguiente URL:

> **URL Base:** `https://econonomia-circular.vercel.app/api/questions`

## Características Técnicas

* **Tecnología:** Node.js y Express.
* **Acceso:** Público (CORS habilitado para cualquier origen).
* **Formato:** JSON.

## Cómo consumir la API

Puedes obtener las preguntas realizando una petición `GET` al endpoint principal.

### Ejemplo de uso (JavaScript / Fetch):

```javascript
fetch('https://econonomia-circular.vercel.app/api/questions')
  .then(response => response.json())
  .then(data => {
    console.log("Preguntas recibidas:", data);
  })
  .catch(error => console.error('Error al conectar con la API:', error));
