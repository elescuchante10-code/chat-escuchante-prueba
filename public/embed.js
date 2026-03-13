/**
 * El Escuchante - Script de embed
 * 
 * Uso: 
 * 1. Incluye este script en tu página: <script src="https://tu-app.vercel.app/embed.js"></script>
 * 2. Agrega un div con id="escuchante-container" donde quieras el chat
 * 
 * O para widget flotante, el script detectará automáticamente y creará el botón flotante.
 */

(function() {
  'use strict';
  
  // Detectar la URL base automáticamente
  const SCRIPT_SRC = document.currentScript ? document.currentScript.src : '';
  const BASE_URL = SCRIPT_SRC.replace('/embed.js', '') || window.location.origin;
  
  // Configuración
  const config = {
    width: '380px',
    height: '600px',
    position: 'right', // 'right' o 'left'
    bottom: '20px',
    side: '20px',
    buttonColor: '#0ea5e9',
    buttonIcon: '💬',
    ...window.escuchanteConfig
  };
  
  // Crear estilos
  const styles = document.createElement('style');
  styles.textContent = `
    #escuchante-widget {
      position: fixed;
      bottom: ${config.bottom};
      ${config.position}: ${config.side};
      width: ${config.width};
      height: ${config.height};
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 10px 40px rgba(0,0,0,0.2);
      display: none;
      z-index: 9998;
      background: white;
    }
    #escuchante-widget.open {
      display: block;
      animation: escuchante-slide-in 0.3s ease-out;
    }
    #escuchante-widget iframe {
      width: 100%;
      height: 100%;
      border: none;
    }
    #escuchante-toggle {
      position: fixed;
      bottom: ${config.bottom};
      ${config.position}: ${config.side};
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: ${config.buttonColor};
      color: white;
      border: none;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 9999;
      font-size: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    #escuchante-toggle:hover {
      transform: scale(1.05);
      box-shadow: 0 6px 16px rgba(0,0,0,0.2);
    }
    #escuchante-toggle.active {
      transform: rotate(90deg);
    }
    @keyframes escuchante-slide-in {
      from {
        opacity: 0;
        transform: translateY(20px) scale(0.95);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
    @media (max-width: 480px) {
      #escuchante-widget {
        width: 100%;
        height: 100%;
        bottom: 0;
        right: 0;
        left: 0;
        border-radius: 0;
      }
      #escuchante-toggle {
        bottom: 20px;
        ${config.position}: 20px;
      }
    }
  `;
  document.head.appendChild(styles);
  
  // Crear widget
  const widget = document.createElement('div');
  widget.id = 'escuchante-widget';
  widget.innerHTML = `<iframe src="${BASE_URL}" title="El Escuchante"></iframe>`;
  document.body.appendChild(widget);
  
  // Crear botón toggle
  const toggle = document.createElement('button');
  toggle.id = 'escuchante-toggle';
  toggle.innerHTML = config.buttonIcon;
  toggle.setAttribute('aria-label', 'Abrir chat con El Escuchante');
  document.body.appendChild(toggle);
  
  // Event listeners
  let isOpen = false;
  
  toggle.addEventListener('click', () => {
    isOpen = !isOpen;
    if (isOpen) {
      widget.classList.add('open');
      toggle.classList.add('active');
      toggle.innerHTML = '✕';
    } else {
      widget.classList.remove('open');
      toggle.classList.remove('active');
      toggle.innerHTML = config.buttonIcon;
    }
  });
  
  // Cerrar al hacer click fuera
  document.addEventListener('click', (e) => {
    if (isOpen && !widget.contains(e.target) && !toggle.contains(e.target)) {
      toggle.click();
    }
  });
  
  console.log('🧠 El Escuchante cargado correctamente');
})();
