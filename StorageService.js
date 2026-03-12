
class StorageService {

    /* Obtiene todos los trabajos guardados */

    static async getJobs() {

        return new Promise((resolve) => {

            chrome.storage.local.get({ jobs: [] }, (result) => {

                resolve(result.jobs);

            });

        });

    }

    /* Guarda un nuevo trabajo */

    static async addJob(job) {

        const jobs = await this.getJobs();

        const newJob = {

            id: Date.now().toString(),
            ...job,
            fechaHora: new Date().toISOString(),
            estado: 'inscrito' // default status

        };

        jobs.unshift(newJob); // Añadir al principio

        return new Promise((resolve) => {

            chrome.storage.local.set({ jobs }, () => resolve(newJob));

        });

    }

    /* Actualiza el estado de un trabajo */

    static async updateJobStatus(id, newStatus) {

        const jobs = await this.getJobs();
        const index = jobs.findIndex(j => j.id === id);

        if (index !== -1) {

            jobs[index].estado = newStatus;

            return new Promise((resolve) => {

                chrome.storage.local.set({ jobs }, () => resolve(true));

            });

        }
        return false;

    }

    /* Elimina un trabajo por ID */

    static async deleteJob(id) {

        let jobs = await this.getJobs();
        const initialLength = jobs.length;
        jobs = jobs.filter(j => j.id !== id);

        if (jobs.length !== initialLength) {

            return new Promise((resolve) => {

                chrome.storage.local.set({ jobs }, () => resolve(true));

            });

        }
        return false;

    }

    /* Exporta a CSV */

    static async exportCSV() {

        const jobs = await this.getJobs();
        if (jobs.length === 0) return;

        const headers = ['ID', 'Empresa', 'Puesto', 'Plataforma', 'Estado', 'Fecha', 'Enlace'];
        const rows = jobs.map(j => [

            j.id,
            `"${j.empresa}"`,
            `"${j.puesto}"`,
            j.plataforma,
            j.estado,
            new Date(j.fechaHora).toLocaleString(),
            j.enlace

        ]);

        const csvContent = "data:text/csv;charset=utf-8," + headers.join(",") + "\n" + rows.map(e => e.join(",")).join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "mis_candidaturas.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

    }

}

// Hacerlo global para poder usarlo en popup.js, background y content scripts

const globalScope = typeof window !== 'undefined' ? window : self;
globalScope.StorageService = StorageService;
