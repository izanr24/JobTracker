# Solicitudes de Ofertas (Job Tracker)

"Tu CRM personal para seguimiento automático de candidaturas en LinkedIn e InfoJobs."

Esta es una extensión para Google Chrome (y navegadores basados en Chromium) diseñada para hacer un seguimiento automático de todas las vacantes a las que aplicas en plataformas de empleo como LinkedIn e InfoJobs. Olvídate de llevar un registro manual en Excel; la extensión detecta automáticamente cuando te inscribes en una oferta y guarda los datos por ti.

## 🚀 Características Principales

*   **Detección Automática**: Captura el nombre del puesto, la empresa y el enlace de la oferta automáticamente al hacer clic en "Inscribirme" (InfoJobs) o "Enviar solicitud" (LinkedIn).
*   **Dashboard Integrado**: Visualiza el estado de todas tus candidaturas con un solo clic en el icono de la extensión.
*   **Gestión de Estados**: Puedes hacer seguimiento y filtrar el estado de tus candidaturas (Recién inscrito, Avanzando, Entrevista, Descartado).
*   **Filtros Avanzados**: Filtra rápidamente tu historial por plataforma, por estado o por fecha.
*   **Exportar a CSV**: Para aquellos que quieran llevar los datos a otras herramientas, puedes exportar toda tu lista de candidaturas en formato CSV con un botón.

## 🛠️ Instalación (Modo Desarrollador / Unpacked)

Deberás instalarla manualmente en modo desarrollador:

1. **Descarga el código**: Clona este repositorio con Git o descarga el código en un archivo ZIP y descomprímelo en tu ordenador en una carpeta.
2. **Abre las Extensiones de Chrome**: Abre Google Chrome y en la barra de direcciones escribe `chrome://extensions/` y presiona Enter.
3. **Activa el Modo Desarrollador**: En la esquina superior derecha de la pantalla, activa el interruptor que dice **"Modo desarrollador"** (Developer mode).
4. **Carga la extensión**: Haz clic en el botón superior izquierdo que dice **"Cargar descomprimida"** (Load unpacked).
5. **Selecciona la carpeta**: En el explorador de archivos, busca y selecciona la carpeta del proyecto (la misma en la que se encuentra el archivo `manifest.json`).
6. **¡Todo listo!** La extensión ya está activa. Te recomendamos fijarla (pin) en la barra del navegador para poder abrir su Dashboard rápidamente.

## ⚙️ ¿Cómo funciona internamente?

*   **Content Scripts**: Los scripts `content-linkedin.js` y `content-infojobs.js` se ejecutan exclusivamente en las páginas de InfoJobs y LinkedIn (*Manifest V3 host permissions*). Están a la escucha (event listeners) de los botones de confirmación de inscripción y extraen la información clave (título de la oferta, empresa y URL sin parámetros).
*   **Service Worker**: Una vez extraída la información, se envía a `background.js`, que gestiona la comunicación persistente y avisa al módulo de almacenamiento.
*   **Almacenamiento Local (StorageService)**: Usa la API `chrome.storage.local` para guardar tus postulaciones directamente en tu navegador. Tus datos son privados y no se envían a servidores externos.
*   **Popup / Dashboard**: Toda la interfaz final interactiva se controla en `popup.html`, su hoja de estilos `popup.css` y el script de la vista y exportación `popup.js`.

## 🤝 Soporte y Contacto

Si encuentras algún error (bug), oferta que no se guarda bien, o tienes alguna sugerencia de mejora, por favor, **abre una Issue** en este repositorio de GitHub o avísame directamente. ¡Toda ayuda para mejorar JobTracker es bienvenida!

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - siéntete libre de usarlo, modificarlo y compartirlo, manteniendo siempre el crédito al autor original.
