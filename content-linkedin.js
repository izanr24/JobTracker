// content-linkedin.js

console.log("JobTracker: LinkedIn detector activado.");

// Evento click con fase capture para pillar el botón de enviar antes del modal destroy

document.addEventListener('click', (e) => {

    const btn = e.target.closest('button');
    if (!btn) return;

    const text = (btn.innerText || btn.getAttribute('aria-label') || '').toLowerCase();

    // LinkedIn suele usar "Solicitar", "Easy Apply", "Solicitud sencilla", "Enviar solicitud"
    // Para evitar duplicados en el proceso de solicitud múltiple,
    // capturaremos los botones más determinantes al final del formulario.

    if (text.includes('enviar') || text.includes('submit') || text.includes('candidatura')) {

        console.log("JobTracker: Click en Enviar Solicitud final detectado.");

        // En LinkedIn, el título de la oferta suele estar en un h1 o en el panel de detalles

        const titleEl = document.querySelector('h1') || document.querySelector('.job-details-jobs-unified-top-card__job-title');

        // La empresa suele estar cerca del título

        const companyEl = document.querySelector('.job-details-jobs-unified-top-card__company-name') || document.querySelector('.job-card-container__company-name');

        // A veces la URL es linkedin.com/jobs/view/12345/
        // O a veces es una busqueda con ?currentJobId=12345

        const url = window.location.href;

        let cleanUrl = url;

        try {

            const urlObj = new URL(url);
            const currentJobId = urlObj.searchParams.get('currentJobId');

            if (currentJobId) {

                cleanUrl = `https://www.linkedin.com/jobs/view/${currentJobId}/`;

            } else if (urlObj.pathname.includes('/jobs/view/')) {

                cleanUrl = urlObj.origin + urlObj.pathname;

            } else {

                cleanUrl = url.split('?')[0];

            }

        } catch (e) {

            cleanUrl = url.split('?')[0];

        }

        const job = {

            plataforma: 'linkedin',
            puesto: titleEl ? titleEl.innerText.trim() : 'Puesto LinkedIn',
            empresa: companyEl ? companyEl.innerText.trim() : 'Empresa Desconocida',
            enlace: cleanUrl || url

        };

        // Manda mensaje

        chrome.runtime.sendMessage({ action: 'save_job', job }, (response) => {

            if (chrome.runtime.lastError) {

                console.error("Error JobTracker:", chrome.runtime.lastError);

            }

        });

    }

}, true);
