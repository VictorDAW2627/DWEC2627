const cuerpo = document.getElementsByTagName("body")[0];
let id;
async function obtenerProducto(id) {
  try {
    const response = await fetch("https://dummyjson.com/products/" + id);
    if (!response.ok) {
      throw new Error(response.status);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    mostrarError(error);
  }
}

async function iniciar() {
  do {
    id = window.prompt("Dame un numero");
  } while (id === null || id.trim() === "");
  let producto = await obtenerProducto(id);
}

async function mostrarError(error) {
    let mensaje = document.createElement("p");
    mensaje.textContent = error;
    cuerpo.appendChild(mensaje);
}

iniciar();
