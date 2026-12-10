const cuerpo = document.getElementsByTagName("body")[0];
async function obtenerProducto(id) {
  try {
    let texto;
    const response = await fetch("https://dummyjson.com/products/" + id);
    if (!response.ok) {
      throw new Error(response.status);
    }
    const data = await response.json();
    texto = document.createElement("p");
    texto.textContent = response.status;
    cuerpo.appendChild(texto);
    return data;
  } catch (error) {
    mostrarError(error);
  }
}

async function mandarProducto(id, titulo, precio) {
  try {
    let texto;
    const datos = {
      id: id,
      title: titulo,
      price: precio,
    };
    const respuesta = await fetch("https://httpbin.org/post", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(datos),
    });
    if (!respuesta.ok) {
      throw new Error(respuesta.status);
    }
    const info = await respuesta.json();
    texto = document.createElement("p");
    texto.textContent = respuesta.status;
    cuerpo.appendChild(texto);
    return info.json;
  } catch (error) {
    mostrarError(error);
  }
}

async function iniciar() {
  let id;
  let producto;
  let titulo;
  let precio;
  let texto;
  do {
    id = window.prompt("Dame un numero");
  } while (id === null || id.trim() === "");
  producto = await obtenerProducto(id);
  id = producto.id;
  titulo = producto.title;
  precio = producto.price;
  await mostrarGET(id, titulo, precio);
  producto = await mandarProducto(id, titulo, precio);
  titulo = producto.title;
  texto = document.createElement("p");
  texto.textContent = titulo;
  cuerpo.appendChild(texto);
}

async function mostrarError(error) {
  let mensaje = document.createElement("p");
  mensaje.textContent = error;
  cuerpo.appendChild(mensaje);
}

async function mostrarGET(id, titulo, precio) {
  let texto;
  texto = document.createElement("p");
  texto.textContent = id;
  cuerpo.appendChild(texto);
  texto = document.createElement("p");
  texto.textContent = titulo;
  cuerpo.appendChild(texto);
  texto = document.createElement("p");
  texto.textContent = precio;
  cuerpo.appendChild(texto);
}

iniciar();
