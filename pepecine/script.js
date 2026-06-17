// Usuario "registrado" se guarda solo en memoria, sin base de datos
var usuarioRegistrado = {
  correo: "andresfelipebustos2000@gmail.com",
  contrasena: "1234"
};

function abrirModal(tipo) {
  document.getElementById("fondoModal").classList.remove("oculto");

  if (tipo === "registro") {
    mostrarRegistro();
  } else {
    mostrarLogin();
  }
}

function cerrarModal() {
  document.getElementById("fondoModal").classList.add("oculto");
}

// Cierra el modal si se hace clic fuera de la caja
function cerrarModalFondo(event) {
  if (event.target.id === "fondoModal") {
    cerrarModal();
  }
}

function mostrarRegistro() {
  document.getElementById("formLogin").classList.add("oculto");
  document.getElementById("formRegistro").classList.remove("oculto");
  ocultarMensaje();
}

function mostrarLogin() {
  document.getElementById("formRegistro").classList.add("oculto");
  document.getElementById("formLogin").classList.remove("oculto");
  ocultarMensaje();
}

function ocultarMensaje() {
  document.getElementById("mensaje").classList.add("oculto");
}

function mostrarMensaje(texto, tipo) {
  var mensaje = document.getElementById("mensaje");
  mensaje.textContent = texto;
  mensaje.classList.remove("oculto", "exito", "error");
  mensaje.classList.add(tipo);
}

function registrarUsuario() {
  var nombre = document.getElementById("nombreRegistro").value;
  var correo = document.getElementById("correoRegistro").value;
  var contrasena = document.getElementById("contrasenaRegistro").value;

  if (nombre === "" || correo === "" || contrasena === "") {
    mostrarMensaje("✗ Completa todos los campos.", "error");
    return;
  }

  usuarioRegistrado.correo = correo;
  usuarioRegistrado.contrasena = contrasena;

  mostrarMensaje("✓ Cuenta creada. Ahora inicia sesión.", "exito");
  mostrarLogin();
}

function iniciarSesion() {
  var correo = document.getElementById("correoLogin").value;
  var contrasena = document.getElementById("contrasenaLogin").value;

  if (correo === usuarioRegistrado.correo && contrasena === usuarioRegistrado.contrasena) {
    mostrarMensaje("✓ Bienvenido a PepeCine.", "exito");
  } else {
    mostrarMensaje("✗ Correo o contraseña incorrectos.", "error");
  }
}
