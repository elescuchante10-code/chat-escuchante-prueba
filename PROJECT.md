# El Escuchante - Resumen del Proyecto

> **Fecha:** 12 de marzo de 2026  
> **Estado:** Funcionando en local, listo para deploy

---

## 🎯 Qué es este proyecto

Chat de acompañamiento filosófico con AI, inspirado en el estilo terapéutico de Stephen Grosz (escucha profunda, sin juzgar, presencia tranquila).

---

## ✅ Qué está funcionando

### Backend
- [x] API de chat conectada a **OpenAI GPT-4o-mini**
- [x] Sistema de streaming de respuestas (SSE)
- [x] Prompt optimizado con tono terapéutico (estilo Grosz)
- [x] Headers configurados para permitir embed en iframes

### Frontend
- [x] Interfaz de chat limpia y minimalista
- [x] Indicador de escritura (loading dots)
- [x] Scroll automático al final
- [x] Mensajes del usuario (derecha) y del agente (izquierda)
- [x] Manejo de errores básico

### Configuración
- [x] `next.config.ts` configurado para producción
- [x] Variables de entorno en `.env.local` (API key de OpenAI)
- [x] Script de embed creado (`public/embed.js`)

---

## 📁 Estructura de archivos importantes

```
el-escuchante-chat/
├── src/
│   ├── app/
│   │   ├── api/chat/route.ts      # ← API del chat (prompt aquí)
│   │   ├── globals.css            # Estilos globales
│   │   ├── layout.tsx             # Layout principal
│   │   └── page.tsx               # Página principal
│   └── components/
│       ├── Chat.tsx               # Componente principal del chat
│       ├── ChatInput.tsx          # Input de mensajes
│       └── MessageList.tsx        # Lista de mensajes
├── public/
│   ├── embed.js                   # ← Script para embeber en sitios web
│   └── embed-example.html         # Ejemplo de uso del embed
├── .env.local                     # ← API keys (NO subir a git)
├── next.config.ts                 # Config de Next.js (headers para iframe)
├── DEPLOY.md                      # Guía de deploy en Vercel
└── PROJECT.md                     # ← Este archivo
```

---

## 🔑 Configuración actual

### Variables de entorno (`.env.local`)
```
OPENAI_API_KEY=tu_api_key_aqui
```

### Prompt del sistema (en `src/app/api/chat/route.ts`)
- Tono: Presencia terapéutica, estilo Stephen Grosz
- Sin muletillas (eliminados "a veces", "quizás", "podría ser")
- Reflexión conjunta en lugar de interrogación
- Silencio como respuesta válida
- Temperatura: 0.8

---

## 🚀 Cómo continuar mañana

### Paso 1: Levantar el servidor local
```bash
npm start
```
Acceder en: http://localhost:3000 o http://192.168.0.7:3000

### Paso 2: Probar el chat
1. Abrir el navegador en la URL
2. Escribir un mensaje de prueba
3. Verificar que responde con el tono correcto

### Paso 3: Deploy en Vercel (para URL pública)
Ver instrucciones detalladas en `DEPLOY.md`

Resumen rápido:
1. Crear cuenta en [vercel.com](https://vercel.com)
2. Subir proyecto a GitHub o arrastrar carpeta
3. Configurar variable de entorno `OPENAI_API_KEY`
4. Deploy
5. Obtener URL tipo: `https://el-escuchante.vercel.app`

### Paso 4: Embeber en página web
Opción A - Widget flotante:
```html
<script src="https://tu-app.vercel.app/embed.js"></script>
```

Opción B - Iframe directo:
```html
<iframe src="https://tu-app.vercel.app" width="100%" height="600px"></iframe>
```

---

## 🎨 Personalización pendiente (opcional)

- [ ] Cambiar modelo a GPT-4o (más potente, más caro)
- [ ] Ajustar temperatura si es necesario
- [ ] Personalizar colores del tema
- [ ] Agregar más filosofías al prompt
- [ ] Implementar historial de conversaciones

---

## ⚠️ Notas importantes

### API Key
- La API key de OpenAI está en `.env.local`
- **NO subir a GitHub** (ya está en `.gitignore`)
- Si se agota el crédito, hay que recargar en platform.openai.com

### Problemas conocidos
- Kimi/Moonshot no funcionó por restricción geográfica (403 Forbidden desde fuera de China)
- Solución actual: OpenAI (funciona perfecto)

### Mejoras recientes del prompt
- Eliminadas muletillas: "a veces", "quizás", "podría ser"
- Ahora responde con más presencia y reflexión conjunta
- Tono más personal y directo

---

## 📞 Recursos

- **Vercel Dashboard:** https://vercel.com/dashboard
- **OpenAI Platform:** https://platform.openai.com
- **Documentación Next.js:** https://nextjs.org/docs

---

## 💭 Última sesión

**Logros:**
- ✅ Conectado OpenAI (después de fallar con Kimi)
- ✅ Prompt optimizado con tono Grosz
- ✅ Eliminadas muletillas genéricas
- ✅ Servidor funcionando en local
- ✅ Creado script de embed para web

**Próximos pasos sugeridos:**
1. Deploy en Vercel para URL pública
2. Probar el embed en una página real
3. Compartir el link con usuarios de prueba

---

*Proyecto listo para continuar mañana.* 🌙
