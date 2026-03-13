# Desplegar "El Escuchante" en Vercel

## Paso 1: Preparar el proyecto

El proyecto ya está configurado. Solo necesitas:

1. Crear una cuenta en [Vercel](https://vercel.com) (gratis)
2. Conectar tu cuenta de GitHub/GitLab o subir el proyecto manualmente

## Paso 2: Configurar variables de entorno

En el dashboard de Vercel, ve a **Settings > Environment Variables** y agrega:

```
OPENAI_API_KEY=tu_api_key_aqui
```

## Paso 3: Deploy

Haz clic en **Deploy** y espera unos minutos.

Tu app estará disponible en: `https://tu-proyecto.vercel.app`

---

# Incrustar (Embed) en tu página web

## Opción 1: Iframe (Más fácil)

```html
<iframe 
  src="https://tu-proyecto.vercel.app" 
  width="100%" 
  height="600px" 
  frameborder="0"
  style="border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
</iframe>
```

## Opción 2: Widget flotante (Tipo chatbot)

```html
<!-- Botón flotante -->
<button id="chat-toggle" style="
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #0ea5e9;
  color: white;
  border: none;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  z-index: 9999;
">
  💬
</button>

<!-- Ventana del chat -->
<div id="chat-widget" style="
  position: fixed;
  bottom: 90px;
  right: 20px;
  width: 380px;
  height: 600px;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0,0,0,0.2);
  display: none;
  z-index: 9998;
">
  <iframe 
    src="https://tu-proyecto.vercel.app" 
    width="100%" 
    height="100%" 
    frameborder="0">
  </iframe>
</div>

<script>
  const toggle = document.getElementById('chat-toggle');
  const widget = document.getElementById('chat-widget');
  
  toggle.addEventListener('click', () => {
    widget.style.display = widget.style.display === 'none' ? 'block' : 'none';
  });
</script>
```

## Opción 3: Script embebido (Avanzado)

Crea un archivo `embed.js` que los usuarios puedan incluir:

```javascript
// embed.js
(function() {
  const CHAT_URL = 'https://tu-proyecto.vercel.app';
  
  // Crear contenedor
  const container = document.createElement('div');
  container.id = 'escuchante-chat';
  container.innerHTML = `
    <iframe src="${CHAT_URL}" 
      style="width:100%;height:100%;border:none;border-radius:12px;">
    </iframe>
  `;
  
  // Insertar donde el usuario puso el div
  const target = document.getElementById('escuchante-container');
  if (target) {
    target.appendChild(container);
  }
})();
```

Y el usuario lo usa así:

```html
<div id="escuchante-container" style="width:100%;height:600px;"></div>
<script src="https://tu-proyecto.vercel.app/embed.js"></script>
```

---

# Personalizar el dominio

## Usar dominio propio

1. En Vercel, ve a **Settings > Domains**
2. Agrega tu dominio (ej: `chat.tusitio.com`)
3. Configura los DNS según las instrucciones de Vercel

## Personalizar apariencia

Para que el embed se vea mejor en tu sitio, puedes pasar parámetros por URL:

```html
<iframe src="https://tu-proyecto.vercel.app?theme=dark&header=false">
```

Y modificar el código para leer estos parámetros.
