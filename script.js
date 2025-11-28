/*BOTON CARGAR MAS*/
let loadMoreBtn = document.querySelector('#load-more');
let currentItem = 4; /*pone el indice del primer elemento que se debe mostrar*/

loadMoreBtn.onclick = () => {
    let boxes = [...document.querySelectorAll('.box-container .box')]; /*selecciona todos los elementos de
    la clase .box dentro de .box-container*/
    for(var i = currentItem; i< currentItem + 4; i++) { /*comienza en el indice 4 almacenado en currentItem
        el bucle se ejecuta 4 veces*/
        boxes[i].style.display = 'inline-block'; /*cambia el css de display: none a inline-block*/
    }
    currentItem+= 4; /*Después de mostrar 4 elementos, el contador currentItem se incrementa en 4. 
    Esto asegura que la próxima vez que se haga clic, el bucle comience a cargar los 4 elementos 
    siguientes.*/
    if(currentItem >= boxes.length) { /*Comprueba si el valor de currentItem es igual o mayor que el número total de cajas*/
        loadMoreBtn.style.display = 'none' /*si se muestra la condicion oculta el btn 'Cargar mas'*/
    }
}

/*CARGAR CARRITO*/

 const carrito = document.getElementById('carrito');
 const elementos = document.getElementById('lista-1');
 const lista = document.querySelector('#lista-carrito tbody');
 const vaciarCarritoBtn = document.getElementById('vaciar-carrito')

 cargarEventListeners();

 function cargarEventListeners() {
    elementos.addEventListener('click', comprarElemento);
    carrito.addEventListener('click', eliminarElemento);
    vaciarCarritoBtn.addEventListener('click', vaciarCarrito);
}

function comprarElemento(e) {
    e.preventDefault();

    if(e.target.classList.contains('agregar-carrito')) {
        const elemento = e.target.parentElement.parentElement;
        leerDatosElemento(elemento);
    }
}

function leerDatosElemento(elemento) {
    const infoElemento = {
        imagen: elemento.querySelector('img').src,
        titulo: elemento.querySelector('h3').textContent,
        precio: elemento.querySelector('.precio').textContent,
        id: elemento.querySelector('a').getAttribute('data-id'),
    }
    insertarCarrito(infoElemento)
}

function insertarCarrito(elemento) {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>
            <img src="${elemento.imagen}" width="100"/>
        </td>
        <td>
            ${elemento.titulo}
        </td>
        <td>
            ${elemento.precio}
        </td>
        <td>
            <a herf="#" class="borrar" data-id="${elemento.id0}"></a>
        </td>
    `;

    lista.appendChild(row); 
} 


function eliminarElemento(e) {
    e.preventDefault();
    let elemento,
        elementoId;
    if(e.target.classList.contains('borrar')) {
        e.target.parentElement.parentElement.remove();
        elemento = e.target.parentElement.parentElement;
        elementoId = elemento.querySelector('a').getAttribute('data-id');
    }
}

function vaciarCarrito() {
    while(lista.firstChild) {
        lista.removeChild(lista.firstChild);
    }
    return false;
}