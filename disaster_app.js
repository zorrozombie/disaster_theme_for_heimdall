window.addEventListener('DOMContentLoaded', () => {

    /* Eliminar elementos que entorpecen*/
    const oldSearch = document.querySelector('.searchform');
    if (oldSearch) oldSearch.remove();

    const item_containers = document.querySelectorAll('.item-container');
    item_containers.forEach(container => {
        container.classList.add('col-5', 'col-md-2', 'm-3', 'm-md-4');
    });

    //Eliminamos el atributo style de cada item
    const items = document.querySelectorAll('.item');
    items.forEach(item => {
        // Añadir clase row al item
        item.classList.add('row', 'justify-content-center');

        // Quitar estilos inline
        item.removeAttribute('style');

        // Eliminar los SVG dentro del item
        const svgs = item.querySelectorAll('svg.svg-inline--fa');
        svgs.forEach(svg => svg.remove());

        // Añadir col-4 a todos los div hijos dentro del item
        const innerDivs = item.querySelectorAll('div');
        innerDivs.forEach(div => {
            // Si tiene la clase 'app-icon-container', eliminarla
            if (div.classList.contains('app-icon-container')) {
                div.classList.remove('app-icon-container');
            }

            // Añadir col-6
            if (!div.classList.contains('title')) {
                div.classList.add('col-sm-12', 'text-center');
            }
        });

        // Centrar imagenes
        const innerImg = item.querySelectorAll('img');
        innerImg.forEach(img => {
            img.classList.add('mx-auto', 'd-block');
        });

        item.classList.add('my-item-class');
        item.classList.remove('item');
    });

    // Selecciona el elemento por su id y añadimos la clase container fluid
    const sortableElement = document.getElementById('sortable');
    sortableElement.classList.remove('folders');
    sortableElement.classList.add('container-fluid', 'justify-content-between');

    // Inyectar Bootstrap CSS
    const bootstrapCSS = document.createElement('link');
    bootstrapCSS.rel = 'stylesheet';
    bootstrapCSS.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css';
    document.head.appendChild(bootstrapCSS);

    // Inyectar Bootstrap JS
    const bootstrapJS = document.createElement('script');
    bootstrapJS.src = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js';
    document.body.appendChild(bootstrapJS);

    // Crear footer estilo disaster usando Bootstrap grid
    const footer = document.createElement("footer");
    footer.id = "disaster-bar";
    footer.className = "container-fluid py-2"; // fondo blanco y padding
    footer.innerHTML = `
                    <div class="row align-items-center justify-content-between">
                        <!-- disaster button a la izquierda -->
                        <div class="d-none d-md-block col-md-auto order-md-1">
                            <div id="disaster-button">v0.1</div>
                        </div>
        
                        <!-- Buscador centrado -->
                        <div id="search-form" class="col-sm-5 col-md-6 d-flex justify-content-center my-2 order-2 order-md-2">
                            <form action="http://192.168.1.132:8080/search" method="get" target="_blank" class="w-100">
                                <div id="search-container" class="input-group">
                                    <select class="form-select" name="provider" style="max-width: 120px;">
                                        <option value="tiles">Tiles</option>
                                        <option value="baidu">Baidu</option>
                                        <option value="bing">Bing</option>
                                        <option value="ddg">DuckDuckGo</option>
                                        <option value="google" selected>Google</option>
                                        <option value="startpage">Startpage</option>
                                    </select>
                                    <input type="text" name="q" class="form-control" placeholder="Ask de world about..." autofocus>
                                    <button id="search-button" class="btn" type="submit">🧐 Search</button>
                                </div>
                            </form>
                        </div>
        
                        <!-- Reloj a la derecha -->
                        <div class="col-sm-12 col-md-2 text-end mt-2  order-1 order-md-3">
                            <div id="disaster-clock">--:--</div>
                        </div>
                    </div>
        
                `;
    document.body.appendChild(footer);

    // Actualizar reloj dinámico
    function updateClock() {
        const now = new Date();
        const hours = now.getHours() % 12 || 12;
        const minutes = now.getMinutes().toString().padStart(2, "0");
        const ampm = now.getHours() >= 12 ? "PM" : "AM";
        document.getElementById("disaster-clock").textContent = `${hours}:${minutes} ${ampm}`;
    }
    setInterval(updateClock, 1000);
    updateClock();

});

document.querySelectorAll('.item-container').forEach(section => {

    const link = section.querySelector('a.link');
    if (!link) return;

    // Toda la sección es clicable
    section.style.cursor = 'pointer';

    section.addEventListener('click', e => {
        if (e.target.closest('.tooltip')) return; // No abrir si clicas tooltip
        link.click();
    });

    // Seleccionar TODOS los tooltip dentro de la sección
    const tooltips = section.querySelectorAll('.tooltip');

    tooltips.forEach(tooltip => {

        // Añadir clase tooltip-apps
        tooltip.classList.add('tooltip-apps');

        // Preparar animación
        tooltip.style.opacity = 0;
        tooltip.style.visibility = 'hidden';
        tooltip.style.transition = 'opacity 0.2s ease';

        // Mostrar tooltip
        section.addEventListener('mouseenter', () => {
            tooltip.style.opacity = 1;
            tooltip.style.visibility = 'visible';
        });

        // Ocultar tooltip
        section.addEventListener('mouseleave', () => {
            tooltip.style.opacity = 0;
            tooltip.style.visibility = 'hidden';
        });

        // Mantener visible si entras en el tooltip
        tooltip.addEventListener('mouseenter', () => {
            tooltip.style.opacity = 1;
            tooltip.style.visibility = 'visible';
        });

        tooltip.addEventListener('mouseleave', () => {
            tooltip.style.opacity = 0;
            tooltip.style.visibility = 'hidden';
        });

    });

    // Eliminar el enlace original
    link.remove();
});