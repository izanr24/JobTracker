
importScripts('StorageService.js');

// Escucha los mensajes de los content scripts

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

    if (request.action === 'save_job') {

        self.StorageService.addJob(request.job).then(savedJob => {

            chrome.notifications.create({

                type: 'basic',
                iconUrl: 'icons/icon128.png',
                title: '¡Oferta Guardada!',
                message: `${request.job.puesto}\nen ${request.job.empresa}\n(${request.job.plataforma})`

            });

            // Responde al script de contenido

            sendResponse({ status: 'success', job: savedJob });

        }).catch(err => {

            console.error("Error guardando trabajo:", err);
            sendResponse({ status: 'error', message: err.toString() });

        });

        return true; // Importante para que sendResponse sea asincrono

    }

});
