/*
    script.js - Funcionalidades de Estela.
    Este mismo archivo se usa en todas las páginas, así que antes de usar
    un elemento comprobamos que existe en la página (que no sea null).
*/



/*
    1. Datos de los artículos.
    Los usa la página de Guardados para mostrar los artículos guardados.
    El id tiene que coincidir con el id del <article> de cada página.
*/

const ARTICULOS = [
    {
        id: 'citricos',
        titulo: 'Los cítricos: la frescura que abre un perfume',
        categoria: 'Ingredientes',
        resumen: 'Una introducción sencilla a las notas luminosas de limón, naranja y bergamota.',
        imagen: '../images/citrus.jpg',
        enlace: 'articulo-citricos.html'
    },
    {
        id: 'jazmin',
        titulo: 'El jazmín, la flor que se recoge al amanecer',
        categoria: 'Ingredientes',
        resumen: 'Por qué el jazmín es una de las flores más valiosas de la perfumería.',
        imagen: '../images/jasmine.jpg',
        enlace: 'articulo-jazmin.html'
    },
    {
        id: 'sandalo',
        titulo: 'El sándalo, una madera cremosa y tranquila',
        categoria: 'Ingredientes',
        resumen: 'Cómo es el olor del sándalo y por qué aparece en el fondo de tantos perfumes.',
        imagen: '../images/wood.jpg',
        enlace: 'articulo-sandalo.html'
    },
    {
        id: 'piramide',
        titulo: 'La pirámide olfativa explicada fácil',
        categoria: 'Guías',
        resumen: 'Notas de salida, de corazón y de fondo: lo que necesitas saber para entender un perfume.',
        imagen: '../images/editorial-piramide.jpg',
        enlace: 'articulo-piramide.html'
    }
];



/*
    2. Funciones de ayuda.
*/



/* Marca como activo un botón de un grupo y desmarca los demás.
   - ids: lista con los id de los botones del grupo
   - idActivo: el id del botón que queremos marcar */
function marcarBoton(ids, idActivo) {
    for (let i = 0; i < ids.length; i++) {
        const boton = document.getElementById(ids[i]);

        if (boton === null) {
            continue; // si el botón no está en esta página, pasamos al siguiente
        }

        if (ids[i] === idActivo) {
            boton.classList.add('activo'); // estilo de botón activo (CSS)
            boton.setAttribute('aria-pressed', 'true'); // aviso para lectores de pantalla
        } else {
            boton.classList.remove('activo');
            boton.setAttribute('aria-pressed', 'false');
        }
    }
}

/* Devuelve la lista de artículos guardados (un array de ids).
   localStorage solo guarda texto, por eso usamos JSON.parse para convertirlo en array.
   Si todavía no hay nada guardado, devuelve una lista vacía. */
function leerGuardados() {
    return JSON.parse(localStorage.getItem('guardados')) || [];
}

/* Guarda la lista de artículos guardados.
   JSON.stringify convierte el array en texto para poder guardarlo. */
function escribirGuardados(guardados) {
    localStorage.setItem('guardados', JSON.stringify(guardados));
}

/* Pasa un texto a minúsculas y le quita las tildes.
   Así si buscamos "citrico" también encuentra "cítrico". */
