$(document).ready(function() {
    // Se llama a AJAX para obtener los datos de los personajes.
    $.ajax({
        url: 'https://rickandmortyapi.com/api/character', //endponint que da los personajes
        type: 'GET',//pedir datos
        dataType: 'json',//datos lleguen en json
        success: function(data) {
            console.log("Datos recibidos de la API:", data);// ver la estructura de los datos en la consola del navegador
            const personajes = data.results;// guarda la lista de los personajes.
            const tablaCuerpo = $('#cuerpo-tabla');// selecciona la tabla del hmtl 
            tablaCuerpo.empty();//limpia tabla
            
            //recorre los personajes.
            $.each(personajes, function(index, personaje) {
                
                // Crea una cadena de texto que contiene el HTML para una nueva fila (<tr>).
                let fila = `
                    <tr>
                        <th scope="row">${index+1}</th>

                        <td>${personaje.name}</td>
                        
                        <td>${personaje.species}</td>
                        
                        <td>${personaje.status}</td>
                        
                        <td>
                            <button class="btn btn-primary btn-sm ver-detalles" data-id="${personaje.id}">
                                Ver detalles
                            </button>
                        </td>
                    </tr>
                `;

                // Añade estos datos a la tabla del hmtl
                tablaCuerpo.append(fila);
            });
        },
        
        // se ejecuta si la api falla.
        error: function(error) {
            console.error("Error al conectar con la API:", error);
             alert("No se pudieron cargar los datos de la API.");
        }
    });
});

//funcion del modal que se activa si el usuario de click
$(document).on('click', '.ver-detalles', function() {
    const personajeId = $(this).data('id');// se obtiene el id del personaje para los detalles.
    console.log("ID del personaje seleccionado:", personajeId);// para depurar se muestra en la consola el id del personaje seleccionado

    //Se llama a AJAX para obtener los datos de un personnaje en especifico
    $.ajax({
        // se añade a la url el id del personaje para obtener los detalles de este.
        url: `https://rickandmortyapi.com/api/character/${personajeId}`,
        type: 'GET',
        dataType: 'json',

        success: function(personaje) {
            console.log("Detalles del personaje:", personaje);//para poder ver en la consola del navegador los detalles del persoanje 

            // Selecciona el título y el cuerpo de la modal en el html.
            const modalTitulo = $('#modalnombre');
            const modalCuerpo = $('#modalcuerpo');
            modalTitulo.text(personaje.name);// muestra el nombre del personaje seleccionado en el modal
            
            //Se crea hmtl para mostrar el modal
            let modal = `
                <div class="row">
                    <div class="col-md-4">
                        <img src="${personaje.image}" class="img-fluid rounded">
                    </div>
                    
                    <div class="col-md-8">
                        <p><strong>Especie:</strong> ${personaje.species}</p>
                        <p><strong>Estado:</strong> ${personaje.status}</p>
                        <p><strong>Género:</strong> ${personaje.gender}</p>
                        <p><strong>Origen:</strong> ${personaje.origin.name}</p>
                        <p><strong>Ubicación Actual:</strong> ${personaje.location.name}</p>
                    </div>
                </div>
            `;

            modalCuerpo.html(modal);// Agrega el hmtl creado con la informacion al modal
            const mostrarModal = new bootstrap.Modal(document.getElementById('modalpersonaje'));// Crea el objeto de control para la modal del HTML.
            mostrarModal.show();//muestra el modal
        },

        // Se ejecuta si los detalles de la api falla
        error: function(error) {
            console.error("Error al obtener los detalles del personaje:", error);
            alert("No se pudieron cargar los detalles del personaje.");
        }
    });
});
