// 1. Nuestra Base de Datos (Ahora usamos 'let' para que permita añadir nuevos datos)
let baseDatos = [
    { nombre: "PILAR TORREZ ROSARIO", rango: "DIRECTOR REGIONAL", localidad: "VERON PUNTA CANA" },
    { nombre: "JESUS MONTANO", rango: "TENIENTE CORONEL", localidad: "VERON PUNTA CANA" },
    { nombre: "LENIN FERNANDEZ SANCHEZ", rango: "DIRECTOR REGIONAL", localidad: "CIBAO SUR LA VEGA" }
];

// 2. Referencias a los elementos del diseño (HTML)
const inputBusqueda = document.getElementById('inputBusqueda');
const listaResultados = document.getElementById('contenedorResultados');
const modalRegistro = document.getElementById('modalRegistro');

// --- LÓGICA DEL BUSCADOR ---
inputBusqueda.addEventListener('input', (e) => {
    const busqueda = e.target.value.toUpperCase();
    listaResultados.innerHTML = ''; // Limpiamos la pantalla

    if (busqueda.length > 0) {
        // Buscamos en la base de datos (incluye los nuevos guardados)
        const filtrados = baseDatos.filter(p => 
            p.nombre.includes(busqueda) || p.localidad.includes(busqueda)
        );

        // Mostramos los resultados con diseño de tarjeta
        filtrados.forEach(p => {
            listaResultados.innerHTML += `
                <div class="bg-white p-4 rounded-xl shadow-sm border-l-4 border-indigo-500">
                    <h3 class="font-bold text-slate-800">${p.nombre}</h3>
                    <p class="text-xs text-slate-500 uppercase tracking-tighter">${p.rango}</p>
                    <div class="flex items-center mt-2 text-indigo-600 font-bold">
                        <span class="material-icons text-sm mr-1">place</span>
                        <span class="text-[10px]">${p.localidad}</span>
                    </div>
                </div>
            `;
        });
    }
});

// --- LÓGICA DEL MODAL (VENTANA DE REGISTRO) ---

// Función para mostrar el formulario
function abrirModal() {
    modalRegistro.classList.remove('hidden');
}

// Función para ocultar el formulario
function cerrarModal() {
    modalRegistro.classList.add('hidden');
}

// --- LÓGICA DE GUARDADO ---

function procesarRegistro() {
    // Obtenemos los valores de los cuadros de texto
    const nombreInput = document.getElementById('regNombre').value;
    const cedulaInput = document.getElementById('regCedula').value;
    const localidadInput = document.getElementById('regLocalidad').value;

    // Validación básica
    if (nombreInput.trim() === "") {
        alert("¡Error! Debes ingresar un nombre.");
        return;
    }

    // Creamos el objeto del nuevo oficial
    const nuevoOficial = {
        nombre: nombreInput.toUpperCase(),
        rango: "RASO", // Rango asignado por defecto al registrar
        localidad: localidadInput,
        cedula: cedulaInput
    };

    // Llamamos a la función de guardado
    guardarEnBaseDeDatos(nuevoOficial);
}

function guardarEnBaseDeDatos(datos) {
    // Por ahora guardamos en la memoria del celular (Base de datos local)
    baseDatos.push(datos);
    
    // Feedback para el usuario
    console.log("Guardado localmente:", datos);
    alert("Oficial " + datos.nombre + " registrado correctamente.");

    // Limpiar campos del formulario
    document.getElementById('regNombre').value = "";
    document.getElementById('regCedula').value = "";
    
    // Cerrar la ventana
    cerrarModal();
    
    // Si había algo escrito en el buscador, lo limpiamos para ver el estado inicial
    inputBusqueda.value = "";
    listaResultados.innerHTML = "";
}