function quitarTildes(texto) {
    return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

/* Escribe en el menú cuántos artículos hay guardados: "Guardados (2)" */
function actualizarContador() {
    const contador = document.getElementById('contador-guardados');

    if (contador !== null) {
        contador.textContent = '(' + leerGuardados().length + ')';
    }
}

actualizarContador();



/*
    3. Menú de apariencia: cerrarlo al pinchar fuera.
    El <details> se abre y se cierra solo al pulsar "Apariencia",
    pero no se cierra si pinchamos en otra parte de la página.
*/

const apariencia = document.querySelector('.apariencia');

if (apariencia !== null) {
    // Escuchamos los clics en toda la página
    document.addEventListener('click', function (evento) {
        // Si está abierto y el clic NO ha sido dentro del menú, lo cerramos
        if (apariencia.open && !apariencia.contains(evento.target)) {
            apariencia.open = false;
        }
    });

    // También se cierra con la tecla Escape (para quien usa el teclado)
    document.addEventListener('keydown', function (evento) {
        if (evento.key === 'Escape') {
            apariencia.open = false;
        }
    });
}



/*
    4. Temas (claro, oscuro y sepia).
*/

const botonesTema = ['tema-claro', 'tema-oscuro', 'tema-sepia'];

/* Cambia el tema: quita la clase del tema anterior del body y pone la nueva.
   El CSS cambia los colores según esa clase. */
function aplicarTema(tema) {
    document.body.classList.remove('tema-claro', 'tema-oscuro', 'tema-sepia');
    document.body.classList.add('tema-' + tema);

    marcarBoton(botonesTema, 'tema-' + tema);

    // Lo guardamos para que se mantenga al cambiar de página
    localStorage.setItem('tema', tema);
}

// Al pulsar cada botón, aplicamos su tema
document.getElementById('tema-claro').addEventListener('click', function () {
    aplicarTema('claro');
});
document.getElementById('tema-oscuro').addEventListener('click', function () {
    aplicarTema('oscuro');
});
document.getElementById('tema-sepia').addEventListener('click', function () {
    aplicarTema('sepia');
});

// Al cargar la página, recuperamos el tema guardado (o el claro si no hay ninguno)
aplicarTema(localStorage.getItem('tema') || 'claro');



/*
    5. Tamaño de la letra (pequeño, mediano y grande).
*/

const botonesLetra = ['letra-pequena', 'letra-mediana', 'letra-grande'];

/* Igual que con los temas: ponemos una clase en el body y el CSS
   cambia el tamaño del texto del artículo. */
function aplicarLetra(tamano) {
    document.body.classList.remove('letra-pequena', 'letra-mediana', 'letra-grande');
    document.body.classList.add('letra-' + tamano);

    marcarBoton(botonesLetra, 'letra-' + tamano);

    localStorage.setItem('letra', tamano);
}

document.getElementById('letra-pequena').addEventListener('click', function () {
    aplicarLetra('pequena');
});
document.getElementById('letra-mediana').addEventListener('click', function () {
    aplicarLetra('mediana');
});
document.getElementById('letra-grande').addEventListener('click', function () {
    aplicarLetra('grande');
});

// Al cargar, recuperamos el tamaño guardado (o el mediano)
aplicarLetra(localStorage.getItem('letra') || 'mediana');



/*
    6. Barra de progreso de lectura.
*/

const barra = document.getElementById('barra-progreso');

if (barra !== null) {
    // Cada vez que el usuario hace scroll, recalculamos el ancho de la barra
    window.addEventListener('scroll', function () {
        // Lo que ya hemos bajado
        const bajado = window.scrollY;
        // Lo máximo que se puede bajar (alto de la página menos alto de la ventana)
        const total = document.documentElement.scrollHeight - window.innerHeight;

        let porcentaje = 0;
        if (total > 0) {
            porcentaje = (bajado / total) * 100;
        }

        barra.style.width = porcentaje + '%';
    });
}



/*
    7. Tiempo de lectura (200 palabras por minuto).
*/

const textoArticulo = document.getElementById('texto-articulo');
const spanTiempo = document.getElementById('tiempo-lectura');

if (textoArticulo !== null && spanTiempo !== null) {
    // innerText nos da todo el texto del artículo.
    // trim() quita los espacios del principio y del final.
    // split(/\s+/) corta el texto por los espacios y saltos de línea,
    // y nos da un array con una palabra en cada posición.
    const palabras = textoArticulo.innerText.trim().split(/\s+/).length;

    // Math.ceil redondea hacia arriba (330 palabras = 1,65 min → 2 min)
    const minutos = Math.ceil(palabras / 200);

    spanTiempo.textContent = minutos + ' min de lectura';
}



/*
    8. Guardar artículos.
*/

const articulo = document.querySelector('article.articulo');
const botonGuardar = document.getElementById('boton-guardar');

/* Cambia el texto del botón según si el artículo está guardado o no.
   Así el usuario ve siempre el estado (heurística 1 de Nielsen). */
function actualizarBotonGuardar() {
    const guardados = leerGuardados();

    if (guardados.includes(articulo.id)) {
        botonGuardar.textContent = 'Guardado ✓';
        botonGuardar.classList.add('activo');
        botonGuardar.setAttribute('aria-pressed', 'true');
    } else {
        botonGuardar.textContent = 'Guardar artículo';
        botonGuardar.classList.remove('activo');
        botonGuardar.setAttribute('aria-pressed', 'false');
    }
}

if (articulo !== null && botonGuardar !== null) {
    actualizarBotonGuardar(); // estado inicial al cargar la página

    botonGuardar.addEventListener('click', function () {
        const guardados = leerGuardados();
        const posicion = guardados.indexOf(articulo.id); // -1 si no está

        if (posicion === -1) {
            guardados.push(articulo.id); // no estaba: lo añadimos
        } else {
            guardados.splice(posicion, 1); // ya estaba: lo quitamos
        }

        escribirGuardados(guardados);
        actualizarBotonGuardar();
        actualizarContador();
    });
}



/*
    9. Página de guardados.
    Pinta una tarjeta por cada artículo guardado, con un botón para quitarlo.
*/

const listaGuardados = document.getElementById('lista-guardados');
const guardadosVacio = document.getElementById('guardados-vacio');

function mostrarGuardados() {
    const guardados = leerGuardados();

    listaGuardados.innerHTML = ''; // vaciamos la lista antes de volver a pintarla

    // Si no hay ninguno, enseñamos el mensaje de "todavía no has guardado nada"
    if (guardados.length === 0) {
        guardadosVacio.style.display = 'block';
    } else {
        guardadosVacio.style.display = 'none';
    }

    // Recorremos todos los artículos y pintamos solo los guardados
    for (let i = 0; i < ARTICULOS.length; i++) {
        const datos = ARTICULOS[i];

        if (!guardados.includes(datos.id)) {
            continue; // este no está guardado, pasamos al siguiente
        }

        // Creamos la tarjeta con sus partes
        const tarjeta = document.createElement('article');
        tarjeta.className = 'tarjeta';

        const imagen = document.createElement('img');
        imagen.src = datos.imagen;
        imagen.alt = ''; // decorativa: el título ya dice de qué trata

        const categoria = document.createElement('p');
        categoria.className = 'categoria';
        categoria.textContent = datos.categoria;

        const titulo = document.createElement('h3');
        const enlace = document.createElement('a');
        enlace.href = datos.enlace;
        enlace.textContent = datos.titulo;
        titulo.appendChild(enlace);

        const resumen = document.createElement('p');
        resumen.className = 'resumen';
        resumen.textContent = datos.resumen;

        // Botón para quitar el artículo de guardados (control y libertad del usuario)
        const botonQuitar = document.createElement('button');
        botonQuitar.type = 'button';
        botonQuitar.textContent = 'Quitar de guardados';
        botonQuitar.addEventListener('click', function () {
            const lista = leerGuardados();
            lista.splice(lista.indexOf(datos.id), 1);
            escribirGuardados(lista);
            mostrarGuardados(); // volvemos a pintar la lista
            actualizarContador();
        });

        tarjeta.appendChild(imagen);
        tarjeta.appendChild(categoria);
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(resumen);
        tarjeta.appendChild(botonQuitar);
        listaGuardados.appendChild(tarjeta);
    }
}

if (listaGuardados !== null && guardadosVacio !== null) {
    mostrarGuardados();
}



/*
    10. Índice automático (portada).
    Recorre las tarjetas de la página y crea una lista con un enlace a cada artículo.
*/

const indice = document.getElementById('indice');

if (indice !== null) {
    // Todos los enlaces de los títulos de las tarjetas
    const enlacesTarjetas = document.querySelectorAll('.tarjeta h3 a');

    for (let i = 0; i < enlacesTarjetas.length; i++) {
        const li = document.createElement('li');
        const enlace = document.createElement('a');

        enlace.href = enlacesTarjetas[i].href; // mismo destino que la tarjeta
        enlace.textContent = enlacesTarjetas[i].textContent; // mismo título

        li.appendChild(enlace);
        indice.appendChild(li);
    }
}



/*
    11. Explorar: buscador con resaltado y filtro por etiquetas.
*/

const buscador = document.getElementById('buscador');
const tarjetas = document.querySelectorAll('.tarjeta');
const botonesFiltro = document.querySelectorAll('.filtro');
const contadorResultados = document.getElementById('contador-resultados');
const sinResultados = document.getElementById('sin-resultados');
const botonLimpiar = document.getElementById('limpiar');

let etiquetaActiva = 'todas'; // al principio se ven todas

/* Resalta en un elemento las partes del texto que coinciden con la búsqueda.
   Va cortando el texto: lo que no coincide se añade como texto normal
   y lo que coincide se mete dentro de una etiqueta <mark>. */
function resaltar(elemento, busqueda) {
    const original = elemento.dataset.original; // texto sin resaltar (lo guardamos al cargar)

    elemento.textContent = ''; // vaciamos el elemento

    if (busqueda === '') {
        elemento.textContent = original; // sin búsqueda: texto normal
        return;
    }

    // Buscamos en el texto sin tildes, pero cortamos el texto original
    const textoSinTildes = quitarTildes(original);
    let inicio = 0;
    let posicion = textoSinTildes.indexOf(busqueda);

    while (posicion !== -1) {
        // Texto normal antes de la coincidencia
        elemento.appendChild(document.createTextNode(original.slice(inicio, posicion)));

        // La coincidencia, resaltada
        const marca = document.createElement('mark');
        marca.textContent = original.slice(posicion, posicion + busqueda.length);
        elemento.appendChild(marca);

        // Seguimos buscando a partir de ahí
        inicio = posicion + busqueda.length;
        posicion = textoSinTildes.indexOf(busqueda, inicio);
    }

    // El texto que queda después de la última coincidencia
    elemento.appendChild(document.createTextNode(original.slice(inicio)));
}

/* Enseña solo las tarjetas que cumplen la búsqueda Y la etiqueta elegida */
function filtrarArticulos() {
    const busqueda = quitarTildes(buscador.value.trim());
    let visibles = 0;

    for (let i = 0; i < tarjetas.length; i++) {
        const tarjeta = tarjetas[i];
        const titulo = tarjeta.querySelector('h3 a');
        const resumen = tarjeta.querySelector('.resumen');

        // ¿Tiene la etiqueta elegida? data-etiquetas="cítrico fresco" → ['cítrico', 'fresco']
        const etiquetas = tarjeta.dataset.etiquetas.split(' ');
        const cumpleEtiqueta = etiquetaActiva === 'todas' || etiquetas.includes(etiquetaActiva);

        // ¿Aparece la búsqueda en el título o en el resumen?
        const texto = quitarTildes(titulo.dataset.original + ' ' + resumen.dataset.original);
        const cumpleBusqueda = texto.includes(busqueda);

        if (cumpleEtiqueta && cumpleBusqueda) {
            tarjeta.style.display = ''; // se ve
            visibles++;
        } else {
            tarjeta.style.display = 'none'; // se oculta
        }

        resaltar(titulo, busqueda);
        resaltar(resumen, busqueda);
    }

    // Recuento real de resultados (heurística 1: visibilidad del estado)
    contadorResultados.textContent = 'Mostrando ' + visibles + ' de ' + tarjetas.length + ' artículos';

    // Mensaje si no hay ninguno
    if (visibles === 0) {
        sinResultados.style.display = 'block';
    } else {
        sinResultados.style.display = 'none';
    }
}

if (buscador !== null) {
    // Guardamos el texto original de títulos y resúmenes para poder quitar el resaltado
    for (let i = 0; i < tarjetas.length; i++) {
        const titulo = tarjetas[i].querySelector('h3 a');
        const resumen = tarjetas[i].querySelector('.resumen');
        titulo.dataset.original = titulo.textContent;
        resumen.dataset.original = resumen.textContent;
    }

    // Cada vez que se escribe una letra, filtramos
    buscador.addEventListener('input', filtrarArticulos);

    // Botones de etiquetas
    for (let i = 0; i < botonesFiltro.length; i++) {
        botonesFiltro[i].addEventListener('click', function () {
            etiquetaActiva = botonesFiltro[i].dataset.etiqueta;

            // Marcamos el botón pulsado y desmarcamos los demás
            for (let j = 0; j < botonesFiltro.length; j++) {
                botonesFiltro[j].classList.remove('activo');
                botonesFiltro[j].setAttribute('aria-pressed', 'false');
            }
            botonesFiltro[i].classList.add('activo');
            botonesFiltro[i].setAttribute('aria-pressed', 'true');

            filtrarArticulos();
        });
    }

    // Botón "Limpiar": borra la búsqueda y vuelve a "Todas" (control y libertad)
    botonLimpiar.addEventListener('click', function () {
        buscador.value = '';
        botonesFiltro[0].click(); // el primer botón es "Todas"
        buscador.focus();
    });

    filtrarArticulos(); // primer recuento al cargar la página
}



/*
    12. Comentarios.
*/

const formulario = document.getElementById('formulario-comentario');
const listaComentarios = document.getElementById('lista-comentarios');

/* Pinta en la lista todos los comentarios guardados de este artículo */
function mostrarComentarios(clave) {
    const comentarios = JSON.parse(localStorage.getItem(clave)) || [];

    listaComentarios.innerHTML = ''; // vaciamos la lista antes de volver a pintarla

    if (comentarios.length === 0) {
        const vacio = document.createElement('li');
        vacio.textContent = 'Todavía no hay comentarios. ¡Sé el primero!';
        listaComentarios.appendChild(vacio);
        return;
    }

    for (let i = 0; i < comentarios.length; i++) {
        const li = document.createElement('li');

        const fecha = document.createElement('p');
        fecha.className = 'fecha';
        fecha.textContent = 'Publicado el ' + comentarios[i].fecha;

        // textContent y no innerHTML: si alguien escribe código, se ve como texto y no se ejecuta
        const texto = document.createElement('p');
        texto.textContent = comentarios[i].texto;

        li.appendChild(fecha);
        li.appendChild(texto);
        listaComentarios.appendChild(li);
    }
}

if (formulario !== null && articulo !== null) {
    // Cada artículo guarda sus comentarios por separado, por ejemplo "comentarios-citricos"
    const clave = 'comentarios-' + articulo.id;

    mostrarComentarios(clave);

    formulario.addEventListener('submit', function (evento) {
        evento.preventDefault(); // evita que el formulario recargue la página

        const texto = document.getElementById('comentario').value.trim();

        // Si el campo está vacío (solo espacios), no hacemos nada
        if (texto === '') {
            return;
        }

        const comentarios = JSON.parse(localStorage.getItem(clave)) || [];

        comentarios.push({
            texto: texto,
            fecha: new Date().toLocaleDateString('es-ES') // fecha de hoy, ej: 7/12/2026
        });

        localStorage.setItem(clave, JSON.stringify(comentarios));

        formulario.reset(); // vacía el campo
        mostrarComentarios(clave);
    });
}
