// content-infojobs.js

console.log("JobTracker: InfoJobs detector activado.");

document.addEventListener('click', (e) => {

    // Buscar si el click fue en un botón de inscribirse o dentro d

    const btn = e.target.closest('button, a');
    if (!btn) return;

    const text = (btn.innerText || btn.getAttribute('aria-label') || '').toLowerCase();

    if (text.includes('inscribirme') || text.includes('CONFIRMA TU INSCRIPCIÓN') || text.includes('inscribirme en esta oferta') || text.includes('inscríbete') || text.includes('inscribirse') || text.includes('confirmar inscripción') || text.includes('enviar curr')) {

        console.log("JobTracker: Click en Inscribirme detectado.");

        // Intenta extraer datos usando los selectores más comunes de InfoJobs en 2024/2026

        const titleEl = document.querySelector('h1') || document.querySelector('.title') || document.querySelector('[id*="title"]');
        let empresaText = 'InfoJobs';

        const job = {

            plataforma: 'infojobs',
            puesto: titleEl ? titleEl.innerText.trim() : 'Puesto InfoJobs',
            empresa: empresaText,
            enlace: window.location.href.split('?')[0] // Limpiar parámetros extraídos de la URL

        };

        // Envia al "Cerebro"

        chrome.runtime.sendMessage({ action: 'save_job', job }, (response) => {

            if (chrome.runtime.lastError) {

                console.error("Error JobTracker:", chrome.runtime.lastError);

            } else {

                console.log("Respuesta Background:", response);

            }

        });

    }

}, true); // useCapture para detectarlo antes de que InfoJobs navegue
