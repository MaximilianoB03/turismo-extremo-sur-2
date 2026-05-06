// Datos de servicios. Se editan aqui para que mostrarServicios() cree las tarjetas.
const servicios = [
  {
    nombre: "Caminata al Monte Tarn",
    precio: 25000,
    descripcion: "Caminata guiada al Monte Tarn, disfrutando de bosques nativos y vistas al Estrecho de Magallanes.",
    imagen: "qplace2_mount_tarn.png"
  },
  {
    nombre: "Caminata a Parrillar",
    precio: 20000,
    descripcion: "Recorrido por la Reserva Nacional Laguna Parrillar, ideal para la observación de flora y fauna local.",
    imagen: "qplace3_laguna_parrillar.png"
  },
  {
    nombre: "Caminata a Mirador Zapador Austral",
    precio: 15000,
    descripcion: "Ruta de trekking con vistas panorámicas increíbles, perfecta para capturar las mejores fotografías del extremo sur.",
    imagen: "qplace1_mirador_zapador.png"
  }
];

// Crea dinamicamente las tarjetas de servicios dentro del contenedor del HTML.
function mostrarServicios() {
  const contenedorServicios = document.getElementById("contenedor-servicios");

  if (!contenedorServicios) {
    return;
  }

  contenedorServicios.innerHTML = "";

  servicios.forEach((servicio) => {
    const tarjetaServicio = document.createElement("article");
    tarjetaServicio.className = "service-card";

    // Se agregó el signo $ antes del precio
    tarjetaServicio.innerHTML = `
      <img src="${servicio.imagen}" alt="${servicio.nombre}">
      <div class="service-body">
        <h3>${servicio.nombre}</h3>
        <span class="service-price">$${servicio.precio}</span>
        <p>${servicio.descripcion}</p>
      </div>
    `;

    contenedorServicios.appendChild(tarjetaServicio);
  });
}

// Valida campos obligatorios, formato de email, celular numerico y consulta.
function validarFormulario(evento) {
  if (evento) {
    evento.preventDefault();
  }

  const nombre = document.getElementById("nombre").value.trim();
  const celular = document.getElementById("celular").value.trim();
  const email = document.getElementById("email").value.trim();
  const pais = document.getElementById("pais").value.trim();
  const ciudad = document.getElementById("ciudad").value.trim();
  const consulta = document.getElementById("consulta").value.trim();
  const mensajeFormulario = document.getElementById("mensaje-formulario");
  const formatoEmailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const formatoCelularValido = /^[0-9]+$/;

  mensajeFormulario.className = "form-message";
  mensajeFormulario.textContent = "";

  if (!nombre || !celular || !email || !pais || !ciudad || !consulta) {
    mensajeFormulario.textContent = "Todos los campos son obligatorios.";
    mensajeFormulario.classList.add("error");
    return false;
  }

  if (!formatoEmailValido.test(email)) {
    mensajeFormulario.textContent = "Ingresa un email valido.";
    mensajeFormulario.classList.add("error");
    return false;
  }

  if (!formatoCelularValido.test(celular)) {
    mensajeFormulario.textContent = "El celular debe contener solo numeros.";
    mensajeFormulario.classList.add("error");
    return false;
  }

  mensajeFormulario.textContent = "Consulta enviada correctamente. Pronto nos contactaremos contigo.";
  mensajeFormulario.classList.add("success");
  limpiarFormulario(false);
  return true;
}

// Limpia el formulario. Puede mantener el mensaje de exito si se llama con false.
function limpiarFormulario(limpiarMensaje = true) {
  const formularioContacto = document.getElementById("formulario-contacto");
  const mensajeFormulario = document.getElementById("mensaje-formulario");

  if (formularioContacto) {
    formularioContacto.reset();
  }

  if (limpiarMensaje && mensajeFormulario) {
    mensajeFormulario.textContent = "";
    mensajeFormulario.className = "form-message";
  }
}

// Inicializa la pagina cuando el HTML ya esta cargado.
document.addEventListener("DOMContentLoaded", () => {
  const formularioContacto = document.getElementById("formulario-contacto");

  mostrarServicios();

  if (formularioContacto) {
    formularioContacto.addEventListener("submit", validarFormulario);
  }
});