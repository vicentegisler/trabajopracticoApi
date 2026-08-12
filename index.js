let galeria = document.getElementById("galeria");
let boton = document.getElementById("botonPerros");

function cargarPerros() {

    galeria.innerHTML = "<p>Cargando perros...</p>";

    fetch("https://dog.ceo/api/breeds/image/random/10")
        .then(respuesta => respuesta.json())
        .then(datos => {

            galeria.innerHTML = "";

            datos.message.forEach((imagen, indice) => {

                galeria.innerHTML += `
                    <div class="tarjeta">
                        <img src="${imagen}" alt="Foto de perro">
                        <h2>Perro ${indice + 1}</h2>
                    </div>
                `;

            });

        })
        .catch(error => {
            galeria.innerHTML = "<p>Ocurrió un error al cargar las imágenes.</p>";
            console.log(error);
        });
}

cargarPerros();

boton.onclick("click", cargarPerros);