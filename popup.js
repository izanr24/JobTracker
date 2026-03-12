document.addEventListener('DOMContentLoaded', async () => {
    const jobList = document.getElementById('lista-trabajos');
    const searchInput = document.getElementById('search-input');
    const statusFilter = document.getElementById('status-filter');
    const platformFilter = document.getElementById('filtro-plataforma');
    const dateFilter = document.getElementById('filtro-fecha');
    const totalJobs = document.getElementById('total-jobs');
    const btnExport = document.getElementById('btn-export');

    let allJobs = [];

    // Función para cargar empleos

    const loadJobs = async () => {

        allJobs = await window.StorageService.getJobs();
        renderJobs();

    };

    // Función para verificar si una fecha cumple el filtro

    const matchDateFilter = (jobDateStr, filterVal) => {

        if (filterVal === 'all') return true;

        const jobDate = new Date(jobDateStr);
        const now = new Date();
        const diffTime = Math.abs(now - jobDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (filterVal === 'today') return diffDays <= 1;
        if (filterVal === 'week') return diffDays <= 7;
        if (filterVal === 'month') return diffDays <= 30;

        return true;
    };

    // Función para pintar empleos

    const renderJobs = () => {

        const searchTerm = searchInput.value.toLowerCase();
        const statusVal = statusFilter.value;
        const platformVal = platformFilter.value;
        const dateVal = dateFilter.value;

        const filtered = allJobs.filter(job => {

            const matchSearch = (job.empresa || '').toLowerCase().includes(searchTerm) || (job.puesto || '').toLowerCase().includes(searchTerm);
            const matchStatus = statusVal === 'all' || job.estado === statusVal;
            const matchPlatform = platformVal === 'all' || job.plataforma === platformVal;
            const matchDate = matchDateFilter(job.fechaHora, dateVal);

            return matchSearch && matchStatus && matchPlatform && matchDate;

        });

        totalJobs.textContent = `${filtered.length} guardadas`;

        if (filtered.length === 0) {

            if (allJobs.length === 0) {

                jobList.innerHTML = `<div class="estado-vacio"> <p> No tienes ofertas guardadas aún. </p> <span>Solicita ofertas en InfoJobs o LinkedIn para verlas aquí.</span> </div>`;

            } else {

                jobList.innerHTML = `<div class="estado-vacio"> <p>No hay coincidencias para tu búsqueda.</p> </div>`;

            }

            return;

        }

        jobList.innerHTML = '';

        filtered.forEach(job => {

            const card = document.createElement('div');
            card.className = 'tarjeta-trabajo';

            const dateStr = new Date(job.fechaHora).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });

            let platformBadge = '';

            if (job.plataforma === 'linkedin') {

                platformBadge = `<span class="icono-plataforma linkedin"> in </span>`;

            } else if (job.plataforma === 'infojobs') {

                platformBadge = `<span class="icono-plataforma infojobs"> ij </span>`;

            }

            card.innerHTML = `

        <div class="cabecera-trabajo">

          <div>

            <div class="titulo-trabajo"> ${job.puesto} ${platformBadge} </div>
            <div class="empresa-trabajo"> ${job.empresa} </div>

          </div>

          <div class="cabecera-trabajo-derecha">

            <div class="fecha-trabajo"> ${dateStr} </div>
            <button class="btn-delete" data-id="${job.id}" title="Eliminar oferta"> 🗑️ </button>

          </div>

        </div>

        <div class="acciones-trabajo">

           <button class="btn-status ${job.estado === 'inscrito' ? 'active-inscrito' : ''}" data-id="${job.id}" data-status="inscrito">Inscrito</button>
           <button class="btn-status ${job.estado === 'avanzando' ? 'active-avanzando' : ''}" data-id="${job.id}" data-status="avanzando">Avanzando</button>
           <button class="btn-status ${job.estado === 'entrevista' ? 'active-entrevista' : ''}" data-id="${job.id}" data-status="entrevista">Entrevista</button>
           <button class="btn-status ${job.estado === 'descartado' ? 'active-descartado' : ''}" data-id="${job.id}" data-status="descartado">Descartado</button>
           <a href="${job.enlace}" target="_blank" class="enlace-trabajo"> Ver Oferta </a>

        </div>
      `;
            jobList.appendChild(card);

        });

        // Eventos a botones de estado

        const statusButtons = jobList.querySelectorAll('.btn-status');

        statusButtons.forEach(btn => {

            btn.addEventListener('click', async (e) => {

                const id = e.target.getAttribute('data-id');
                const newStatus = e.target.getAttribute('data-status');
                await window.StorageService.updateJobStatus(id, newStatus);
                loadJobs();

            });

        });

        // Eventos a botones de eliminar

        const deleteButtons = jobList.querySelectorAll('.btn-delete');

        deleteButtons.forEach(btn => {

            btn.addEventListener('click', async (e) => {

                if (confirm("¿Seguro que quieres eliminar esta oferta?")) {

                    const id = e.target.getAttribute('data-id');
                    await window.StorageService.deleteJob(id);
                    loadJobs();

                }

            });

        });

    };

    searchInput.addEventListener('input', renderJobs);
    statusFilter.addEventListener('change', renderJobs);
    platformFilter.addEventListener('change', renderJobs);
    dateFilter.addEventListener('change', renderJobs);

    btnExport.addEventListener('click', () => { window.StorageService.exportCSV(); });

    loadJobs();

});
