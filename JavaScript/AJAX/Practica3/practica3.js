const cuerpo = document.getElementsByTagName("body")[0];
async function obtenerPrediccion(clave) {
  try {
    const response = await fetch(
      "https://opendata.aemet.es/opendata/api/mapasygraficos/analisis",
      {
        headers: {
          api_key:
            clave,
        },
      },
    );
    if (!response.ok) {
      throw new Error(response.status);
    }
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.error(error);
  }
}
document.querySelector("button").addEventListener("click", () => {
  const clave = document.getElementById("api_key").value.trim();
  let prediccion;
  if (!clave) {
    console.log("No se ha pegado ninguna clave");
    return;
  }

  prediccion = obtenerPrediccion(clave);
});
