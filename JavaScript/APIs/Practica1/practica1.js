const cuerpo = document.body;
const contador = document.createElement("p");
contador.id = "contador";
contador.textContent = "Esperando...";
const boton = document.createElement("button");
boton.id = "notificaciones";
contador.textContent = "Activar notificaciones";
cuerpo.appendChild(contador);
cuerpo.appendChild(boton);

function mostrarNotificacion() {
  let n = new Notification("Video", {
    body: "¡Se ha publicado un nuevo video!",
  });

  n.addEventListener("click", () => {
    window.open("Practica1/video.html", "_blank");
  });
}

function temporizador(ms, html) {
  return new Promise((resolve) => {
    let segundos = ms / 1000;

    html.textContent = `${segundos}`;

    const intervalo = setInterval(() => {
      segundos--;

      if (segundos > 0) {
        html.textContent = `${segundos}`;
      } else {
        clearInterval(intervalo);
        html.textContent = "0";
        resolve();
      }
    }, 1000);
  });
}

async function iniciar() {
  let permiso = Notification.permission;

  if (permiso === "default") {
    permiso = await Notification.requestPermission();
  }

  if (permiso === "granted") {
    await temporizador(5000, contador);
    mostrarNotificacion();
  } else {
    contador.textContent = "Permiso de notificaciones denegado";
  }
}

boton.addEventListener("click", iniciar);
