// BASE DE DATOS DE DESTINOS TURÍSTICOS (Información centralizada)
const destinosTuristicos = [
    {
        id: 1,
        titulo: "Valle Sagrado y Machu Picchu",
        ciudad: "Cusco",
        precio: 850,
        actividad: "Cultura",
        imagen: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&w=800&q=80",
        descripcion: "Recorrido completo por Ollantaytambo, Pisac y ascenso guiado a la ciudadela inca de Machu Picchu con tren incluido."
    },
    {
        id: 2,
        titulo: "Expedición Río Amazonas y Reserva Pacaya",
        ciudad: "Iquitos",
        precio: 580,
        actividad: "Naturaleza",
        imagen: "https://images.unsplash.com/photo-1518182170546-07661fd94144?auto=format&fit=crop&w=800&q=80",
        descripcion: "Navegación por el río Amazonas, avistamiento de delfines rosados y caminata nocturna en lodge ecológico."
    },
    {
        id: 3,
        titulo: "Cañón del Colca y Mirador del Cóndor",
        ciudad: "Arequipa",
        precio: 290,
        actividad: "Naturaleza",
        imagen: "https://images.unsplash.com/photo-1531968455001-5c5272a41129?auto=format&fit=crop&w=800&q=80",
        descripcion: "Visita al segundo cañón más profundo del mundo, baños termales de La Calera y avistamiento de cóndores."
    },
    {
        id: 4,
        titulo: "Laguna 69 y Nevado Pastoruri",
        ciudad: "Huaraz",
        precio: 240,
        actividad: "Aventura",
        imagen: "https://images.unsplash.com/photo-1580619305218-8423a7ef79b4?auto=format&fit=crop&w=800&q=80",
        descripcion: "Trekking de alta montaña en el Parque Nacional Huascarán rodeado de picos nevados y aguas turquesas."
    },
    {
        id: 5,
        titulo: "Montaña de 7 Colores (Vinicunca)",
        ciudad: "Cusco",
        precio: 210,
        actividad: "Aventura",
        imagen: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80",
        descripcion: "Caminata guiada a más de 5,000 m.s.n.m. con desayuno andino, transporte turístico y asistencia permanente."
    },
    {
        id: 6,
        titulo: "Ruta del Sillar y Monasterio Santa Catalina",
        ciudad: "Arequipa",
        precio: 180,
        actividad: "Cultura",
        imagen: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=800&q=80",
        descripcion: "Explora la arquitectura colonial de la Ciudad Blanca y las canteras volcánicas donde se talla el sillar."
    }
];

// --- LÓGICA PANTALLA 2: FILTRADO EN "ARMA TU PLAN" ---
const contenedorResultados = document.getElementById("resultados-destinos");

if (contenedorResultados) {
    const filtroCiudad = document.getElementById("filtro-ciudad");
    const filtroPresupuesto = document.getElementById("filtro-presupuesto");
    const filtroActividad = document.getElementById("filtro-actividad");

    function renderizarDestinos(lista) {
        contenedorResultados.innerHTML = "";

        if (lista.length === 0) {
            contenedorResultados.innerHTML = `<p>No encontramos planes con esa combinación exacta. Intenta ampliar tu presupuesto o cambiar de actividad.</p>`;
            return;
        }

        lista.forEach(destino => {
            const card = document.createElement("article");
            card.className = "card";
            card.innerHTML = `
                <img src="${destino.imagen}" alt="${destino.titulo}">
                <div class="card-body">
                    <div class="card-meta">
                        <span>📍 ${destino.ciudad}</span>
                        <span>🏷️ ${destino.actividad}</span>
                    </div>
                    <h3>${destino.titulo}</h3>
                    <p>${destino.descripcion}</p>
                    <div class="card-footer">
                        <span class="price-tag">S/ ${destino.precio}</span>
                        <a href="reserva.html?ciudad=${encodeURIComponent(destino.ciudad)}" class="btn btn-small">Elegir plan</a>
                    </div>
                </div>
            `;
            contenedorResultados.appendChild(card);
        });
    }

    function aplicarFiltros() {
        const ciudad = filtroCiudad.value;
        const presupuesto = filtroPresupuesto.value;
        const actividad = filtroActividad.value;

        const filtrados = destinosTuristicos.filter(item => {
            const cumpleCiudad = ciudad === "todos" || item.ciudad === ciudad;
            const cumplePresupuesto = presupuesto === "todos" || item.precio <= parseInt(presupuesto);
            const cumpleActividad = actividad === "todos" || item.actividad === actividad;
            return cumpleCiudad && cumplePresupuesto && cumpleActividad;
        });

        renderizarDestinos(filtrados);
    }

    filtroCiudad.addEventListener("change", aplicarFiltros);
    filtroPresupuesto.addEventListener("change", aplicarFiltros);
    filtroActividad.addEventListener("change", aplicarFiltros);

    // Carga inicial de todos los destinos
    renderizarDestinos(destinosTuristicos);
}

// --- LÓGICA PANTALLA 3: GUARDADO DE RESERVAS PARA AGENCIAS ---
const formReserva = document.getElementById("form-reserva");

if (formReserva) {
    const listaReservasUI = document.getElementById("lista-reservas");
    const selectCiudad = document.getElementById("ciudad-destino");

    // Preseleccionar ciudad si el usuario viene desde "Arma tu plan"
    const params = new URLSearchParams(window.location.search);
    const ciudadPreseleccionada = params.get("ciudad");
    if (ciudadPreseleccionada) {
        selectCiudad.value = ciudadPreseleccionada;
    }

    function mostrarReservasGuardadas() {
        const reservas = JSON.parse(localStorage.getItem("reservasExploraPeru")) || [];
        listaReservasUI.innerHTML = "";

        if (reservas.length === 0) {
            listaReservasUI.innerHTML = `<p style="font-size:0.85rem; opacity:0.8;">Aún no hay reservas registradas.</p>`;
            return;
        }

        reservas.forEach(res => {
            const div = document.createElement("div");
            div.className = "reserva-item";
            div.innerHTML = `
                <strong>${res.nombre} ${res.apellidos}</strong> (DNI: ${res.dni})<br>
                Destino: <strong>${res.ciudad}</strong> | Fecha: ${res.fecha}<br>
                <small>Tel: ${res.telefono} | ${res.correo}</small>
            `;
            listaReservasUI.appendChild(div);
        });
    }

    formReserva.addEventListener("submit", (e) => {
        e.preventDefault();

        const nuevaReserva = {
            id: Date.now(),
            nombre: document.getElementById("nombre").value.trim(),
            apellidos: document.getElementById("apellidos").value.trim(),
            dni: document.getElementById("dni").value.trim(),
            correo: document.getElementById("correo").value.trim(),
            telefono: document.getElementById("telefono").value.trim(),
            ciudad: selectCiudad.value,
            fecha: document.getElementById("fecha-viaje").value
        };

        const reservasActuales = JSON.parse(localStorage.getItem("reservasExploraPeru")) || [];
        reservasActuales.push(nuevaReserva);
        localStorage.setItem("reservasExploraPeru", JSON.stringify(reservasActuales));

        alert(`¡Gracias ${nuevaReserva.nombre}! Tu solicitud hacia ${nuevaReserva.ciudad} ha sido guardada para enviarla a nuestras agencias aliadas.`);
        formReserva.reset();
        mostrarReservasGuardadas();
    });

    mostrarReservasGuardadas();
}