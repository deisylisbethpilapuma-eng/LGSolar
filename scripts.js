// SOLO PERMITIR UN CHECKBOX
const propietario = document.getElementById("propietario");
const empresario = document.getElementById("empresario");

propietario.addEventListener("change", () => {
    if (propietario.checked) empresario.checked = false;
});

empresario.addEventListener("change", () => {
    if (empresario.checked) propietario.checked = false;
});


// FORMULARIO + MODAL
const formulario = document.getElementById("miFormulario");
const modal = document.getElementById("modalResumen");
const cerrar = document.getElementById("cerrarResumen");
const detalle = document.getElementById("detalleResumen");

formulario.addEventListener("submit", function(e) {
    e.preventDefault();

    let tipo = propietario.checked ? "Propietario" :
               empresario.checked ? "Empresario" :
               "No seleccionado";

    detalle.innerHTML = `
        <p><strong>Nombre:</strong> ${document.getElementById("nombre").value}</p>
        <p><strong>Apellido:</strong> ${document.getElementById("apellido").value}</p>
        <p><strong>Email:</strong> ${document.getElementById("email").value}</p>
        <p><strong>Teléfono:</strong> ${document.getElementById("telefono").value}</p>
        <p><strong>Dirección:</strong> ${document.getElementById("direccion").value}</p>
        <p><strong>Tipo de Usuario:</strong> ${tipo}</p>
    `;

    modal.style.display = "flex"; // MOSTRAR MODAL
});

// Cerrar modal
cerrar.addEventListener("click", () => {
    modal.style.display = "none";
});

// Cerrar al hacer clic fuera
modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
});
