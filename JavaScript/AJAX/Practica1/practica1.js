const cuerpo = document.getElementsByTagName("body")[0];
async function obtenerPersona() {
    try {
        const response = await fetch('https://randomuser.me/api/');
        if (!response.ok) {
            throw new Error(response.status);           
        }
        const data = await response.json();
        return data.results[0];
    } catch (error) {
        console.error(error);
    }
}

async function iniciar() {
    let persona = await obtenerPersona();
    let datos = [];
    let imagen = persona.picture.thumbnail;
    let nombre = persona.name.first+" "+persona.name.last;
    let email = persona.email;
    let direccion = persona.location.street.number+" "+persona.location.street.name;
    let estado = persona.location.state+" ("+persona.location.country+")";
    datos.push(imagen);
    datos.push(nombre);
    datos.push(email);
    datos.push(direccion);
    datos.push(estado);
    return await añadeDatos(datos);
}

async function añadeDatos(datos) {
    for (let index = 0; index < datos.length; index++) {
        if (index==0) {
            let imagen = document.createElement("img");
            imagen.src = datos[index];
            cuerpo.appendChild(imagen);
        }else if(index==2){
            let contenedor = document.createElement("div");
            let email = document.createElement("a");
            email.href = datos[index];
            email.textContent = datos[index];
            contenedor.appendChild(email);
            cuerpo.appendChild(contenedor);
        }else{
            let dato = document.createElement("p");
            dato.textContent = datos[index];
            cuerpo.appendChild(dato);
        }
    }
}

iniciar();