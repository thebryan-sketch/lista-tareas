// Seleccionar los elementos del HTML
const formulario = document.querySelector("#formulario-tarea");
const inputTarea = document.querySelector("#input-tarea");
const listaTareas = document.querySelector("#lista-tareas");
const mensajeError = document.querySelector("#mensaje-error");
const mensajeVacio = document.querySelector("#mensaje-vacio");

const totalTareas = document.querySelector("#total-tareas");
const tareasCompletadas = document.querySelector("#tareas-completadas");
const tareasPendientes = document.querySelector("#tareas-pendientes");
const barraProgreso = document.querySelector("#progreso");
const porcentaje = document.querySelector("#porcentaje");

// Función para actualizar los contadores y el progreso
function actualizarProgreso() {

    const total = listaTareas.children.length;
    const completadas = listaTareas.querySelectorAll(".completada").length;
    const pendientes = total - completadas;

    let porcentajeCompletado = 0;

    if (total > 0) {
        porcentajeCompletado = Math.round((completadas / total) * 100);
    }

    totalTareas.textContent = total;
    tareasCompletadas.textContent = completadas;
    tareasPendientes.textContent = pendientes;

    barraProgreso.style.width = porcentajeCompletado + "%";
    porcentaje.textContent = porcentajeCompletado + " % completado";
}

// Evento para agregar tareas
formulario.addEventListener("submit", function (evento) {

    evento.preventDefault();

    const textoTarea = inputTarea.value.trim();

    if (textoTarea === "") {
        mensajeError.textContent = "Por favor, escribe una tarea.";
        return;
    }

    const nuevaTarea = document.createElement("li");
    nuevaTarea.classList.add("tarea");

    const texto = document.createElement("span");
    texto.textContent = textoTarea;

    const botonCompletar = document.createElement("button");
    botonCompletar.textContent = "Completar";
    botonCompletar.classList.add("btn-completar");

    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.classList.add("btn-eliminar");

    nuevaTarea.append(texto);
    nuevaTarea.append(botonCompletar);
    nuevaTarea.append(botonEliminar);

    listaTareas.append(nuevaTarea);

    inputTarea.value = "";
    mensajeError.textContent = "";
    mensajeVacio.style.display = "none";

    actualizarProgreso();

});

// Delegación de eventos para los botones
listaTareas.addEventListener("click", function (evento) {

    const boton = evento.target;
    const tarea = boton.parentElement;

    // Completar o desmarcar tarea
    if (boton.classList.contains("btn-completar")) {

        tarea.classList.toggle("completada");

        if (tarea.classList.contains("completada")) {
            boton.textContent = "Desmarcar";
        } else {
            boton.textContent = "Completar";
        }

        actualizarProgreso();
    }

    // Eliminar tarea
    if (boton.classList.contains("btn-eliminar")) {

        tarea.remove();

        actualizarProgreso();

        if (listaTareas.children.length === 0) {
            mensajeVacio.style.display = "block";
        }
    }

});

// Actualizar al iniciar la aplicación
actualizarProgreso();
